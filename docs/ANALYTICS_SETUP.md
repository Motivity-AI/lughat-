# LUGHAT — aggregate traffic analytics

LUGHAT may use Cloudflare Web Analytics to view aggregate traffic for the public
GitHub Pages site. This is optional and is **disabled by default**.

## Enable it

1. Sign in to Cloudflare and open **Web Analytics**.
2. Add the public site `https://motivity-ai.github.io/lughat-/`.
3. Copy the site's Web Analytics token (the public beacon token, not an API key).
4. Put that token in `analytics-config.js` as the value of `token`.
5. Commit the one-line configuration change and wait for GitHub Pages to publish.

Do not put a Cloudflare API token, account API key, password, or other secret in
this file. The beacon token is a public site identifier and will be visible to
site visitors.

## What the owner can see

Cloudflare's dashboard provides aggregate traffic measurements such as page
views, visits, referrers, and geographic/device summaries, subject to the
provider's definitions and reporting limits. These are not a verified count of
individual human beings. A visitor may use multiple devices or browsers, and
privacy-preserving measurement may not deduplicate people across them.

## Privacy and scope

- No learner name, email, password, lesson answers, XP, or local learning
  progress is sent by this integration.
- No learner account or central learner database is introduced.
- Analytics are not loaded while the token is empty or invalid.
- Do not describe visits or unique browsers as registered users or exact people.
- Before enabling analytics, publish an appropriate privacy notice for the
  audiences and jurisdictions in which LUGHAT is offered, and check applicable
  consent/disclosure requirements.

## Disable

Set `token` back to an empty string and publish the change. The loader will
then make no analytics request.
