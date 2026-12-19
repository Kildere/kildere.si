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
    var bs = document.querySelectorAll(".themes button[data-t]");
    for (var i = 0; i < bs.length; i++) {
      bs[i].setAttribute("aria-pressed", String(bs[i].getAttribute("data-t") === tema));
    }
  }

  aplicar(salvo() || sistema());

  if (mq && mq.addEventListener) {
    mq.addEventListener("change", function () { if (!salvo()) aplicar(sistema()); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    aplicar(root.getAttribute("data-theme"));
    var bs = document.querySelectorAll(".themes button[data-t]");
    for (var i = 0; i < bs.length; i++) {
      bs[i].addEventListener("click", function () {
        var t = this.getAttribute("data-t");
        guardar(t);
        aplicar(t);
      });
    }
  });
})();
