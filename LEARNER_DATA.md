# LUGHAT GLOBAL — Learner progress storage

## Purpose

Learner progress is stored in a language-specific namespace so that XP, completed lessons, mistakes, spaced-repetition records, certificates, and settings from one language cannot overwrite another language's record.

## Storage contract

- Key format: `lughat_progress_v1:{languageCode}`.
- Each value is an envelope containing `app`, `version`, `language`, `updatedAt`, and `state`.
- Language codes are restricted to two or three lowercase letters.
- Reads reject malformed JSON, foreign app identifiers, unsupported envelope versions, mismatched language codes, and non-object state.
- Writes serialize a copy of the state before storing it.
- The storage module does not transmit learner data to a server.

## Compatibility and migration

The current English application remains compatible with `lughat_state_v9` and the earlier v8/v7/v6 keys. On first load, the sanitized English state is copied into `lughat_progress_v1:en`. The old key is intentionally retained as a compatibility and recovery copy; migration never deletes it.

The existing application continues writing the legacy English key while also updating the English namespace. Other language namespaces can be used independently by future language-specific course flows.

## API

```js
const store = window.LUGHAT_LEARNER_STORE;
store.read('en');
store.write('es', { xp: 10, done: [] });
store.migrate('en', 'lughat_state_v9');
```

An unavailable or malformed record returns `null` from `read`. Invalid language codes or state objects throw on `write`. Callers should handle storage quota and privacy-mode errors.

## Release boundary

This module establishes isolated persistence, not a complete multilingual learner experience. The current lesson UI and progress calculations still operate on English. A language selector must not activate another course until its lesson payload, placement test, speech settings, progress restoration, and regression tests are ready.
