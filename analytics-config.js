/* LUGHAT privacy-conscious traffic analytics configuration.
 * Leave token empty to keep analytics completely disabled.
 * The Cloudflare token is a public site identifier, not a secret credential.
 */
window.LUGHAT_ANALYTICS_CONFIG = Object.freeze({
  provider: "cloudflare-web-analytics",
  token: "5305c6b137274c9f8e969322912fbcad"
});
