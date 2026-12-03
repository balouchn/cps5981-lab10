'use strict';
// Requirement : SR-AUTHZ-02 - A student may read only the student's own ledger.
// Property    : S1001 receives 403 for S1002's ledger and retains access to S1001's ledger.
// Proves      : Under this test, cross-student ledger access is denied and owner access remains.
// Does NOT prove: This does not prove every role or every route is authorized.
const test = require('node:test');
const assert = require('node:assert/strict');
const { start, stop, login, get } = require('./helpers');

test.before(start);
test.after(stop);

test('SR-AUTHZ-02: owner-only ledger reads', async () => {
  const token = await login('S1001', '4417');
  const own = await get('/api/students/S1001/ledger', token);
  assert.equal(own.status, 200);
  assert.equal((await own.json()).studentId, 'S1001');

  const other = await get('/api/students/S1002/ledger', token);
  assert.equal(other.status, 403);
  const body = await other.text();
  assert.doesNotMatch(body, /4310|Bursar hold|Federal Pell/i);
});
