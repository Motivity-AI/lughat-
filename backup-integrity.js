(function (root) {
  'use strict';

  const APP = 'LUGHAT_GLOBAL';
  const VERSION = 2;
  const ALGORITHM = 'SHA-256';

  function canonicalize(value) {
    if (value === null || typeof value === 'boolean' || typeof value === 'string') {
      return JSON.stringify(value);
    }
    if (typeof value === 'number') {
      if (!Number.isFinite(value)) throw new Error('Backup contains a non-finite number');
      return JSON.stringify(value);
    }
    if (Array.isArray(value)) {
      return '[' + value.map(canonicalize).join(',') + ']';
    }
    if (value && typeof value === 'object') {
      const keys = Object.keys(value).sort();
      return '{' + keys.map((key) =>
        JSON.stringify(key) + ':' + canonicalize(value[key])
      ).join(',') + '}';
    }
    throw new Error('Backup contains an unsupported value');
  }

  function unsignedPayload(payload) {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload) ||
        payload.app !== APP) throw new Error('Invalid LUGHAT backup envelope');
    canonicalize(payload);
    const copy = JSON.parse(JSON.stringify(payload));
    delete copy.integrity;
    return copy;
  }

  async function digest(payload, cryptoProvider) {
    const provider = cryptoProvider || root.crypto;
    if (!provider || !provider.subtle || typeof provider.subtle.digest !== 'function') {
      throw new Error('Secure backup verification is unavailable on this device');
    }
    const bytes = new TextEncoder().encode(canonicalize(payload));
    const result = await provider.subtle.digest(ALGORITHM, bytes);
    return Array.from(new Uint8Array(result), (byte) =>
      byte.toString(16).padStart(2, '0')
    ).join('');
  }

  async function seal(payload, cryptoProvider) {
    const copy = unsignedPayload(payload);
    copy.backupVersion = VERSION;
    copy.integrity = {
      algorithm: ALGORITHM,
      digest: await digest(copy, cryptoProvider)
    };
    return copy;
  }

  async function verify(payload, cryptoProvider) {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload) ||
        payload.app !== APP) throw new Error('Invalid LUGHAT backup envelope');
    if (payload.backupVersion === 1) return { valid: true, legacy: true };
    if (payload.backupVersion !== VERSION || !payload.integrity ||
        payload.integrity.algorithm !== ALGORITHM ||
        typeof payload.integrity.digest !== 'string' ||
        !/^[a-f0-9]{64}$/.test(payload.integrity.digest)) {
      return { valid: false, legacy: false };
    }
    const expected = await digest(unsignedPayload(payload), cryptoProvider);
    return {
      valid: expected === payload.integrity.digest,
      legacy: false
    };
  }

  root.LUGHAT_BACKUP_INTEGRITY = Object.freeze({
    version: VERSION,
    canonicalize,
    seal,
    verify
  });
})(window);
