# LUGHAT GLOBAL — Mobile release checklist

This guide separates preview builds from store-ready releases. A successful CI build is not, by itself, permission to publish.

## Current verified build types

- Android preview: unsigned/debug APK from `.github/workflows/mobile-android.yml`. It is for installation and QA, not Google Play submission.
- iOS preview: unsigned iOS Simulator app from `.github/workflows/mobile-ios.yml`. It is not an iPhone IPA and cannot be submitted to App Store Connect.
- Android store candidate: signed Android App Bundle (AAB) from `.github/workflows/android-signed-release.yml`.
- iOS store candidate: signed IPA from `.github/workflows/ios-signed-release.yml`.

The signed workflows build artifacts; they do not upload or submit the app to either store.

## Android — prerequisites

1. Create and maintain the Google Play Console developer account and app listing.
2. Confirm the application ID is `com.motivity.lughatglobal`.
3. Create an upload keystore and keep a secure offline backup. Losing the upload key can complicate future updates.
4. Add these repository Actions secrets; never commit them or paste them into chat:
   - `ANDROID_KEYSTORE_BASE64`
   - `ANDROID_KEYSTORE_PASSWORD`
   - `ANDROID_KEY_ALIAS`
   - `ANDROID_KEY_PASSWORD`
5. Select a release version and a positive, unused `versionCode` in Play Console.
6. Run **Build signed LUGHAT Android App Bundle** manually with those version inputs.
7. Review the generated AAB and upload it through Play Console. Complete store listing, content rating, data-safety, target-audience, testing-track and policy requirements before requesting production rollout.

## iOS — prerequisites

1. Enroll in the Apple Developer Program and create the App Store Connect app record.
2. Confirm the bundle identifier is `com.motivity.lughatglobal`.
3. Create an Apple Distribution certificate and an App Store provisioning profile for that bundle ID.
4. Add these repository Actions secrets; never commit them or paste them into chat:
   - `IOS_DISTRIBUTION_CERTIFICATE_P12_BASE64`
   - `IOS_DISTRIBUTION_CERTIFICATE_PASSWORD`
   - `IOS_PROVISIONING_PROFILE_BASE64`
   - `IOS_TEAM_ID`
5. Choose a marketing version and a new build number.
6. Run **Build signed LUGHAT iOS App Store IPA** manually.
7. Validate the IPA, then upload it to App Store Connect using Apple's supported upload tooling. Complete privacy details, screenshots, age rating, review information and required compliance declarations.

## Before either store submission

- Verify onboarding, language selection, lesson progression, placement, audio playback, microphone permission and speech-recognition fallback on real supported devices.
- Test offline launch and update behavior.
- Verify backup export/import and restoration without overwriting another language's learner data.
- Verify certificates and print/share flows.
- Review every language marked available with qualified language reviewers. Draft or planned languages must remain unavailable to learners.
- Confirm privacy disclosures match actual collection and third-party SDK behavior.
- Preserve the signing keys, release artifacts, version numbers and review evidence securely.

## Free installation without store publication

The hosted web app can be installed as a Progressive Web App (PWA) on supported browsers. This is separate from a Google Play or App Store listing and does not create a native store release.

## Release status rule

Do not describe LUGHAT as published until the relevant store has accepted the submitted build and the listing is actually available. A CI success, APK, AAB or IPA alone does not establish publication.
