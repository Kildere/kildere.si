/* Página 360° e VR: abas, mapa de bolhas por cidade (Leaflet + OpenStreetMap) e filtros do acervo.
   Dados das cidades: bloco <script id="sv-dados"> (gerado por build.py a partir de dados_maps.json). */
{
  document.documentElement.classList.add("js");
  const dados = JSON.parse(document.getElementById("sv-dados").textContent);
  const EN = document.documentElement.lang.toLowerCase().indexOf("en") === 0;
  const T = (pt, en) => EN ? en : pt;
  const fn = v => v.toLocaleString(EN ? "en-US" : "pt-BR");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  let mapa = null;

  // ---- abas (sem JS, todas as seções aparecem em sequência)
  const lista = document.querySelector(".tabs");
  const abas = [...document.querySelectorAll('[role=tab]')];
  const painel = a => document.getElementById(a.getAttribute("aria-controls"));
  function abrir(a, foco) {
    abas.forEach(x => {
      const on = x === a;
      x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; painel(x).hidden = !on;
    });
    if (foco) a.focus();
    if (a.id === "t-fotos" && mapa) setTimeout(() => mapa.invalidateSize(), 0);
  }
  lista.hidden = false;
  abas.forEach((a, i) => {
    a.addEventListener("click", () => abrir(a));
    a.addEventListener("keydown", e => {
      const d = {ArrowRight: 1, ArrowLeft: -1}[e.key];
      if (d) { e.preventDefault(); abrir(abas[(i + d + abas.length) % abas.length], true); }
      if (e.key === "Home") { e.preventDefault(); abrir(abas[0], true); }
      if (e.key === "End") { e.preventDefault(); abrir(abas[abas.length - 1], true); }
    });
  });
  abrir(abas[0]);

  // ---- filtros do acervo
  const linhas = [...document.querySelectorAll("#acervo tbody tr")];
  const chips = [...document.querySelectorAll(".chip")];
  const busca = document.getElementById("sv-q"), pill = document.getElementById("sv-cid"), cont = document.getElementById("sv-cont");
  const est = {cat: "", cidade: "", q: ""};
  function filtrar() {
    let n = 0;
    linhas.forEach(r => {
      const ok = (!est.cat || r.dataset.cat === est.cat) && (!est.cidade || r.dataset.cid === est.cidade) && (!est.q || r.dataset.q.includes(est.q));
      r.hidden = !ok; if (ok) n++;
    });
    cont.textContent = n + (n === 1 ? T(" lugar", " place") : T(" lugares", " places"));
    pill.hidden = !est.cidade; pill.textContent = est.cidade ? T("Cidade: ", "City: ") + est.cidade + "  ×" : "";
    marcas.forEach((m, nome) => m.setStyle({fillColor: est.cidade === nome ? accent : cor, weight: est.cidade === nome ? 3 : 2}));
  }
  chips.forEach(c => c.addEventListener("click", () => {
    est.cat = c.dataset.cat; chips.forEach(x => x.setAttribute("aria-pressed", String(x === c))); filtrar();
  }));
  busca.addEventListener("input", () => { est.q = busca.value.trim().toLowerCase(); filtrar(); });
  pill.addEventListener("click", () => { est.cidade = ""; filtrar(); });

  // ---- mapa
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const cor = css("--brand") || "#2340c8", accent = css("--accent") || "#ff6b4a";
  const marcas = new Map();
  mapa = L.map("sv-map", {scrollWheelZoom: false, worldCopyJump: false});
  // duas visões: mapa de ruas (OpenStreetMap) e satélite (imagens Esri, com nomes de lugares por cima)
  const base = {
    mapa: L.layerGroup([L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'})]),
    satelite: L.layerGroup([
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {maxZoom: 18, maxNativeZoom: 17,
        attribution: EN ? 'Imagery &copy; Esri, Maxar, Earthstar Geographics and the GIS community' : 'Imagens &copy; Esri, Maxar, Earthstar Geographics e a comunidade GIS'}),
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", {maxZoom: 18, maxNativeZoom: 13})
    ])
  };
  let modo = "";
  const trocar = novo => {
    if (novo === modo) return;
    if (modo) mapa.removeLayer(base[modo]);
    modo = novo; base[modo].addTo(mapa);
    mapa.getContainer().classList.toggle("sat", modo === "satelite");
    marcas.forEach(m => m.setStyle(modo === "satelite" ? {fillColor: accent, fillOpacity: .85} : {fillColor: cor, fillOpacity: .78}));
    botoes.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.modo === modo)));
  };
  const botoes = [];
  const Modo = L.Control.extend({
    options: {position: "topright"},
    onAdd() {
      const box = L.DomUtil.create("div", "mapa-modo leaflet-bar");
      box.setAttribute("role", "group"); box.setAttribute("aria-label", T("Tipo de mapa", "Map type"));
      [["mapa", T("Mapa", "Map")], ["satelite", T("Satélite", "Satellite")]].forEach(([k, t]) => {
        const b = L.DomUtil.create("button", "", box); b.type = "button"; b.textContent = t; b.dataset.modo = k;
        b.addEventListener("click", () => trocar(k)); botoes.push(b);
      });
      L.DomEvent.disableClickPropagation(box);
      return box;
    }
  });
  mapa.addControl(new Modo());
  const maxV = Math.max(...dados.cidades.map(c => c.views));
  dados.cidades.forEach(c => {
    const m = L.circleMarker([c.lat, c.lng], {radius: 7 + 24 * Math.sqrt(c.views / maxV), color: "#fff", weight: 2, fillColor: cor, fillOpacity: .78}).addTo(mapa);
    const qtd = c.vr ? (EN ? `${c.vr} 360° panoramas` : `${c.vr} panoramas 360°`) : (EN ? `${c.itens} photos` : `${c.itens} fotos`);
    m.bindTooltip(`${c.nome} · ${c.uf}`, {direction: "top"});
    m.bindPopup(`<b>${esc(c.nome)} · ${esc(c.uf)}</b><br>${qtd}<br>${fn(c.views)} ${T("visualizações", "views")}<br>${c.lugares} ${c.lugares === 1 ? T("lugar fotografado", "place photographed") : T("lugares fotografados", "places photographed")}` +
      (c.vr ? `<br><button type="button" data-c="${esc(c.nome)}">${T("Ver os panoramas no acervo", "See the panoramas in the archive")}</button>` : ""));
    m.on("popupopen", e => {
      const b = e.popup.getElement().querySelector("button");
      if (b) b.onclick = () => { est.cidade = b.dataset.c; filtrar(); mapa.closePopup(); document.getElementById("acervo-t").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"}); };
    });
    marcas.set(c.nome, m);
  });
  mapa.fitBounds(L.featureGroup([...marcas.values()]).getBounds(), {padding: [30, 30]});
  trocar("satelite"); // visão padrão ao abrir: satélite (Earth)
  filtrar();
}

/* Contador de visualizações: conta de zero até o número exato quando entra na tela.
   Sem JS, ou com "reduzir movimento", o número exato já está no HTML. */
{
  const odo = document.querySelector(".odo");
  if (odo && !matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    const alvo = +odo.dataset.total, ds = [...odo.querySelectorAll(".d")], n = ds.length;
    const pinta = v => {
      const t = String(Math.round(v)).padStart(n, "0"); let ini = true;
      ds.forEach((d, i) => { const z = ini && t[i] === "0" && i < n - 1; if (t[i] !== "0") ini = false; d.textContent = t[i]; d.classList.toggle("z", z); });
    };
    pinta(0);
    new IntersectionObserver((es, ob) => {
      if (!es.some(e => e.isIntersecting)) return;
      ob.disconnect(); const t0 = performance.now(), dur = 2200;
      const passo = t => { const p = Math.min(1, (t - t0) / dur); pinta(alvo * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(passo); else pinta(alvo); };
      requestAnimationFrame(passo);
    }, { threshold: .4 }).observe(odo);
  }
}
