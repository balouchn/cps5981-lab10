'use strict';
// Parses the JSON body of a course-registration request.
// Expected shape: { "course": "CPS5981", "credits": 3 }
function parseRegistration(raw) {
  try {
    const body = JSON.parse(raw);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return { ok: false, error: 'request body must be a JSON object' };
    }
    if (typeof body.course !== 'string' || !/^[A-Z]{2,10}\d{3,4}$/i.test(body.course)) {
      return { ok: false, error: 'course must be a valid course code' };
    }
    if (!Number.isInteger(body.credits) || body.credits < 1 || body.credits > 6) {
      return { ok: false, error: 'credits must be an integer from 1 through 6' };
    }
    return { ok: true, value: { course: body.course.toUpperCase(), credits: body.credits } };
  } catch {
    return { ok: false, error: 'malformed JSON' };
  }
}

module.exports = { parseRegistration };
