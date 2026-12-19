document.addEventListener('DOMContentLoaded',()=>{
 const search=document.getElementById('game-search'), filter=document.getElementById('category-filter'), grid=document.getElementById('all-games-grid'), empty=document.getElementById('empty-state');
 function applyFilters(){
  if(!grid)return;
  const q=(search?.value||'').toLowerCase().trim(), cat=filter?.value||'all'; let shown=0;
  grid.querySelectorAll('.game-card').forEach(card=>{
   const ok=(card.dataset.name||'').includes(q)&&(cat==='all'||card.dataset.category===cat);
   card.hidden=!ok;if(ok)shown++;
  });if(empty)empty.hidden=shown!==0;
 }
 search?.addEventListener('input',applyFilters);filter?.addEventListener('change',applyFilters);
 const params=new URLSearchParams(location.search), category=params.get('category');
 if(category&&filter){filter.value=category;applyFilters();}
 const detail=document.getElementById('game-detail');
 if(detail){
  const id=Number(params.get('id')),g=window.DGX_GAMES?.[id];
  if(!g){detail.innerHTML='<div class="content-panel"><h2>Game not found</h2><p>This game listing may have moved. Browse the full game directory instead.</p><a class="btn primary" href="games.html">Browse all games →</a></div>';return;}
  document.title=g.name+' | DGX GAMES';
  detail.innerHTML=`<div class="detail-layout"><div class="detail-art">${g.category.charAt(0)}</div><div class="detail-copy"><span class="eyebrow">GAME OVERVIEW</span><h1>${escapeHtml(g.name)}</h1><div class="detail-meta"><span class="pill">${escapeHtml(g.category)}</span><span class="pill">Game discovery listing</span></div><p>${escapeHtml(g.description)}</p><p>Use the button below to search for this game on Google Play. Check the developer name, compatibility, age rating and current availability before installing.</p><a class="btn primary" href="${g.url}" target="_blank" rel="noopener noreferrer">Find on Google Play ↗</a><p class="muted">This link may show search results rather than a single verified app listing.</p></div></div>`;
 }
});
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
