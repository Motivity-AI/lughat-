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

  root.LUGHAT_LEARNER_STORE = Object.freeze({
    version: VERSION,
    key,
    read,
    write,
    migrate
  });
})(window);
