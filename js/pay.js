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

  document.addEventListener("DOMContentLoaded", bindCopyButtons);
})();
