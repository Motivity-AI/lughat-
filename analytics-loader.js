/* Optional Cloudflare Web Analytics loader.
 * No request is made unless a valid site token is configured.
 */
(function () {
  "use strict";
  var config = window.LUGHAT_ANALYTICS_CONFIG;
  var token = config && config.provider === "cloudflare-web-analytics"
    ? String(config.token || "").trim()
    : "";
  if (!/^[a-f0-9]{32}$/i.test(token)) return;
  if (document.querySelector('script[data-lughat-analytics="cloudflare"]')) return;

  var script = document.createElement("script");
  script.defer = true;
  script.src = "https://static.cloudflareinsights.com/beacon.min.js";
  script.setAttribute("data-cf-beacon", JSON.stringify({ token: token }));
  script.setAttribute("data-lughat-analytics", "cloudflare");
  script.crossOrigin = "anonymous";
  script.onerror = function () {
    console.warn("LUGHAT analytics could not be loaded; learning remains available.");
  };
  document.head.appendChild(script);
})();
