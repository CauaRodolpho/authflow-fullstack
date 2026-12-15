import test from 'node:test';
import assert from 'node:assert/strict';
import { canRestoreSession, shouldEndSession } from '../src/service/session-policy.ts';
const token = (claims: object) => `header.${Buffer.from(JSON.stringify(claims)).toString('base64url')}.signature`;
test('restores only matching unexpired current-format accounts', () => {
  const id = 'demo:visitor';
  assert.equal(canRestoreSession(token({ sub:id, demo:true, exp:200 }), {id}, 100000), true);
  for(const claims of [{sub:id,demo:true,exp:99},{sub:'demo',demo:true,exp:200},{sub:id,demo:true}]) {
    assert.equal(canRestoreSession(token(claims),{id},100000),false);
  }
  assert.equal(canRestoreSession('broken',{id}),false);
});
test('failed login and stale requests cannot invalidate the current session', () => {
  assert.equal(shouldEndSession(401,'/auth/login','Bearer current','current'),false);
  assert.equal(shouldEndSession(401,'/usuarios','Bearer old','current'),false);
  assert.equal(shouldEndSession(500,'/usuarios','Bearer current','current'),false);
  assert.equal(shouldEndSession(401,'/usuarios','Bearer current','current'),true);
});
