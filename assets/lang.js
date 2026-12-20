/* kildere.si — idioma (PT/EN). Guarda a escolha e, na primeira visita em português com navegador em inglês,
   sugere a versão em inglês sem redirecionar. Sem JS, o seletor PT|EN continua funcionando como link. */
(function () {
  var KEY = "kildere-lang";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var cur = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0 ? "en" : "pt";
  document.addEventListener("DOMContentLoaded", function () {
    var sw = document.querySelector(".lang-sw");
    if (!sw) return;
    sw.addEventListener("click", function () { set(cur === "en" ? "pt" : "en"); });
    if (cur === "pt" && !get() && /^en/i.test(navigator.language || "")) {
      var b = document.createElement("div");
      b.className = "lang-bar"; b.setAttribute("role", "region"); b.setAttribute("aria-label", "Language");
      b.innerHTML = '<span lang="en">This site is also available in English.</span> ' +
        '<a href="' + sw.getAttribute("href") + '" lang="en">View in English</a>' +
        '<button type="button" aria-label="Fechar / Dismiss">×</button>';
      document.body.insertBefore(b, document.body.firstChild);
      b.querySelector("a").addEventListener("click", function () { set("en"); });
      b.querySelector("button").addEventListener("click", function () { set("pt"); b.remove(); });
    }
  });
})();
