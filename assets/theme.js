/* kildere.si — tema claro/escuro. Carregado no <head> para aplicar o tema antes da pintura. */
(function () {
  var root = document.documentElement;
  var KEY = "kildere-tema";
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function salvo() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function sistema() { return mq && mq.matches ? "dark" : "light"; }

  function aplicar(tema) {
    root.setAttribute("data-theme", tema);
    var b = document.querySelector(".theme");
    if (b) {
      var escuro = tema === "dark";
      b.setAttribute("aria-pressed", String(escuro));
      b.setAttribute("aria-label", escuro ? "Mudar para tema claro" : "Mudar para tema escuro");
      b.title = b.getAttribute("aria-label");
    }
  }

  aplicar(salvo() || sistema());

  if (mq && mq.addEventListener) {
    mq.addEventListener("change", function () { if (!salvo()) aplicar(sistema()); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector(".theme");
    if (!b) return;
    aplicar(root.getAttribute("data-theme"));
    b.addEventListener("click", function () {
      var novo = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      guardar(novo);
      aplicar(novo);
    });
  });
})();
