(function () {
  const endpoint = "https://odoo.georme.com/analytics/event";
  const sessionKey = "georme_analytics_session_id";
  const visitorKey = "georme_analytics_visitor_id";

  function uuid() {
    if (window.crypto && window.crypto.randomUUID) {
      return window.crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function storageGetOrSet(storage, key) {
    try {
      let value = storage.getItem(key);
      if (!value) {
        value = uuid();
        storage.setItem(key, value);
      }
      return value;
    } catch (error) {
      return uuid();
    }
  }

  function clean(value, limit) {
    return String(value || "").trim().slice(0, limit || 256);
  }

  function attribution() {
    const params = new URLSearchParams(window.location.search);
    return {
      utm_source: clean(params.get("utm_source"), 128),
      utm_medium: clean(params.get("utm_medium"), 128),
      utm_campaign: clean(params.get("utm_campaign"), 128),
      utm_content: clean(params.get("utm_content"), 128),
      utm_term: clean(params.get("utm_term"), 128)
    };
  }

  let sessionId = "";
  let visitorId = "";
  const baseAttribution = attribution();

  function analyticsAllowed() {
    return !window.GeoRMeConsent || window.GeoRMeConsent.get() === "accepted";
  }

  function send(eventType, metadata) {
    if (!analyticsAllowed()) return;

    if (!sessionId) {
      sessionId = storageGetOrSet(window.sessionStorage, sessionKey);
    }
    if (!visitorId) {
      visitorId = storageGetOrSet(window.localStorage, visitorKey);
    }

    const payload = {
      event_type: eventType,
      session_id: sessionId,
      visitor_id: visitorId,
      url: window.location.href,
      path: window.location.pathname,
      page_title: document.title,
      referrer: document.referrer,
      language: document.documentElement.lang || "",
      metadata: metadata || {},
      ...baseAttribution
    };
    const body = JSON.stringify(payload);

    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon(endpoint, blob)) return;
    }

    fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body,
      keepalive: true,
      mode: "cors",
      credentials: "omit"
    }).catch(() => {});
  }

  function trackLinkClick(link) {
    const href = link.getAttribute("href") || "";
    if (href.includes("linkedin.com")) {
      send("linkedin_click", { destination: href, text: clean(link.textContent, 120) });
    } else if (href.includes("wa.me") || href.includes("whatsapp")) {
      send("whatsapp_click", { destination: href, text: clean(link.textContent, 120) });
    } else if (href.startsWith("mailto:")) {
      send("email_click", { destination: href.replace(/\\?.*$/, ""), text: clean(link.textContent, 120) });
    } else if (href.startsWith("tel:")) {
      send("phone_click", { destination: href, text: clean(link.textContent, 120) });
    }
  }

  window.GeoRMeAnalytics = {
    track: send
  };

  document.addEventListener("DOMContentLoaded", () => {
    send("page_view");
    document.querySelectorAll("a[href]").forEach((link) => {
      link.addEventListener("click", () => trackLinkClick(link));
    });
  });

  window.addEventListener("georme:consent-changed", (event) => {
    if (event.detail === "accepted") {
      send("page_view", { consent_changed: true });
    }
  });
})();
