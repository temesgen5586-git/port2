import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONTACT_LIMITS, validateContactPayload } from '../../src/lib/contact-schema';

const valid = { name: 'Abebe Kebede', email: 'abebe@example.com', subject: 'Project inquiry', message: 'Hello, I would like to talk about a project.' };

test('accepts a valid payload and trims whitespace', () => {
  const r = validateContactPayload({ ...valid, name: '  Abebe Kebede  ' });
  assert.equal(r.ok, true);
  if (r.ok) assert.equal(r.data.name, 'Abebe Kebede');
});

test('rejects non-object input without throwing', () => {
  for (const input of [null, undefined, 'text', 42, []]) assert.equal(validateContactPayload(input).ok, false);
});

test('reports an error for every missing field', () => {
  const r = validateContactPayload({});
  assert.equal(r.ok, false);
  if (!r.ok) assert.deepEqual(Object.keys(r.errors).sort(), ['email', 'message', 'name', 'subject']);
});

test('rejects malformed emails and accepts common shapes', () => {
  for (const email of ['plain', 'a@b', 'a b@c.com', '@c.com']) assert.equal(validateContactPayload({ ...valid, email }).ok, false, email);
  for (const email of ['a@b.co', 'first.last+tag@sub.example.org']) assert.equal(validateContactPayload({ ...valid, email }).ok, true, email);
});

test('enforces length limits', () => {
  assert.equal(validateContactPayload({ ...valid, name: 'A' }).ok, false);
  assert.equal(validateContactPayload({ ...valid, name: 'A'.repeat(CONTACT_LIMITS.nameMax + 1) }).ok, false);
  assert.equal(validateContactPayload({ ...valid, subject: 'Hi' }).ok, false);
  assert.equal(validateContactPayload({ ...valid, message: 'short' }).ok, false);
  assert.equal(validateContactPayload({ ...valid, message: 'M'.repeat(CONTACT_LIMITS.messageMax + 1) }).ok, false);
  assert.equal(validateContactPayload({ ...valid, message: 'M'.repeat(CONTACT_LIMITS.messageMax) }).ok, true);
});

test('ignores non-string values', () => {
  assert.equal(validateContactPayload({ ...valid, name: 123 }).ok, false);
});

test('rejects line breaks in single-line fields (email header injection)', () => {
  assert.equal(validateContactPayload({ ...valid, subject: 'Hello\r\nBcc: victim@example.com' }).ok, false);
  assert.equal(validateContactPayload({ ...valid, name: 'A\nB' }).ok, false);
});

test('keeps line breaks inside the message body', () => {
  const r = validateContactPayload({ ...valid, message: 'Line one is here.\nLine two is here.' });
  assert.equal(r.ok, true);
  if (r.ok) assert.match(r.data.message, /\n/);
});
