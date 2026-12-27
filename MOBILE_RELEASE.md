# LUGHAT GLOBAL — Android and iOS release track

## Goal

Package the existing web application as native Android and iOS apps without replacing its learning engine or course data. Capacitor loads a local bundle in the native app, so opening lessons must not depend on the GitHub Pages site being online.

## Current implementation

- capacitor.config.ts defines the stable application ID: com.motivity.lughat.
- scripts/prepare-mobile.mjs copies the app entry point, course files, language catalogue, runtime modules, PWA assets, and certificate registry into www/.
- scripts/validate-mobile-bundle.mjs checks essential assets before native builds.
- The Android workflow creates a debug QA APK and stores it as a short-lived GitHub Actions artifact.
- The iOS workflow creates an unsigned simulator build. It is not an App Store archive.

## Important learner-data migration boundary

A native app has a separate WebView storage origin from Safari/Chrome and from the installed PWA. Existing browser localStorage is not automatically visible to the native app. The current in-app backup flow must be upgraded and tested to export/import every language namespace before a public mobile release is declared safe for existing learners. Do not uninstall the old PWA or clear browser data before completing and verifying that migration.

The current backup UI exports the active learner state only. That is not yet sufficient to guarantee that progress across every language can be transferred. The migration upgrade is a release blocker, not an optional enhancement.

## Release gates

1. Pass the existing course/runtime validation suite and mobile bundle validation.
2. Upgrade backup/restore to a versioned all-language archive, validate it, and test round-trip restoration without overwriting unrelated progress.
3. Build and install the Android QA APK on real devices; test lessons, offline launch, speech, microphone permission, backup/restore, certificates, and screen sizes.
4. Build and test the iOS app on a real iPhone. Confirm speech and microphone permission behaviour in WKWebView.
5. Prepare store assets, privacy disclosures, support URL, age/content declarations, and a public privacy policy.
6. Configure Android signing and Play App Signing; create a signed Android App Bundle (AAB) for Play Console.
7. Configure Apple Developer signing, bundle provisioning, App Store Connect metadata, and TestFlight review before App Store submission.

## Build commands

    npm install
    npm run mobile:prepare
    npm run mobile:validate
    npx cap add android
    npx cap sync android
    npx cap open android

On macOS, additionally:

    npx cap add ios
    npx cap sync ios
    npx cap open ios

Never commit signing keys, provisioning profiles, API credentials, or keystores. Store release secrets in the CI secret manager only.
