(function (root) {
  'use strict';

  const APP = 'LUGHAT_GLOBAL';
  const VERSION = 1;
  const PREFIX = 'lughat_progress_v1:';

  function languageCode(value) {
    const code = String(value || '').trim().toLowerCase();
    if (!/^[a-z]{2,3}$/.test(code)) throw new Error('Invalid language code');
    return code;
  }

  function storageOf(custom) {
    const storage = custom || root.localStorage;
    if (!storage || typeof storage.getItem !== 'function' ||
        typeof storage.setItem !== 'function') {
      throw new Error('Learner storage is unavailable');
    }
    return storage;
  }

  function key(code) {
    return PREFIX + languageCode(code);
  }

  function decode(raw, code) {
    if (!raw) return null;
    let envelope;
    try { envelope = JSON.parse(raw); } catch (_) { return null; }
    if (!envelope || envelope.app !== APP || envelope.version !== VERSION ||
        envelope.language !== code || !envelope.state ||
        typeof envelope.state !== 'object' || Array.isArray(envelope.state)) return null;
    return envelope.state;
  }

  function read(code, customStorage) {
    const normalized = languageCode(code);
    try {
      return decode(storageOf(customStorage).getItem(key(normalized)), normalized);
    } catch (_) {
      return null;
    }
  }

  function write(code, state, customStorage) {
    const normalized = languageCode(code);
    if (!state || typeof state !== 'object' || Array.isArray(state)) {
      throw new Error('Learner state must be an object');
    }
    const serializedState = JSON.stringify(state);
    if (typeof serializedState !== 'string') throw new Error('Learner state cannot be serialized');
    const envelope = {
      app: APP,
      version: VERSION,
      language: normalized,
      updatedAt: Date.now(),
      state: JSON.parse(serializedState)
    };
    storageOf(customStorage).setItem(key(normalized), JSON.stringify(envelope));
    return envelope;
  }

  // One-way migration: preserve the old key as a rollback/compatibility copy.
  function migrate(code, legacyKey, customStorage) {
    const normalized = languageCode(code);
    const storage = storageOf(customStorage);
    const current = read(normalized, storage);
    if (current) return { state: current, migrated: false };
    if (typeof legacyKey !== 'string' || !legacyKey.trim()) {
      return { state: null, migrated: false };
    }
    let legacy;
    try { legacy = JSON.parse(storage.getItem(legacyKey) || 'null'); } catch (_) { return { state: null, migrated: false }; }
    if (!legacy || typeof legacy !== 'object' || Array.isArray(legacy)) {
      return { state: null, migrated: false };
    }
    write(normalized, legacy, storage);
    return { state: legacy, migrated: true };
  }

  // Select one language from a multi-language backup without touching the others.
  // The caller still passes the selected entry through restoreMany for transactional writes.
  function selectEntries(entries, selection) {
    if (!Array.isArray(entries) || entries.length === 0) {
      throw new Error('A non-empty language backup is required');
    }
    const requested = String(selection || '').trim().toLowerCase();
    if (requested === 'all') return entries.slice();
    const code = languageCode(requested);
    const matches = entries.filter((entry) => Array.isArray(entry) &&
      entry.length === 2 && languageCode(entry[0]) === code);
    if (matches.length !== 1) throw new Error('Selected language is missing or duplicated: ' + code);
    return [matches[0]];
  }

  // Restore several language states as one best-effort transaction. If a write
  // fails, every touched key is rolled back to its exact previous raw value.
  function restoreMany(entries, customStorage) {
    if (!Array.isArray(entries) || entries.length === 0) {
      throw new Error('At least one language state is required');
    }
    const storage = storageOf(customStorage);
    const seen = new Set();
    const prepared = entries.map((entry) => {
      if (!Array.isArray(entry) || entry.length !== 2) {
        throw new Error('Invalid language restore entry');
      }
      const code = languageCode(entry[0]);
      const state = entry[1];
      if (seen.has(code)) throw new Error('Duplicate language in restore: ' + code);
      seen.add(code);
      if (!state || typeof state !== 'object' || Array.isArray(state)) {
        throw new Error('Learner state must be an object');
      }
      const serialized = JSON.stringify(state);
      if (typeof serialized !== 'string') throw new Error('Learner state cannot be serialized');
      return { code, state: JSON.parse(serialized), key: key(code) };
    });
    const snapshots = prepared.map((item) => ({
      key: item.key,
      raw: storage.getItem(item.key)
    }));
    try {
      for (const item of prepared) write(item.code, item.state, storage);
    } catch (error) {
      const rollbackErrors = [];
      for (let i = snapshots.length - 1; i >= 0; i--) {
        const snapshot = snapshots[i];
        try {
          if (snapshot.raw === null) {
            if (typeof storage.removeItem !== 'function') {
              throw new Error('Storage cannot remove a newly created progress record');
            }
            storage.removeItem(snapshot.key);
          } else {
            storage.setItem(snapshot.key, snapshot.raw);
          }
        } catch (rollbackError) {
          rollbackErrors.push(rollbackError);
        }
      }
      if (rollbackErrors.length) {
        try { error.rollbackErrors = rollbackErrors; } catch (_) {}
      }
      throw error;
    }
    return { restored: prepared.length, languages: prepared.map((item) => item.code) };
  }

  root.LUGHAT_LEARNER_STORE = Object.freeze({
    version: VERSION,
    key,
    read,
    write,
    restoreMany,
    selectEntries,
    migrate
  });
})(window);
