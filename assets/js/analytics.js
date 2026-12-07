(() => {
  "use strict";

  const consentKey = "tensa.analytics.consent.v1";
  const preferenceKey = "tensa.cloudflare.preference.v1";
  const production = location.protocol === "https:" &&
    location.hostname === "tensaengineering.dev";

  const regionEndpoint = "https://tensa-privacy.tensaengineering.workers.dev/";

  async function consentRequired() {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3000);
      try {
        const response = await fetch(regionEndpoint, { signal: controller.signal, credentials: "omit", cache: "no-store", referrerPolicy: "no-referrer" });
        if (!response.ok) return true;
        const result = await response.json();
        return result.consentRequired !== false;
      } finally {
        clearTimeout(timeout);
      }
    } catch (_) {
      return true;
    }
  }

  function readPreference() {
    try {
      const current = localStorage.getItem(preferenceKey);
      if (current === "accepted" || current === "declined") return current;
      const previous = JSON.parse(localStorage.getItem(consentKey));
      // Do not silently override an earlier refusal.
      if (previous && previous.choice === "declined") return "declined";
    } catch (_) {}
    return null;
  }

  function clearGoogleCookies() {
    if (!production) return;
    document.cookie.split(";").forEach(cookie => {
      const name = cookie.split("=")[0].trim();
      if (name === "_ga" || name.startsWith("_ga_")) {
        const expired = name + "=; Max-Age=0; path=/; Secure";
        document.cookie = expired;
        document.cookie = expired + "; domain=" + location.hostname;
      }
    });
  }

  function loadAnalytics() {
    if (!production || readPreference() === "declined" ||
        document.getElementById("tensa-cloudflare-beacon")) return;
    const script = document.createElement("script");
    script.id = "tensa-cloudflare-beacon";
    script.type = "module";
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.setAttribute("data-cf-beacon", JSON.stringify({
      token: "e0014424cf504dd1b2b0b1647c06e23f"
    }));
    document.head.appendChild(script);
  }

  function showSettings() {
    if (document.getElementById("analytics-consent")) return;
    const notice = document.createElement("section");
    notice.id = "analytics-consent";
    notice.className = "analytics-consent";
    notice.setAttribute("aria-label", "Analytics preferences");
    notice.innerHTML = `
      <h2>Website analytics preferences</h2>
      <p>I use Cloudflare Web Analytics to understand aggregate website
      usage without analytics cookies. You can allow or decline measurement.</p>
      <p>Your choice does not affect access to any content.</p>
      <div class="analytics-consent-actions">
        <button type="button" data-choice="declined">Decline analytics</button>
        <button type="button" data-choice="accepted">Allow analytics</button>
        <button type="button" data-close>Close</button>
      </div>
      <a href="/privacy.html">Learn more about privacy</a>
    `;
    notice.querySelector("[data-close]").addEventListener("click", () => notice.remove());
    notice.querySelectorAll("[data-choice]").forEach(button => {
      button.addEventListener("click", () => {
        try {
          localStorage.setItem(preferenceKey, button.dataset.choice);
          if (localStorage.getItem(preferenceKey) !== button.dataset.choice) throw Error();
        } catch (_) {
          notice.querySelector("p").textContent =
            "Your browser could not save your preference. You can block the analytics script in your browser.";
          return;
        }
        location.reload();
      });
    });
    document.body.appendChild(notice);
  }

  function initialize() {
    clearGoogleCookies();
    startAnalytics();
    document.querySelectorAll("[data-analytics-settings]").forEach(link => {
      link.addEventListener("click", event => {
        event.preventDefault();
        showSettings();
      });
    });
  }

  async function startAnalytics() {
    if (!production) return;
    const preference = readPreference();
    if (preference === "declined") return;
    if (preference === "accepted") { loadAnalytics(); return; }
    const required = await consentRequired();
    const current = readPreference();
    if (current === "declined") return;
    if (current === "accepted" || !required) loadAnalytics();
    else showSettings();
  }

  window.addEventListener("storage", event => {
    if (event.key === preferenceKey || event.key === consentKey || event.key === null) {
      location.reload();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
