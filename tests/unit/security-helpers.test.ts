import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml } from '../../src/lib/html';
import { getClientIdentifier, isAllowedOrigin } from '../../src/lib/request';
import { serializeJsonLd } from '../../src/lib/json-ld-serialize';
import { buildContactEmailBodies } from '../../src/lib/contact-email-body';

test('escapeHtml neutralises markup characters', () => {
  assert.equal(escapeHtml(`<img src=x onerror="a('b')">&`), '&lt;img src=x onerror=&quot;a(&#39;b&#39;)&quot;&gt;&amp;');
});

test('email HTML body escapes every user-controlled field', () => {
  const { html, text } = buildContactEmailBodies({
    name: '<b>Eve</b>',
    email: 'eve@example.com',
    subject: '<script>alert(1)</script>',
    message: '<a href="javascript:x">click</a>',
  });
  assert.equal(html.includes('<script>'), false);
  assert.equal(html.includes('<b>Eve</b>'), false);
  assert.equal(html.includes('<a href'), false);
  assert.ok(text.includes('<b>Eve</b>'), 'plain-text body keeps the original text');
});

test('JSON-LD serialisation cannot close a script tag', () => {
  const out = serializeJsonLd({ name: '</script><script>alert(1)</script>' });
  assert.equal(out.includes('</script>'), false);
  assert.deepEqual(JSON.parse(out), { name: '</script><script>alert(1)</script>' });
});

test('origin check: same host, allow-list, and cross-site', () => {
  const same = new Headers({ origin: 'https://me.dev', host: 'me.dev' });
  const other = new Headers({ origin: 'https://evil.example', host: 'me.dev' });
  const none = new Headers({ host: 'me.dev' });
  const listed = new Headers({ origin: 'https://www.me.dev', host: 'internal:3000' });
  const garbage = new Headers({ origin: 'not a url', host: 'me.dev' });
  assert.equal(isAllowedOrigin(same), true);
  assert.equal(isAllowedOrigin(other, ['https://me.dev']), false);
  assert.equal(isAllowedOrigin(none), true);
  assert.equal(isAllowedOrigin(listed, ['https://www.me.dev']), true);
  assert.equal(isAllowedOrigin(garbage), false);
});

test('client identifier prefers the first forwarded address', () => {
  assert.equal(getClientIdentifier(new Headers({ 'x-forwarded-for': '1.1.1.1, 2.2.2.2' })), '1.1.1.1');
  assert.equal(getClientIdentifier(new Headers({ 'x-real-ip': '3.3.3.3' })), '3.3.3.3');
  assert.equal(getClientIdentifier(new Headers()), 'unknown');
});
