'use strict';
// Requirement : SR-XSS-05 - Catalogue search must not return user-controlled executable HTML.
// Property    : Search input containing HTML is HTML-escaped in the response.
// Proves      : The exact payload in this test is not present as executable markup.
// Does NOT prove: This test does not prove every browser context or all output encoders.
const test = require('node:test');
const assert = require('node:assert/strict');
const { start, stop, get } = require('./helpers');

test.before(start);
test.after(stop);

test('SR-XSS-05: catalogue search escapes reflected HTML', async () => {
  const res = await get('/search?q=%3Cscript%3Ealert(1)%3C/script%3E');
  assert.equal(res.status, 200);
  const body = await res.text();
  assert.doesNotMatch(body, /<script>/i);
  assert.match(body, /&lt;script&gt;/i);
});
