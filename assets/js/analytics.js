// Configuration des statistiques sans cookies (RGPD / CNIL).
// Choisissez provider: "umami" (recommandé) ou "cloudflare", puis renseignez votre identifiant.
window.SITE_ANALYTICS_CONFIG = window.SITE_ANALYTICS_CONFIG || {
  provider: "umami", // "umami" | "cloudflare" | "none"
  umami: {
    websiteId: "11158ec6-7e48-4090-9d6f-b28b570a0a4f",
    scriptUrl: "https://cloud.umami.is/script.js",
    domains: "nadia-bodnar.fr,www.nadia-bodnar.fr",
  },
  cloudflare: {
    token: "",
  },
};

(function () {
  if (window.__NADIA_ANALYTICS_LOADED__) {
    return;
  }

  const config = window.SITE_ANALYTICS_CONFIG || {};
  const provider = String(config.provider || "none").trim().toLowerCase();
  const hostname = window.location.hostname.toLowerCase();
  const isLocalHost =
    window.location.protocol === "file:" ||
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "::1";

  if (isLocalHost || provider === "none") {
    return;
  }

  if (provider === "umami") {
    const websiteId = String(config.umami?.websiteId || "").trim();
    const scriptUrl = String(config.umami?.scriptUrl || "https://cloud.umami.is/script.js").trim();
    const domains = String(config.umami?.domains || "").trim();

    if (!websiteId || !scriptUrl) {
      return;
    }

    window.__NADIA_ANALYTICS_LOADED__ = true;

    const script = document.createElement("script");
    script.defer = true;
    script.src = scriptUrl;
    script.setAttribute("data-website-id", websiteId);
    if (domains) {
      script.setAttribute("data-domains", domains);
    }
    document.head.appendChild(script);

    // Suivi léger des clics sortants clés (Instagram, Artsper, Artmajeur, contact e-mail)
    document.addEventListener("click", (event) => {
      if (typeof window.umami?.track !== "function") {
        return;
      }
      const contactTrigger = event.target.closest("[data-contact-trigger]");
      if (contactTrigger) {
        window.umami.track("contact-email-reveal");
        return;
      }
      const link = event.target.closest("a[href]");
      if (!link) {
        return;
      }
      const href = link.getAttribute("href") || "";
      if (href.startsWith("mailto:")) window.umami.track("contact-email-reveal");
      if (href.includes("instagram.com")) {
        window.umami.track("outbound-instagram");
      } else if (href.includes("artsper.com")) {
        window.umami.track("outbound-artsper");
      } else if (href.includes("artmajeur.com")) {
        window.umami.track("outbound-artmajeur");
      }
    });
    return;
  }

  if (provider === "cloudflare") {
    const token = String(config.cloudflare?.token || "").trim();
    if (!token) {
      return;
    }

    window.__NADIA_ANALYTICS_LOADED__ = true;

    const script = document.createElement("script");
    script.defer = true;
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.setAttribute("data-cf-beacon", JSON.stringify({ token }));
    document.head.appendChild(script);
  }
})();
