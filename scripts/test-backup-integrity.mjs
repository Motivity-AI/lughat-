#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'backup-integrity.js'), 'utf8');
const browser = { crypto: webcrypto };
vm.runInNewContext(source, { window: browser, TextEncoder }, { filename: 'backup-integrity.js' });
const integrity = browser.LUGHAT_BACKUP_INTEGRITY;
assert.ok(integrity, 'backup integrity API must register');

const original = {
  app: 'LUGHAT_GLOBAL',
  backupVersion: 1,
  exportedAt: '2026-12-31T00:00:00.000Z',
  stateVersion: 9,
  state: { xp: 120, done: ['a1-01'] },
  states: {
    en: { xp: 120, done: ['a1-01'] },
    fr: { xp: 40, done: ['fr-a1-01'] }
  }
};
const sealed = await integrity.seal(original, webcrypto);
assert.equal(sealed.backupVersion, 2);
assert.equal(sealed.integrity.algorithm, 'SHA-256');
assert.match(sealed.integrity.digest, /^[a-f0-9]{64}$/);
assert.deepEqual(
  JSON.parse(JSON.stringify(await integrity.verify(sealed, webcrypto))),
  { valid: true, legacy: false }
);

// Canonical hashing must ignore object key insertion order.
const reordered = {
  states: {
    fr: { done: ['fr-a1-01'], xp: 40 },
    en: { done: ['a1-01'], xp: 120 }
  },
  state: { done: ['a1-01'], xp: 120 },
  stateVersion: 9,
  exportedAt: '2026-12-31T00:00:00.000Z',
  backupVersion: 2,
  app: 'LUGHAT_GLOBAL',
  integrity: sealed.integrity
};
assert.equal((await integrity.verify(reordered, webcrypto)).valid, true);

// Any changed progress or metadata must invalidate the backup before restore.
const tampered = JSON.parse(JSON.stringify(sealed));
tampered.states.en.xp = 9999;
assert.equal((await integrity.verify(tampered, webcrypto)).valid, false);
const metadataTampered = JSON.parse(JSON.stringify(sealed));
metadataTampered.exportedAt = '2027-01-01T00:00:00.000Z';
assert.equal((await integrity.verify(metadataTampered, webcrypto)).valid, false);

// Older backups remain importable, but are explicitly marked as legacy.
assert.deepEqual(
  JSON.parse(JSON.stringify(await integrity.verify(original, webcrypto))),
  { valid: true, legacy: true }
);
assert.deepEqual(
  JSON.parse(JSON.stringify(await integrity.verify({ app: 'LUGHAT_GLOBAL', backupVersion: 3 }, webcrypto))),
  { valid: false, legacy: false }
);
await assert.rejects(
  () => integrity.seal({ app: 'LUGHAT_GLOBAL', state: { xp: Infinity } }, webcrypto),
  /non-finite/
);

console.log('Backup integrity: PASS — SHA-256 sealing, stable canonicalization, tamper detection, legacy compatibility and invalid envelope rejection.');
