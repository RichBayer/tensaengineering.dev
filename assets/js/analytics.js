(() => {
  "use strict";

  const measurementId = "G-LP1GHWY4C5";
  const consentKey = "tensa.analytics.consent.v1";
  const consentDuration = 180 * 24 * 60 * 60 * 1000;

  let analyticsLoaded = false;

  function readConsent() {
    try {
      const saved = JSON.parse(localStorage.getItem(consentKey));
      if (saved && saved.expires > Date.now()) {
        if (["accepted", "declined"].includes(saved.choice)) {
          return saved.choice;
        }
      }
    } catch (_) {}
    return null;
  }

  function saveConsent(choice) {
    try {
      localStorage.setItem(consentKey, JSON.stringify({
        choice,
        expires: Date.now() + consentDuration
      }));
    } catch (_) {}
  }

  function enableAnalytics() {
    if (location.protocol !== "https:" ||
        location.hostname !== "tensaengineering.dev") {
      return;
    }

    if (analyticsLoaded) {
      window["ga-disable-" + measurementId] = false;
      window.gtag("consent", "update", {
        analytics_storage: "granted"
      });
      return;
    }
    analyticsLoaded = true;

    window["ga-disable-" + measurementId] = false;
    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
      window.dataLayer.push(arguments);
    };

    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });

    window.gtag("js", new Date());

    window.gtag("config", measurementId, {
      cookie_expires: 15552000,
      cookie_update: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname
    });

    const script = document.createElement("script");
    script.async = true;
    script.src =
      "https://www.googletagmanager.com/gtag/js?id=" +
      measurementId;
    document.head.appendChild(script);
  }

  function disableAnalytics() {
    window["ga-disable-" + measurementId] = true;

    document.cookie.split(";").forEach(cookie => {
      const name = cookie.split("=")[0].trim();
      if (name === "_ga" || name.startsWith("_ga_")) {
        const expired = name + "=; Max-Age=0; path=/";
        document.cookie = expired;
        document.cookie = expired + "; domain=" + location.hostname;
      }
    });
  }

  function showConsentNotice() {
    if (document.getElementById("analytics-consent")) return;

    const notice = document.createElement("section");
    notice.id = "analytics-consent";
    notice.className = "analytics-consent";
    notice.setAttribute("aria-label", "Analytics preferences");

    notice.innerHTML = `
      <h2>Help me improve TENSA Engineering</h2>
      <p>I use optional Google Analytics to understand which
      articles and topics visitors find useful, so I can create
      better content for you.</p>
      <p>Analytics measures page visits, reading engagement and
      navigation. I do not collect your name, email address or
      other directly identifying information through analytics,
      and I do not use it for advertising.</p>
      <p>Your choice will not affect your access to any content.</p>
      <div class="analytics-consent-actions">
        <button type="button" data-choice="declined">
          Decline analytics
        </button>
        <button type="button" data-choice="accepted">
          Accept analytics
        </button>
      </div>
      <a href="/privacy.html">Learn more about privacy</a>
    `;

    notice.querySelectorAll("[data-choice]").forEach(button => {
      button.addEventListener("click", () => {
        const choice = button.dataset.choice;
        saveConsent(choice);
        notice.remove();

        if (choice === "accepted") {
          enableAnalytics();
        } else {
          disableAnalytics();
          if (analyticsLoaded) location.reload();
        }
      });
    });

    document.body.appendChild(notice);
  }

  window.addEventListener("storage", event => {
    if (event.key !== consentKey && event.key !== null) return;

    if (readConsent() !== "accepted") {
      disableAnalytics();
      if (analyticsLoaded) location.reload();
    } else {
      const notice = document.getElementById("analytics-consent");
      if (notice) notice.remove();
      enableAnalytics();
    }
  });

  function initialize() {
    const choice = readConsent();

    if (choice === "accepted") {
      enableAnalytics();
    } else {
      disableAnalytics();
      if (!choice) showConsentNotice();
    }

    document.querySelectorAll("[data-analytics-settings]")
      .forEach(button => {
        button.addEventListener("click", event => {
          event.preventDefault();
          showConsentNotice();
        });
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
