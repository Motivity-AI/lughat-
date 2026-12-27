import assert from 'node:assert/strict';
import { applyCertificateAction } from './register-certificate.mjs';

const id = 'LGT-2026-0123456789ABCDEF';
const base = () => ({ schemaVersion: 1, issuer: 'LUGHAT GLOBAL', updatedAt: null, certificates: [] });
const now = '2026-12-27T12:00:00.000Z';
const registered = applyCertificateAction(base(), {
  action: 'register', id, level: 'B2', date: '2026-12-26', lessons: '100', name: 'Learner'
}, 'authorized-issuer', now);
assert.equal(registered.certificates.length, 1);
assert.equal(registered.certificates[0].status, 'valid');
assert.equal(registered.certificates[0].registeredBy, 'authorized-issuer');
assert.equal(registered.certificates[0].name, 'Learner');
assert.equal(applyCertificateAction(registered, { action: 'revoke', id }, 'issuer-2', now).certificates[0].status, 'revoked');
assert.throws(() => applyCertificateAction(registered, {
  action: 'register', id, level: 'B2', date: '2026-12-26', lessons: 100
}, 'issuer'), /already exists/);
assert.throws(() => applyCertificateAction(base(), {
  action: 'register', id: 'LGT-2026-INVALID', level: 'B2', date: '2026-12-26', lessons: 100
}, 'issuer'), /format/);
assert.throws(() => applyCertificateAction(base(), {
  action: 'register', id, level: 'D1', date: '2026-12-26', lessons: 100
}, 'issuer'), /CEFR level/);
assert.throws(() => applyCertificateAction(base(), {
  action: 'register', id, level: 'B2', date: '2026-02-30', lessons: 100
}, 'issuer'), /real calendar date/);
assert.throws(() => applyCertificateAction(base(), {
  action: 'register', id, level: 'B2', date: '2026-12-26', lessons: 0
}, 'issuer'), /Lesson count/);
assert.throws(() => applyCertificateAction(base(), {
  action: 'revoke', id
}, 'issuer'), /not found/);
process.stdout.write('Certificate registry tests passed.\\n');
