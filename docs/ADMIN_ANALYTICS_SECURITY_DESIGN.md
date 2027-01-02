# LUGHAT — Private Admin Analytics Security Design

**Status:** design proposal only. No analytics events are collected by this document or by the current static application.

## 1. Current boundary

LUGHAT is published as a static GitHub Pages application. Learner progress is stored locally in each learner's browser/device. The current application has no application server, central learner database, server-side login, or central analytics store.

Consequences:

- A browser-local progress record cannot be counted as a global user.
- A hidden URL, client-side password, JavaScript role flag, or secret embedded in the app cannot protect an administrator dashboard.
- GitHub Pages can publish the dashboard's static interface, but it cannot enforce administrator access to private data or safely receive/store analytics events by itself.
- No global user counts should be displayed until a trusted collection and storage service exists.

## 2. Product access model

| Area | Learners and visitors | Owner / administrator |
|---|---|---|
| Public learning app | Open and free | Open and free |
| Personal learning progress | Their own device only | No access to individual learner records |
| Global aggregate dashboard | Not visible | Visible after server-verified authentication |
| Raw event records | No access | No routine access; aggregate reporting only |

The dashboard must not expose individual learning histories, answers, recordings, names, email addresses, or device-level activity.

## 3. Minimum useful aggregate metrics

Only after the backend and privacy notice are approved:

- **Visits:** total page visits, with automated/bot traffic filtered where practical.
- **Estimated unique visitors:** a privacy-preserving estimate; never label this as registered users because LUGHAT has no learner accounts.
- **Learning starts:** distinct anonymous browsers that start at least one lesson in the reporting period.
- **Active learners:** anonymous browsers with a lesson-start or lesson-completion event in a day/week/month (DAU/WAU/MAU estimates).
- **Course interest:** aggregate language and CEFR-level selections.
- **Learning activity:** lesson starts and completions, grouped by language and level.
- **Sharing:** invite/share action counts, not recipients or contact details.

Each metric must show its definition, reporting window, and whether it is an estimate. Do not infer retention or completion rates from page views alone.

## 4. Event minimization

A future collector should accept only a small allowlist of event types, for example:

- `page_view`
- `lesson_started`
- `lesson_completed`
- `language_selected`
- `invite_share_clicked`

Permitted fields should be limited to an event name, coarse timestamp, language code, CEFR level, app version, and a short-lived pseudonymous browser token if unique estimates are required.

Never collect:

- Learner names, email addresses, phone numbers, contact lists, or social-share recipients.
- Lesson answers, typed responses, free-text conversations, or placement-test responses.
- Microphone recordings, transcripts, speech samples, or other audio.
- Full IP addresses, precise location, advertising identifiers, or cross-site identifiers.
- Personal learner progress exports or certificate contents.

Do not put sensitive values in URLs, analytics payloads, or logs. Validate event names and fields server-side; reject unknown fields.

## 5. Administrator authentication and authorization

- Authentication must be verified by the backend, not by browser JavaScript.
- Authorization must be checked on every dashboard data request by a server-side administrator allowlist/role.
- The public client must never contain service-role keys, database credentials, private tokens, or administrator passwords.
- Dashboard APIs must deny access by default and return no aggregate data to unauthenticated or non-admin callers.
- Use secure, HttpOnly, SameSite cookies or an equivalent reviewed session mechanism; protect state-changing requests against CSRF.
- Apply rate limits and audit administrator sign-ins and access to aggregate reports without recording learner content.
- Do not create learner accounts as a prerequisite for learning.

## 6. Retention and privacy controls

Before launch, publish a plain-language notice describing the exact events, purpose, service provider, retention period, and how analytics can be disabled where required. Collect only after any required consent is obtained.

The implementation owner must choose and document a short retention period for raw events. Prefer aggregated totals for longer-term trend reporting, and delete raw events automatically. Provide a way to disable analytics without breaking lessons, progress, offline use, or sharing.

## 7. Free-service and deployment gate

No provider is selected by this design. Before implementation, compare available free tiers against:

1. No mandatory paid subscription or credit card for the intended usage.
2. Server-side authentication and role enforcement.
3. Private event ingestion and aggregate queries.
4. Documented quotas, rate limits, data residency, retention, and export/deletion controls.
5. No requirement to expose privileged credentials to the public app.
6. A migration/export path that avoids vendor lock-in.

If no suitable free option meets these requirements, keep analytics disabled rather than adding an insecure or unexpectedly billable service.

## 8. Release acceptance criteria

Do not ship the global dashboard until all checks pass:

- An unauthenticated request cannot read dashboard data.
- A normal learner account (if accounts are ever introduced) cannot read dashboard data.
- A non-admin cannot gain access by changing client-side state or calling the API directly.
- No secrets or private data appear in the static build, source maps, repository, or public logs.
- Event payloads contain only allowlisted fields.
- No learner answer, conversation, voice, or contact data is collected.
- Analytics can be disabled without affecting learning functionality.
- Aggregates are clearly labelled as estimates where identity is not verified.
- Automated access-control, privacy, retention, and event-schema tests pass.
- The public privacy notice matches the deployed behavior.

## 9. Implementation decision still required

This proposal deliberately does not select a backend or begin collection. The next implementation step is to verify a genuinely free provider (or an already available user-controlled backend), review its security and privacy terms, and then build the server-side ingestion and administrator authorization before adding the dashboard UI.
