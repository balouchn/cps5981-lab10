'use strict';
// Requirement : SR-INP-03 - Registration input is validated before use.
// Property    : Malformed JSON and invalid field types return { ok:false }, never throw.
// Proves      : The parser rejects the listed malformed values without an exception.
// Does NOT prove: The finite cases here do not prove all possible or future input shapes.
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseRegistration } = require('../app/parse');

test('SR-INP-03: parser safely rejects malformed registration input', () => {
  const inputs = ['', 'not json', 'null', '{}', '{"course":42}', '{"course":"CPS5981","credits":"three"}', '[]'];
  for (const input of inputs) {
    assert.doesNotThrow(() => parseRegistration(input));
    const result = parseRegistration(input);
    assert.equal(result.ok, false);
  }
});
