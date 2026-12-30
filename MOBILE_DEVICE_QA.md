# LUGHAT GLOBAL — Mobile device QA checklist

This checklist is the release gate for the Android and iOS native apps. CI success proves that the project packages and validates; it does **not** prove that every feature works on a physical phone.

## Before installing

- [ ] Open the currently used LUGHAT website/PWA and confirm the learner profile and progress are present.
- [ ] In the app, use the **Save** action to export a backup JSON file. Keep the file in a safe location outside the app.
- [ ] Confirm that the backup filename begins with `lughat-global-backup-` and ends in `.json`. The native importer accepts backup files up to 10 MB.
- [ ] Do not uninstall the website/PWA, clear browser data, or reset the learner state.
- [ ] Record a small baseline for each language: learner name, XP, completed lesson count, mistakes/review items, certificates, and current level.

## Android — physical device

- [ ] Install the debug APK from the Actions artifact on a supported Android phone.
- [ ] Launch LUGHAT and verify the branded icon, splash screen, welcome message, and first-run navigation.
- [ ] Import the JSON backup using the app's import/restore control and accept the explicit confirmation.
- [ ] Check every language in the backup separately. Compare learner name, XP, completed lessons, current level, review queue, and certificates with the baseline.
- [ ] Confirm the import reports the number of restored languages.
- [ ] Force-close and reopen the app. Confirm progress remains.
- [ ] Complete one new lesson in a test language, close and reopen, and confirm that new progress persists.
- [ ] Test offline launch and a lesson whose assets have already been downloaded.
- [ ] Test speech playback and pronunciation practice. Deny microphone/speech permission once, confirm the app remains usable, then grant permission and retry.
- [ ] Export a fresh backup from Android and verify that it can be imported into a separate test installation/profile.
- [ ] Test app update installation over the previous build without clearing app data.

## iOS — physical iPhone

- [ ] Install a signed development/TestFlight build on a physical iPhone. The simulator artifact is not a substitute.
- [ ] Verify icon, splash, welcome flow, navigation, and all native permissions.
- [ ] Import the same pre-install backup JSON and compare all language progress against the baseline.
- [ ] Force-close/reopen and confirm persistence.
- [ ] Test offline launch and downloaded lessons.
- [ ] Test speech recognition and permission denial/grant paths.
- [ ] Export a new backup through the iOS share sheet and save it to Files.
- [ ] Test update installation through TestFlight without clearing app data.

## Conversation Lab — multi-turn adaptive dialogue

- [ ] Complete a scenario using the opening multiple-choice response and confirm the correct/recovery branch.
- [ ] Complete a scenario using a typed free-form reply and confirm the reply is retained in the dialogue.
- [ ] On a later ordinary dialogue turn, submit a question, request, thanks, and refusal in supported test languages; verify a contextual follow-up is inserted after that turn.
- [ ] Verify the inserted follow-up is shown as a separate step, can be answered, and does not recursively create another follow-up.
- [ ] Use Retry on an ordinary turn and confirm its generated follow-up is removed without disturbing earlier dialogue steps.
- [ ] Dictate a reply where speech recognition is supported, edit the transcript, and submit it; confirm typed input remains available when speech recognition is unavailable.

## Feature regression matrix

For each published language and every available CEFR level:

- [ ] Language selection and stable/beta labels are correct.
- [ ] Lesson content opens and questions accept valid answers.
- [ ] Progress, XP, streak, hearts, mistakes, and spaced-repetition review update correctly.
- [ ] Speech voice/locale selection matches the selected language where the device supports it.
- [ ] Placement test, level recommendations, and course navigation work.
- [ ] Certificates display the correct learner name and course/level.
- [ ] Backup/export and import preserve progress for all languages, not only the active language.

Additional app features:

- [ ] Theme and sound preferences persist.
- [ ] Learner display name persists.
- [ ] Session resume works after an interrupted lesson.
- [ ] PDF/certificate sharing or printing works where supported.
- [ ] The app remains usable if optional speech or sharing capabilities are unavailable.

## Backup integrity and rollback

The multi-language backup uses the `LUGHAT_GLOBAL` envelope with `backupVersion: 1` and a `states` object keyed by language code. The importer validates each language state before writing. It snapshots existing local states and attempts to restore them if a write fails.

- [ ] Keep the original pre-install backup unchanged until all tests pass.
- [ ] Verify the import confirmation explicitly states that all included languages will be restored.
- [ ] Confirm that a malformed or unsupported backup is rejected without replacing existing progress.
- [ ] Confirm that a failed multi-language write rolls back the previous stored states.
- [ ] Keep the website/PWA as the fallback until both platforms pass the full checklist.

## Release decision

A release may proceed to store review only when:

1. Android physical-device checks are complete.
2. iPhone physical-device checks are complete.
3. Every published course/level passes the feature regression matrix.
4. Backup/restore and update-over-existing-installation checks pass without data loss.
5. Store privacy disclosures match the final binaries and all native plugins.
6. The signed production AAB/IPA is built with the correct version and build number.

Record device model, OS version, app version/build, tester, date, and any defects below before sign-off.

| Platform | Device / OS | App build | Tester / date | Result / defect |
|---|---|---|---|---|
| Android |  |  |  | Pending |
| iPhone |  |  |  | Pending |
