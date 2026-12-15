import test from 'node:test';
import assert from 'node:assert/strict';
import { demoStore } from '../src/service/demo-store.ts';
function memory() { const data = new Map<string,string>(); return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string,value: string) => { data.set(key,value); } }; }
test('visitantes usam exemplos isolados e CRUD persiste na própria sessão', () => {
  const storage = memory(), a = demoStore('a',storage), b = demoStore('b',storage);
  assert.equal(a.list().length, 3);
  const user = a.save({ name: 'Exemplo Teste', email: 'test@example.com', age: 30 });
  assert.equal(a.list().length, 4);
  assert.equal(b.list().length, 3);
  assert.equal(a.save({ name: 'Editado' },user.id).name, 'Editado');
  a.remove(user.id);
  assert.equal(a.list().length, 3);
});
test('dados inválidos e duplicados não substituem a lista', () => {
  const store = demoStore('test',memory());
  assert.throws(() => store.save({ name: 'A',email: 'email', age: -1 }));
  assert.throws(() => store.save({ name: 'Marina',email: 'marina@example.com', age: 30 }));
  assert.equal(store.list().length, 3);
});
