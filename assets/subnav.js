/* Menu de seções da página Competências: destaca a seção visível. Sem JS, os links de âncora continuam funcionando. */
(function () {
  var links = [].slice.call(document.querySelectorAll(".subnav a"));
  // o cabeçalho quebra em duas linhas no celular: o menu de seções acompanha a altura real
  var topo = document.querySelector("header.top");
  function altura() { if (topo) document.documentElement.style.setProperty("--top-h", topo.offsetHeight + "px"); }
  altura(); window.addEventListener("resize", altura); window.addEventListener("load", altura);
  if (!links.length || !("IntersectionObserver" in window)) return;
  var alvos = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
  function marca(id) {
    links.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      if (on && a.scrollIntoView && a.parentNode.scrollWidth > a.parentNode.clientWidth) a.parentNode.scrollLeft = a.offsetLeft - 16;
    });
  }
  var vis = {};
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { vis[e.target.id] = e.isIntersecting; });
    for (var i = 0; i < alvos.length; i++) if (alvos[i] && vis[alvos[i].id]) { marca(alvos[i].id); return; }
  }, { rootMargin: "-170px 0px -55% 0px" });
  alvos.forEach(function (t) { if (t) io.observe(t); });
})();
