#!/usr/bin/env node
/**
 * Regression tests for LUGHAT learner progress persistence.
 * These tests protect the stored progress envelope and legacy migration path.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'learner-store.js'), 'utf8');
const browser = {};
vm.runInNewContext(source, { window: browser }, { filename: 'learner-store.js' });
const store = browser.LUGHAT_LEARNER_STORE;
assert.ok(store, 'learner store must register its public API');

function memoryStorage(seed = {}) {
  const values = new Map(Object.entries(seed));
  return {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); },
    inspect(key) { return values.get(key); }
  };
}

const state = {
  name: 'Learner',
  xp: 125,
  done: ['a1-01', 'a1-02'],
  srs: { hello: { box: 2, due: '2027-01-01' } }
};

// Stable, normalized keys and input validation.
assert.equal(store.key('EN'), 'lughat_progress_v1:en');
assert.throws(() => store.key('../en'), /Invalid language code/);
assert.throws(() => store.key('e'), /Invalid language code/);

// Round-trip persistence must preserve the complete learner state.
const storage = memoryStorage();
const envelope = store.write('EN', state, storage);
assert.equal(envelope.app, 'LUGHAT_GLOBAL');
assert.equal(envelope.version, store.version);
assert.equal(envelope.language, 'en');
assert.equal(typeof envelope.updatedAt, 'number');
assert.equal(JSON.stringify(store.read('en', storage)), JSON.stringify(state));
assert.equal(JSON.parse(storage.inspect(store.key('en'))).state.xp, 125);

// Invalid state writes must fail instead of silently storing unusable data.
assert.throws(() => store.write('en', null, storage), /must be an object/);
assert.throws(() => store.write('en', [], storage), /must be an object/);
assert.throws(() => store.write('en', { value: 1n }, storage), /BigInt|serialize/i);

// Corrupt, mismatched, and unsupported envelopes must not be treated as progress.
const invalid = memoryStorage({
  [store.key('en')]: '{not-json'
});
assert.equal(store.read('en', invalid), null);
invalid.setItem(store.key('en'), JSON.stringify({
  app: 'OTHER_APP', version: store.version, language: 'en', state
}));
assert.equal(store.read('en', invalid), null);
invalid.setItem(store.key('en'), JSON.stringify({
  app: 'LUGHAT_GLOBAL', version: store.version + 1, language: 'en', state
}));
assert.equal(store.read('en', invalid), null);
invalid.setItem(store.key('en'), JSON.stringify({
  app: 'LUGHAT_GLOBAL', version: store.version, language: 'fr', state
}));
assert.equal(store.read('en', invalid), null);

// Legacy migration is one-way, idempotent, and keeps the original key intact.
const legacyKey = 'lughat_state_v6';
const legacyState = { name: 'Legacy learner', xp: 480, done: ['a1-01'] };
const migrationStorage = memoryStorage({
  [legacyKey]: JSON.stringify(legacyState)
});
const migrated = store.migrate('en', legacyKey, migrationStorage);
assert.equal(migrated.migrated, true);
assert.equal(JSON.stringify(migrated.state), JSON.stringify(legacyState));
assert.equal(JSON.stringify(store.read('en', migrationStorage)), JSON.stringify(legacyState));
assert.equal(migrationStorage.inspect(legacyKey), JSON.stringify(legacyState));
assert.equal(store.migrate('en', legacyKey, migrationStorage).migrated, false);

// Existing current-format progress always wins over a legacy copy.
const currentState = { name: 'Current learner', xp: 900 };
store.write('en', currentState, migrationStorage);
const preferred = store.migrate('en', legacyKey, migrationStorage);
assert.equal(preferred.migrated, false);
assert.equal(JSON.stringify(preferred.state), JSON.stringify(currentState));

// Malformed legacy data is ignored without writing a new progress record.
const malformedLegacy = memoryStorage({ [legacyKey]: 'null' });
const rejectedLegacy = store.migrate('fr', legacyKey, malformedLegacy);
assert.equal(rejectedLegacy.state, null);
assert.equal(rejectedLegacy.migrated, false);
assert.equal(store.read('fr', malformedLegacy), null);

// Multi-language restore is atomic: a failed later write rolls back prior writes.
const atomicKeyEn = store.key('en');
const atomicKeyFr = store.key('fr');
const atomicKeyDe = store.key('de');
const atomicValues = new Map([
  [atomicKeyEn, JSON.stringify({ previous: 'english' })],
  [atomicKeyFr, JSON.stringify({ previous: 'french' })]
]);
let atomicWrites = 0;
const atomicStorage = {
  getItem(key) { return atomicValues.has(key) ? atomicValues.get(key) : null; },
  setItem(key, value) {
    atomicWrites++;
    if (atomicWrites === 2) throw new Error('simulated quota failure');
    atomicValues.set(key, String(value));
  },
  removeItem(key) { atomicValues.delete(key); }
};
assert.throws(() => store.restoreMany([
  ['en', { xp: 10, done: ['a1-01'] }],
  ['fr', { xp: 20, done: ['fr-a1-01'] }],
  ['de', { xp: 30, done: ['de-a1-01'] }]
], atomicStorage), /simulated quota failure/);
assert.equal(atomicValues.get(atomicKeyEn), JSON.stringify({ previous: 'english' }));
assert.equal(atomicValues.get(atomicKeyFr), JSON.stringify({ previous: 'french' }));
assert.equal(atomicValues.has(atomicKeyDe), false);

// All entries are validated before the first storage write; duplicates are rejected.
const untouched = memoryStorage();
assert.throws(() => store.restoreMany([
  ['en', { xp: 1 }],
  ['EN', { xp: 2 }]
], untouched), /Duplicate language/);
assert.equal(untouched.inspect(atomicKeyEn), undefined);
assert.deepEqual(
  JSON.parse(JSON.stringify(store.restoreMany([
    ['en', { xp: 55, done: ['a1-01'] }],
    ['fr', { xp: 75, done: ['fr-a1-01'] }]
  ], untouched))),
  { restored: 2, languages: ['en', 'fr'] }
);
assert.equal(store.read('en', untouched).xp, 55);
assert.equal(store.read('fr', untouched).xp, 75);

// Selective restore returns one requested language and leaves all other progress intact.
const backupEntries = [
  ['en', { xp: 10, done: ['a1-01'] }],
  ['fr', { xp: 20, done: ['fr-a1-01'] }],
  ['de', { xp: 30, done: ['de-a1-01'] }]
];
assert.deepEqual(JSON.parse(JSON.stringify(store.selectEntries(backupEntries, 'FR'))), [
  ['fr', { xp: 20, done: ['fr-a1-01'] }]
]);
assert.equal(store.selectEntries(backupEntries, 'ALL').length, 3);
assert.throws(() => store.selectEntries(backupEntries, 'es'), /missing or duplicated/);
assert.throws(() => store.selectEntries([['fr', {}], ['FR', {}]], 'fr'), /missing or duplicated/);
const selectiveStorage = memoryStorage();
store.write('en', { xp: 900, done: ['a1-01'] }, selectiveStorage);
store.write('de', { xp: 800, done: ['de-a1-01'] }, selectiveStorage);
store.restoreMany(store.selectEntries(backupEntries, 'fr'), selectiveStorage);
assert.equal(store.read('en', selectiveStorage).xp, 900);
assert.equal(store.read('de', selectiveStorage).xp, 800);
assert.equal(store.read('fr', selectiveStorage).xp, 20);

// Storage failures are surfaced by writes and safely contained by reads.
const blockedStorage = {
  getItem() { throw new Error('blocked'); },
  setItem() { throw new Error('quota exceeded'); }
};
assert.equal(store.read('en', blockedStorage), null);
assert.throws(() => store.write('en', state, blockedStorage), /quota exceeded/);
assert.throws(() => store.write('en', state), /storage is unavailable/);

console.log('Learner store integrity: PASS — key validation, round-trip, envelope rejection, migration, precedence, and storage failures.');
