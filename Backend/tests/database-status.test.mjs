import test from 'node:test';
import assert from 'node:assert/strict';
import { Prisma } from '@prisma/client';
import { checkDatabase, isDatabaseUnavailable } from '../src/lib/database-status.js';
import { errorHandler } from '../src/middlewares/error-handler.js';

test('readiness checks a real command and handles failed connections', async () => {
  assert.equal(await checkDatabase({ $runCommandRaw: async command => assert.deepEqual(command, {ping:1}) }), true);
  assert.equal(await checkDatabase({ $runCommandRaw: async () => { throw new Error('secret URI'); } }), false);
});
test('readiness has a bounded response time even if the driver hangs', async () => {
  const keepAlive = setTimeout(() => {}, 1000);
  try { assert.equal(await checkDatabase({ $runCommandRaw: () => new Promise(() => {}) }, 15), false); }
  finally { clearTimeout(keepAlive); }
});
test('connection failures return retryable 503 without leaking credentials', () => {
  const error = new Prisma.PrismaClientInitializationError('private database credentials', '5.22.0');
  assert.equal(isDatabaseUnavailable(error), true);
  assert.equal(isDatabaseUnavailable(new Error('application bug')), false);
  assert.equal(isDatabaseUnavailable({code:'P2010',meta:{message:'Server selection timeout: No available servers'}}), true);
  assert.equal(isDatabaseUnavailable({code:'P2010',meta:{message:'Invalid query syntax'}}), false);
  const res = { headers:{}, set(k,v){this.headers[k]=v;return this;}, status(s){this.code=s;return this;}, json(body){this.body=body;return this;} };
  errorHandler(error, {}, res, () => {});
  assert.equal(res.code, 503);
  assert.equal(res.headers['Retry-After'], '30');
  assert.ok(!JSON.stringify(res.body).includes('credentials'));
});
