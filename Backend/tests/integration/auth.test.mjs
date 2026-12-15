import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { MongoMemoryReplSet } from 'mongodb-memory-server-core';
import jwt from 'jsonwebtoken';

let database, prisma, server, base;
before(async () => {
  database = await MongoMemoryReplSet.create({ replSet: { count:1, storageEngine:'wiredTiger' }, instanceOpts:[{ ip:'127.0.0.1', launchTimeout:60000 }] });
  const uri = database.getUri('authflow_integration') + '&serverSelectionTimeoutMS=5000&connectTimeoutMS=5000';
  if (!/^mongodb:\/\/127\.0\.0\.1:\d+\/authflow_integration\?/.test(uri)) throw new Error('Refusing a non-disposable database');
  process.env.DATABASE_URL = uri;
  process.env.JWT_SECRET = 'integration-only-never-use-in-production-123456789';
  execFileSync(process.execPath, [fileURLToPath(new URL('../../node_modules/prisma/build/index.js', import.meta.url)), 'db', 'push', '--skip-generate'], { cwd:fileURLToPath(new URL('../../',import.meta.url)), env:process.env, stdio:'pipe' });
  ({ default:prisma } = await import('../../src/lib/prisma.js'));
  const { default:app } = await import('../../src/app.js');
  server=app.listen(0,'127.0.0.1');
  await new Promise(resolve=>server.once('listening',resolve));
  base=`http://127.0.0.1:${server.address().port}`;
}, {timeout:360000});
after(async () => {
  if(server) await new Promise(resolve=>server.close(resolve));
  await prisma?.$disconnect();
  await database?.stop();
});
const post = (path, body) => fetch(base+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});

test('real database: registration, duplicate, login, persistence, expiry and logout boundary', async () => {
  assert.equal((await fetch(base+'/ready')).status,200);
  const input={name:'Integration Visitor',email:'visitor@example.invalid',password:'Example-test-only-123!'};
  const register=await post('/auth/register',input);
  assert.equal(register.status,201);
  const account=await register.json();
  assert.equal(account.user.passwordHash,undefined);
  const stored=await prisma.account.findUnique({where:{email:input.email}});
  assert.notEqual(stored.passwordHash,input.password);
  assert.equal((await post('/auth/register',input)).status,409);
  assert.equal((await post('/auth/login',{...input,password:'Wrong-password'})).status,401);
  const login=await post('/auth/login',input);
  assert.equal(login.status,200);
  const session=await login.json();
  const headers={'Content-Type':'application/json',Authorization:`Bearer ${session.token}`};
  const created=await fetch(base+'/usuarios',{method:'POST',headers,body:JSON.stringify({name:'Example User',email:'record@example.invalid',age:25})});
  assert.equal(created.status,201);
  const renewed=await (await post('/auth/login',input)).json();
  const list=await fetch(base+'/usuarios',{headers:{Authorization:`Bearer ${renewed.token}`}});
  assert.equal((await list.json()).length,1);
  const expired=jwt.sign({sub:account.user.id,exp:1},process.env.JWT_SECRET);
  assert.equal((await fetch(base+'/usuarios',{headers:{Authorization:`Bearer ${expired}`}})).status,401);
  assert.equal((await fetch(base+'/usuarios')).status,401);
  // Logout currently removes the client token; it does not revoke an issued JWT on the server.
});

test('real database outage: readiness and registration return 503 while liveness stays 200', async () => {
  await database.stop();
  assert.equal((await fetch(base+'/health')).status,200);
  assert.equal((await fetch(base+'/ready')).status,503);
  const res=await post('/auth/register',{name:'Outage Test',email:'outage@example.invalid',password:'Example-test-only-123!'});
  assert.equal(res.status,503);
  assert.equal((await res.json()).code,'DATABASE_UNAVAILABLE');
}, {timeout:60000});
