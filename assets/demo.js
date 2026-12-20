/* Demonstração da triagem de recursos — dados fictícios.
   Mesma lógica do script real: padroniza a escrita e separa o encontrado do que precisa de revisão. */
{
  const CENSO = [
    "ESCOLA ESTADUAL IPE AMARELO", "ESCOLA ESTADUAL SOL NASCENTE", "ESCOLA ESTADUAL RIO DO PEIXE",
    "ESCOLA CIDADA INTEGRAL TECNICA SERRA BRANCA", "ESCOLA ESTADUAL JOSE DE ALENCAR",
    "ESCOLA ESTADUAL MARIA DAS DORES", "ESCOLA CIDADA INTEGRAL VALE DO SABUGI"
  ];
  const ABREV = [
    [/\bE\.?\s?E\.?\s?E\.?\s?F\.?\s?M\b/g, "ESCOLA ESTADUAL"],
    [/\bE\.?\s?E\b\.?/g, "ESCOLA ESTADUAL"],
    [/\bESC\.?\s+EST\.?\b/g, "ESCOLA ESTADUAL"],
    [/\bECIT\b/g, "ESCOLA CIDADA INTEGRAL TECNICA"],
    [/\bECI\b/g, "ESCOLA CIDADA INTEGRAL"],
    [/\bPROF(A|ª)?\.?\s/g, ""],
    [/\bSTA\.?\s/g, "SANTA "],
    [/\bSTO\.?\s/g, "SANTO "]
  ];
  const norm = s => {
    let t = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
    ABREV.forEach(([re, rep]) => { t = t.replace(re, rep + " "); });
    return t.replace(/[^A-Z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  };
  const EN = document.documentElement.lang.toLowerCase().indexOf("en") === 0;
  const idx = new Map(CENSO.map(n => [norm(n), n]));
  const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function rodar() {
    const ent = document.getElementById("demo-entrada");
    const out = document.getElementById("demo-saida");
    const res = document.getElementById("demo-resumo");
    if (!ent || !out) return;
    const linhas = ent.value.split("\n").map(l => l.trim()).filter(Boolean).slice(0, 40);
    let ok = 0;
    out.innerHTML = linhas.map(l => {
      const k = norm(l), achou = idx.get(k);
      if (achou) ok++;
      return `<tr><td>${esc(l)}<br><code>${esc(k)}</code></td><td>${achou ? esc(achou) : "—"}</td>
        <td><span class="pill ${achou ? "ok" : "rev"}">${achou ? (EN ? "Found" : "Encontrado") : (EN ? "Review" : "Revisar")}</span></td></tr>`;
    }).join("");
    if (res) res.textContent = linhas.length
      ? (EN ? `${ok} of ${linhas.length} found. ${linhas.length - ok} set aside for the analyst to check.` : `${ok} de ${linhas.length} encontrados. ${linhas.length - ok} ${linhas.length - ok === 1 ? "separado" : "separados"} para o analista conferir.`)
      : (EN ? "Type one name per line." : "Escreva um nome por linha.");
  }
  document.addEventListener("DOMContentLoaded", () => {
    const b = document.getElementById("demo-rodar");
    if (b) { b.addEventListener("click", rodar); rodar(); }
  });
}
