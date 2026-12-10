/* Stayledger site behaviour: language switching, kit tabs, lightbox.
 * Works from a local file (index.html). No network calls.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "stayledger-lang";
  var I18N = window.STAYLEDGER_I18N || {};
  var LANGS = window.STAYLEDGER_LANGS || [];
  var DEFAULT_LANG = window.STAYLEDGER_DEFAULT_LANG || "zh-Hant";

  var currentLang = DEFAULT_LANG;
  var lightboxIndex = 0;
  var lightboxItems = [];

  function validLang(id) {
    return I18N[id] ? id : null;
  }

  function readPreferredLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = validLang(params.get("lang"));
      if (fromQuery) return fromQuery;
    } catch (e) {}
    try {
      var stored = validLang(window.localStorage.getItem(STORAGE_KEY));
      if (stored) return stored;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function persistLang(id) {
    try { window.localStorage.setItem(STORAGE_KEY, id); } catch (e) {}
    try {
      var url = new URL(window.location.href);
      if (id === DEFAULT_LANG) url.searchParams.delete("lang");
      else url.searchParams.set("lang", id);
      window.history.replaceState({}, "", url);
    } catch (e) {}
  }

  function t(key) {
    var table = I18N[currentLang] || I18N[DEFAULT_LANG] || {};
    if (table[key] != null) return table[key];
    var fallback = I18N[DEFAULT_LANG] || {};
    return fallback[key] != null ? fallback[key] : key;
  }

  function applyLang(id, options) {
    var lang = validLang(id) || DEFAULT_LANG;
    currentLang = lang;
    var meta = LANGS.find(function (item) { return item.id === lang; }) || { htmlLang: lang };

    document.documentElement.lang = meta.htmlLang || lang;
    document.documentElement.dataset.lang = lang;
    document.title = t("meta.title");

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
    });

    document.querySelectorAll(".lang-switcher [data-lang]").forEach(function (btn) {
      var on = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    refreshLightboxCaption();
    syncLangLinks();
    if (!options || options.persist !== false) persistLang(lang);
    try {
      document.dispatchEvent(new CustomEvent("stayledger:lang", { detail: { lang: lang } }));
    } catch (e) {}
  }

  function withLang(href) {
    try {
      var url = new URL(href, window.location.href);
      if (currentLang === DEFAULT_LANG) url.searchParams.delete("lang");
      else url.searchParams.set("lang", currentLang);
      var parts = url.pathname.split("/");
      var file = parts[parts.length - 1] || "index.html";
      return file + url.search + url.hash;
    } catch (e) {
      return href;
    }
  }

  function syncLangLinks() {
    document.querySelectorAll("a[data-keep-lang]").forEach(function (a) {
      var base = a.getAttribute("data-keep-lang") || a.getAttribute("href");
      a.setAttribute("href", withLang(base));
    });
  }

  function bindLanguageSwitcher() {
    document.querySelectorAll(".lang-switcher [data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang"));
      });
    });
  }

  /* ---- Desktop kit tabs ---- */
  function bindKitTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".kit-tab"));
    var panes = Array.prototype.slice.call(document.querySelectorAll(".kit-pane"));
    if (!tabs.length) return;

    function select(id) {
      tabs.forEach(function (tab) {
        var on = tab.getAttribute("data-kit") === id;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.setAttribute("tabindex", on ? "0" : "-1");
      });
      panes.forEach(function (pane) {
        pane.classList.toggle("is-active", pane.getAttribute("data-kit") === id);
        pane.hidden = pane.getAttribute("data-kit") !== id;
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        select(tab.getAttribute("data-kit"));
      });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
        if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === "Home") next = tabs[0];
        if (event.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          event.preventDefault();
          next.focus();
          select(next.getAttribute("data-kit"));
        }
      });
    });

    var initial = tabs.find(function (tab) { return tab.getAttribute("aria-selected") === "true"; }) || tabs[0];
    select(initial.getAttribute("data-kit"));
  }

  /* ---- Lightbox ---- */
  function isVisible(el) {
    return !!(el && el.getClientRects && el.getClientRects().length);
  }

  function collectLightboxItems() {
    var seen = {};
    lightboxItems = [];
    document.querySelectorAll("[data-lightbox]").forEach(function (item) {
      if (!isVisible(item)) return;
      var src = item.getAttribute("data-lightbox");
      if (!src || seen[src]) return;
      seen[src] = true;
      lightboxItems.push(item);
    });
  }

  function refreshLightboxCaption() {
    var dialog = document.getElementById("lightbox");
    if (!dialog || !dialog.classList.contains("is-open")) return;
    var item = lightboxItems[lightboxIndex];
    var caption = dialog.querySelector(".lightbox-caption");
    var img = dialog.querySelector(".lightbox-image");
    if (item && caption) {
      var key = item.getAttribute("data-lightbox-caption");
      caption.textContent = key ? t(key) : "";
    }
    if (item && img) {
      var altKey = item.getAttribute("data-i18n-alt") || item.querySelector("[data-i18n-alt]");
      if (typeof altKey !== "string" && altKey) altKey = altKey.getAttribute("data-i18n-alt");
      img.alt = altKey ? t(altKey) : "";
    }
  }

  function openLightbox(index) {
    collectLightboxItems();
    if (!lightboxItems.length) return;
    lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    var item = lightboxItems[lightboxIndex];
    var dialog = document.getElementById("lightbox");
    var img = dialog.querySelector(".lightbox-image");
    img.src = item.getAttribute("data-lightbox") || (item.querySelector("img") && item.querySelector("img").src);
    dialog.classList.add("is-open");
    dialog.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-on");
    refreshLightboxCaption();
    var closeBtn = dialog.querySelector("[data-lightbox-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var dialog = document.getElementById("lightbox");
    if (!dialog) return;
    dialog.classList.remove("is-open");
    dialog.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-on");
  }

  function stepLightbox(delta) {
    openLightbox(lightboxIndex + delta);
  }

  function bindLightbox() {
    collectLightboxItems();
    lightboxItems.forEach(function (item, index) {
      item.addEventListener("click", function (event) {
        event.preventDefault();
        openLightbox(index);
      });
    });

    var dialog = document.getElementById("lightbox");
    if (!dialog) return;
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) closeLightbox();
    });
    dialog.querySelectorAll("[data-lightbox-close]").forEach(function (btn) {
      btn.addEventListener("click", closeLightbox);
    });
    var prev = dialog.querySelector("[data-lightbox-prev]");
    var next = dialog.querySelector("[data-lightbox-next]");
    if (prev) prev.addEventListener("click", function () { stepLightbox(-1); });
    if (next) next.addEventListener("click", function () { stepLightbox(1); });

    document.addEventListener("keydown", function (event) {
      if (!dialog.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindLanguageSwitcher();
    applyLang(readPreferredLang(), { persist: true });
    bindKitTabs();
    bindLightbox();
  });
})();
