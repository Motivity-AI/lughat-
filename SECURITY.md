# Security and privacy

LUGHAT GLOBAL is currently a static, browser-based learning application. This document describes the current architecture, not a promise that future versions will behave identically.

## Current data handling

- Learner progress and preferences are stored in the browser's `localStorage` on the device in use.
- The app does not currently require an account, password, or application server to use its core lessons.
- Clearing browser site data, using a private browsing session, or switching devices can make locally stored progress unavailable. Users should not assume that progress is backed up or synchronized.
- Speech playback and speech recognition depend on browser and operating-system capabilities. Depending on the device and browser, speech services may process audio or text outside the app. Do not use microphone features for confidential material.
- The app shell and course files are static assets. The service worker caches same-origin GET responses for offline use.

## Development rules

1. Never commit API keys, access tokens, passwords, private certificates, or production credentials.
2. Do not put secrets in browser JavaScript, HTML, JSON, or public GitHub Actions logs. Anything shipped to the browser is public.
3. Keep third-party scripts and dependencies to a minimum. Review their source, permissions, update history, and licensing before adoption.
4. Do not collect personal information, microphone recordings, or analytics without a clear user-facing purpose, disclosure, and appropriate consent.
5. Validate all imported course content and treat remote content as untrusted data. Do not execute course strings as JavaScript or HTML.
6. Preserve learner progress during schema migrations. Never silently reset or delete an older state format.
7. Keep security-sensitive changes reviewable through pull requests and automated checks.

## Reporting a vulnerability

Please report suspected vulnerabilities privately to the repository maintainers rather than publishing exploit details in a public issue. Include the affected page or file, impact, and reproducible steps where safe. Do not include real user data, credentials, or recordings in a report.

## Scope and limitations

The current app has no server-side authentication or cloud synchronization. A static app cannot provide server-enforced access control for content shipped to the client. Before introducing accounts, payments, AI services, cloud storage, or analytics, the project must add a reviewed data-flow design, retention rules, access controls, and an updated privacy notice.
