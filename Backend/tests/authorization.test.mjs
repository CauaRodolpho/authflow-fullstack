import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
process.env.JWT_SECRET = 'test-only-not-a-deployment-secret-123456789';
process.env.DATABASE_URL = 'mongodb://127.0.0.1:27017/authflow_test';
const { default: app } = await import('../src/app.js');
const { default: prisma } = await import('../src/lib/prisma.js');
const accountA = 'aaaaaaaaaaaaaaaaaaaaaaaa', accountB = 'bbbbbbbbbbbbbbbbbbbbbbbb';
const id = 'cccccccccccccccccccccccc';
let records = [{ id, ownerId: accountA, name: 'Exemplo', email: 'test@example.com', age: 30 }];
const matches = (row,where) => Object.entries(where).every(([key,value]) => row[key] === value);
const publicUser = ({ ownerId, ...row }) => row;
prisma.user.findMany = async ({where}) => records.filter(row => matches(row,where)).map(publicUser);
prisma.user.findFirst = async ({where}) => { const row=records.find(row => matches(row,where)); return row ? publicUser(row) : null; };
prisma.user.create = async ({data}) => { const row={ id: 'dddddddddddddddddddddddd',...data }; records.push(row); return publicUser(row); };
prisma.user.updateMany = async ({where,data}) => { const rows=records.filter(row=>matches(row,where)); rows.forEach(row=>Object.assign(row,data)); return {count:rows.length}; };
prisma.user.deleteMany = async ({where}) => { const count=records.filter(row=>matches(row,where)).length; records=records.filter(row=>!matches(row,where)); return {count}; };
const accounts = new Map();
prisma.account.findUnique = async ({where}) => accounts.get(where.email) ?? null;
prisma.account.create = async ({data}) => { const account = {id:'eeeeeeeeeeeeeeeeeeeeeeee',...data}; accounts.set(data.email,account); return account; };
let server, url;
before(async () => { server=app.listen(0,'127.0.0.1'); await new Promise(resolve=>server.once('listening',resolve)); url=`http://127.0.0.1:${server.address().port}`; });
after(async()=>{ await new Promise(resolve=>server.close(resolve)); await prisma.$disconnect(); });
function request(path,sub,method='GET',body,claims={}) { return fetch(url+path,{method,headers:{'Content-Type':'application/json',Authorization:`Bearer ${jwt.sign({sub,...claims},process.env.JWT_SECRET,claims.exp ? {} : {expiresIn:'2h'})}`},...(body ? {body:JSON.stringify(body)}:{})}); }
test('listagem e leitura estão limitadas ao proprietário', async()=>{
  assert.equal((await (await request('/usuarios',accountA)).json()).length,1);
  assert.deepEqual(await (await request('/usuarios',accountB)).json(),[]);
  assert.equal((await request(`/usuarios/${id}`,accountB)).status,404);
});
test('conta B não edita nem exclui registros de A',async()=>{
  assert.equal((await request(`/usuarios/${id}`,accountB,'PUT',{name:'Intruso'})).status,404);
  assert.equal((await request(`/usuarios/${id}`,accountB,'DELETE')).status,404);
  assert.equal(records[0].name,'Exemplo');
});
test('cadastro atribui proprietário a partir da sessão e rejeita idade inválida',async()=>{
  assert.equal((await request('/usuarios',accountB,'POST',{name:'Teste',email:'b@example.com',age:20,ownerId:accountA})).status,201);
  assert.equal(records.at(-1).ownerId,accountB);
  assert.equal((await request('/usuarios',accountB,'POST',{name:'Teste',email:'invalid',age:-1})).status,400);
});
test('tokens expirados, compartilhados antigos e demo não acessam a coleção',async()=>{
  assert.equal((await request('/usuarios','demo-access')).status,401);
  assert.equal((await request('/usuarios','demo:random')).status,401);
  assert.equal((await request('/usuarios',accountA,'GET',undefined,{exp:1})).status,401);
});
test('cada entrada demonstrativa recebe um identificador diferente',async()=>{
  const a=await (await fetch(url+'/auth/demo',{method:'POST'})).json();
  const b=await (await fetch(url+'/auth/demo',{method:'POST'})).json();
  assert.notEqual(a.user.id,b.user.id);
  assert.equal(jwt.verify(a.token,process.env.JWT_SECRET).demo,true);
  const denied=await fetch(url+'/usuarios',{headers:{Authorization:`Bearer ${a.token}`}});
  assert.equal(denied.status,401);
});

test('cadastro e login validam credenciais sem devolver hash da senha',async()=>{
  const body={name:'Conta Teste',email:'account@example.com',password:'Example!12345'};
  const register=await fetch(url+'/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  assert.equal(register.status,201);
  const created=await register.json();
  assert.equal(created.user.id,'eeeeeeeeeeeeeeeeeeeeeeee');
  assert.equal(created.user.passwordHash,undefined);
  assert.notEqual(accounts.get(body.email).passwordHash,body.password);
  for(const [password,expected]of [[body.password,200],['Wrong!12345',401]]) {
    const response=await fetch(url+'/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:body.email,password})});
    assert.equal(response.status,expected);
    assert.ok(!JSON.stringify(await response.json()).includes('passwordHash'));
  }
});
