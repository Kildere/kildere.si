/* Filtro por tema da página Artigos. Sem JS, todos os artigos continuam visíveis. */
(function(){
  var grid=document.getElementById("af-grid"); if(!grid) return;
  var cards=[].slice.call(grid.querySelectorAll(".af-card"));
  var chips=[].slice.call(document.querySelectorAll(".af-chip"));
  var count=document.getElementById("af-count");
  function aplicar(f){
    var n=0;
    cards.forEach(function(c){var ok=f==="all"||c.getAttribute("data-tema")===f; c.hidden=!ok; if(ok) n++;});
    chips.forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-f")===f?"true":"false");});
    if(count) count.textContent=n+(n===1?" artigo":" artigos");
    try{history.replaceState(null,"",f==="all"?location.pathname:"#"+f);}catch(e){}
  }
  chips.forEach(function(b){b.addEventListener("click",function(){aplicar(b.getAttribute("data-f"));});});
  var h=(location.hash||"").slice(1);
  if(/^(sp|mp|so|co)$/.test(h)) aplicar(h);
})();
