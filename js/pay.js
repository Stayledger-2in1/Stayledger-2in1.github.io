/* Payment-page behaviour only. Loaded by pay.html, not by the homepage.
 * Reads payee name and FPS ID from the page markup; does not hard-code them.
 */
(function () {
  "use strict";

  function t(key) {
    var lang = document.documentElement.dataset.lang || "zh-Hant";
    var I18N = window.STAYLEDGER_I18N || {};
    var table = I18N[lang] || I18N["zh-Hant"] || {};
    if (table[key] != null) return table[key];
    var fallback = I18N["zh-Hant"] || {};
    return fallback[key] != null ? fallback[key] : key;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      try {
        var ok = document.execCommand("copy");
        document.body.removeChild(area);
        if (ok) resolve();
        else reject(new Error("copy failed"));
      } catch (e) {
        document.body.removeChild(area);
        reject(e);
      }
    });
  }

  var PRODUCTS = { kit: true, s1: true, bundle: true };

  function currentProduct() {
    try {
      var id = new URLSearchParams(window.location.search).get("product");
      if (id && PRODUCTS[id]) return id;
    } catch (e) {}
    return "kit";
  }

  function syncProduct() {
    var id = currentProduct();
    document.documentElement.dataset.product = id;
    document.querySelectorAll('input[name="product"]').forEach(function (input) {
      input.checked = input.value === id;
    });
    var title = t("pay.meta.title." + id);
    if (title && title.indexOf("pay.meta.title.") !== 0) document.title = title;
    var desc = document.querySelector('meta[name="description"]');
    var description = t("pay.meta.description." + id);
    if (desc && description && description.indexOf("pay.meta.description.") !== 0) {
      desc.setAttribute("content", description);
    }
  }

  function bindProductChoice() {
    document.querySelectorAll('input[name="product"]').forEach(function (input) {
      input.addEventListener("change", function () {
        if (!input.checked || !PRODUCTS[input.value]) return;
        try {
          var url = new URL(window.location.href);
          if (input.value === "kit") url.searchParams.delete("product");
          else url.searchParams.set("product", input.value);
          window.history.replaceState({}, "", url);
        } catch (e) {}
        syncProduct();
      });
    });
  }

  function bindCopyButtons() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      var timer = null;
      btn.addEventListener("click", function () {
        var sel = btn.getAttribute("data-copy");
        var el = sel ? document.querySelector(sel) : null;
        var text = el ? (el.textContent || "").trim() : "";
        if (!text) return;
        copyText(text).then(function () {
          btn.textContent = t("pay.copied");
          btn.classList.add("is-copied");
          if (timer) clearTimeout(timer);
          timer = setTimeout(function () {
            btn.textContent = t("pay.copy");
            btn.classList.remove("is-copied");
          }, 1800);
        }).catch(function () {});
      });
    });
  }

  function start() {
    syncProduct();
    bindCopyButtons();
    bindProductChoice();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  document.addEventListener("stayledger:lang", syncProduct);
})();
