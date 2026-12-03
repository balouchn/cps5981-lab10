'use strict';
// Requirement : SR-EXEC-04 - User input cannot become executable server code.
// Property    : A GPA expression outside a decimal-number grammar is rejected with 400.
// Proves      : The crafted expression in this test cannot execute or return a result.
// Does NOT prove: This test does not analyze every possible code-execution sink.
const test = require('node:test');
const assert = require('node:assert/strict');
const { start, stop, get } = require('./helpers');

test.before(start);
test.after(stop);

test('SR-EXEC-04: GPA endpoint rejects executable expressions', async () => {
  const attack = await get('/api/gpa?expr=process.mainModule.constructor._load%28%22child_process%22%29');
  assert.equal(attack.status, 400);
  const body = await attack.text();
  assert.doesNotMatch(body, /child_process|constructor|mainModule/i);
});
