# LUGHAT GLOBAL — release readiness checklist

This document is the shared release gate for Google Play and Apple App Store. A green CI run or simulator/debug build is not a production release.

## 1. Product and learning acceptance

- [ ] Complete the in-app first-run guide and verify Skip / reopen.
- [ ] Test all eight published course languages and every available CEFR level in the live interface, plus Arabic interface and translation coverage.
- [ ] Test placement calibration, course switching, lesson progress, SRS, mistakes, certificates, and learner backup export/import.
- [ ] Test the Conversation Lab opening choice, free-form replies, adaptive multi-turn reactions, retry, dictation, and typed fallback.
- [ ] Verify adaptive reactions do not shift dialogue steps, repeat recursively, or disappear unexpectedly after retry.
- [ ] Have qualified native-language reviewers check naturalness, level progression, translations, and assessment quality. Automated structural audits are not a substitute for editorial review.
- [ ] Test speech playback and recognition on real devices for each language where supported; document unsupported device/language combinations.

## 2. Privacy, security, and user trust

- [ ] Review the final Android and iOS dependency trees and native plugins, including their data collection and third-party processing.
- [ ] Verify microphone and speech-recognition permissions are requested only after the learner starts a relevant activity.
- [ ] Verify denial of microphone permission does not block lessons or typed Conversation Lab replies.
- [ ] Confirm backup files remain learner-controlled and are not uploaded automatically.
- [ ] Keep the public privacy policy linked from the app and both store listings.
- [ ] Complete Google Play Data safety and Apple App Privacy disclosures against the final binaries and SDK behaviour.
- [ ] Verify support contact and support page work.
- [ ] Complete age rating, target audience, child-safety and content questionnaires accurately.
- [ ] Do not place signing credentials, private keys, or API secrets in the repository, release artifacts, or app bundle.

## 3. Android — Google Play

- [ ] Confirm application ID is `com.motivity.lughatglobal` and the package name is final.
- [ ] Confirm target API level is Android 16 / API 36 or higher for new submissions from 31 August 2026. The current Capacitor 9 Android toolchain targets API 37; keep the SDK/build-tools packages and release validator aligned with the generated project.
- [ ] Create and safely back up the upload keystore outside GitHub.
- [ ] Configure the four repository secrets: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, and `ANDROID_KEY_PASSWORD`.
- [ ] Confirm the next unused Play Console `versionCode`; do not guess or reuse it.
- [ ] Run the manual **Build signed LUGHAT Android App Bundle** workflow.
- [ ] Download and verify the signed AAB artifact; retain a secure backup of the upload key.
- [ ] Install a release candidate on a physical Android phone and complete `MOBILE_DEVICE_QA.md`.
- [ ] Upload to an internal testing track first, invite testers, collect feedback, and resolve blockers before production rollout.
- [ ] Complete store title, short/full description, screenshots, 1024×500 feature graphic, icon, category, contact details and Data safety.
- [ ] Submit for review only after all release gates are signed off.

Official policy references:
- Capacitor 9 target SDK matrix: https://capacitorjs.com/docs/android/setting-target-sdk
- Target API: https://support.google.com/googleplay/android-developer/answer/11926878
- User data and Data safety: https://support.google.com/googleplay/android-developer/answer/10144311

## 4. iOS — App Store

- [ ] Confirm bundle ID is `com.motivity.lughatglobal`.
- [ ] Ensure the Apple Developer Program membership and App Store Connect app record are active.
- [ ] Configure the distribution certificate, certificate password, provisioning profile, and Team ID secrets:
  `IOS_DISTRIBUTION_CERTIFICATE_P12_BASE64`,
  `IOS_DISTRIBUTION_CERTIFICATE_PASSWORD`,
  `IOS_PROVISIONING_PROFILE_BASE64`, and `IOS_TEAM_ID`.
- [ ] Confirm the next unused App Store build number.
- [ ] Run the manual **Build signed LUGHAT iOS App Store IPA** workflow.
- [ ] Verify the IPA artifact and signing identity; the simulator artifact is not a substitute.
- [ ] Install on a physical iPhone using TestFlight and complete `MOBILE_DEVICE_QA.md`.
- [ ] Complete App Privacy details, age rating, screenshots for required device classes, description, subtitle, keywords, support URL and privacy URL.
- [ ] Submit to App Review after testing and metadata review.

Official references:
- App privacy: https://developer.apple.com/support/user-privacy-and-data-use/
- TestFlight: https://developer.apple.com/testflight/
- App Review Guidelines: https://developer.apple.com/app-store/review/guidelines/

## 5. Store creative assets

- [ ] Export the approved icon in all required platform sizes from the official LUGHAT artwork.
- [ ] Capture genuine screenshots from the release candidate on real devices; do not use mockups that imply unavailable features.
- [ ] Prepare the Google Play feature graphic (1024×500).
- [ ] Prepare Arabic and English localized store metadata.
- [ ] Verify all screenshots and descriptions match the exact release build and currently available languages.

## 6. Release sign-off

- [ ] Main validation workflow passes.
- [ ] GitHub Pages deployment passes.
- [ ] Android signed AAB workflow passes.
- [ ] iOS signed IPA workflow passes.
- [ ] Physical-device QA passes on Android and iPhone.
- [ ] Privacy and store declarations reviewed against the final binary.
- [ ] Release owner explicitly approves the staged rollout.
- [ ] Record version, build number, commit SHA, artifact checksums, and review status.

**Current state:** website and CI/mobile preview builds have passed. Production signing, physical-device QA, platform disclosures, store creative assets, and store review remain separate release gates.
