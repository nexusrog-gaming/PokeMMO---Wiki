(function(){
const data=window.pokedexDaten || pokedexDaten;
const spritePath=id=>`sprites/${String(id).padStart(3,'0')}.gif`;
const shinyPath=id=>`sprites/${String(id).padStart(3,'0')}-shiny.gif`;
const typePath=(pokemon,index)=>pokemon.typeIcons&&pokemon.typeIcons[index] ? pokemon.typeIcons[index] : `types/${String(pokemon.types[index]||'').toLowerCase().replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue').replaceAll('ß','ss')}.png`;
const safe=(value)=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const entries=()=>Object.entries(data).sort((a,b)=>Number(a[0])-Number(b[0]));
function imageFallback(img,paths){
 let i=0; img.onerror=()=>{i++;if(i<paths.length)img.src=paths[i];else{img.onerror=null;img.style.visibility='hidden';}};
 img.src=paths[0];
}
function render(root,options={}){
 const onOpenPokemon=options.onOpenPokemon||(()=>{});
 const title=options&&options.title?options.title:'Pokédex';
 const typeNames=['Normal','Feuer','Wasser','Elektro','Pflanze','Eis','Kampf','Gift','Boden','Flug','Psycho','Käfer','Gestein','Geist','Drache','Unlicht','Stahl','Fee'];
 const typeFiles={'Normal':'normal.png','Feuer':'feuer.png','Wasser':'wasser.png','Elektro':'elektro.png','Pflanze':'pflanze.png','Eis':'eis.png','Kampf':'kampf.png','Gift':'gift.png','Boden':'boden.png','Flug':'flug.png','Psycho':'psycho.png','Käfer':'kaefer.png','Gestein':'gestein.png','Geist':'geist.png','Drache':'drache.png','Unlicht':'unlicht.png','Stahl':'stahl.png','Fee':'fee.png'};
 const selectedTypes=new Set();
 root.innerHTML=`<style>
.pokedex-type-accordion{margin:0 0 18px}
.pokedex-type-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:9px}
.pokedex-type-option{display:flex;align-items:center;justify-content:flex-start;gap:8px;min-height:48px;padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--panel2);color:var(--text);cursor:pointer;font:inherit;font-size:13px;font-weight:750;transition:border-color .15s,background .15s,transform .15s}
.pokedex-type-option img{width:42px;height:24px;object-fit:contain;flex-shrink:0}
.pokedex-type-option:hover{border-color:var(--accent);transform:translateY(-1px)}
.pokedex-type-option.selected,.pokedex-type-option[aria-pressed="true"]{border-color:var(--accent);background:var(--panel2);box-shadow:inset 0 0 0 1px var(--accent)}
@media(max-width:520px){.pokedex-type-options{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style><div class="eyebrow">Pokémon-Datenbank</div><h1 class="page-title">${title}</h1><p class="page-intro">Wähle ein Pokémon aus, um Normal- und Shiny-Sprite, Typen und Entwicklungsreihe anzusehen.</p>
 <div class="section-head"><h2>Alle Pokémon <span id="pokemon-count" style="color:var(--muted);font-size:14px"></span></h2><input class="searchbox" id="pokemon-search" type="search" placeholder="Name oder Nummer suchen…" aria-label="Pokémon suchen"></div>
 <details class="region-accordion pokedex-type-accordion" id="pokedex-type-filter"><summary><span>Typen filtern</span><span class="accordion-plus" aria-hidden="true">+</span></summary><div class="region-accordion-content"><p>Wähle einen oder mehrere Typen aus. Es werden Pokémon angezeigt, die mindestens einen ausgewählten Typ besitzen.</p><div class="pokedex-type-options">${typeNames.map(t=>`<button type="button" class="pokedex-type-option" data-type="${safe(t)}" aria-pressed="false" title="${safe(t)}"><img src="${'types/'+typeFiles[t]}" alt=""><span>${safe(t)}</span></button>`).join('')}</div><button type="button" id="pokedex-clear-types" class="back-button" style="margin-top:12px">Typfilter zurücksetzen</button></div></details>
 <div class="pokemon-grid" id="pokemon-grid"></div><div class="footer">Pokédex-Daten aus dem mitgelieferten Modul · Sprite- und Typbilder werden lokal geladen</div>`;
 const grid=root.querySelector('#pokemon-grid'),search=root.querySelector('#pokemon-search'),count=root.querySelector('#pokemon-count');
 const filterButtons=[...root.querySelectorAll('.pokedex-type-option')];
 filterButtons.forEach(button=>{
   const img=button.querySelector('img');
   img.onerror=()=>{img.style.display='none';};
   button.addEventListener('click',()=>{
     const type=button.dataset.type;
     if(selectedTypes.has(type))selectedTypes.delete(type);else selectedTypes.add(type);
     button.setAttribute('aria-pressed',selectedTypes.has(type)?'true':'false');
     button.classList.toggle('selected',selectedTypes.has(type));
     paint(search.value);
   });
 });
 root.querySelector('#pokedex-clear-types').addEventListener('click',()=>{
   selectedTypes.clear();
   filterButtons.forEach(button=>{button.setAttribute('aria-pressed','false');button.classList.remove('selected');});
   paint(search.value);
 });
 function paint(query=''){
  const q=query.trim().toLocaleLowerCase('de');
  const all=entries();
  const filtered=all.filter(([id,p])=>{
    const matchesQuery=!q||id.includes(q)||p.name.toLocaleLowerCase('de').includes(q)||(p.types||[]).some(t=>t.toLocaleLowerCase('de').includes(q));
    const matchesTypes=selectedTypes.size===0||(p.types||[]).some(t=>selectedTypes.has(t));
    return matchesQuery&&matchesTypes;
  });
  count.textContent=`(${filtered.length} von ${all.length})`;
  if(!filtered.length){grid.innerHTML='<div class="empty-state" style="grid-column:1/-1">Keine passenden Pokémon gefunden. Passe deine Suche oder Typfilter an.</div>';return;}
  grid.innerHTML=filtered.map(([id,p])=>`<button class="pokemon-card" data-id="${id}" aria-label="${safe(p.name)} – Details öffnen"><span class="pokemon-num">#${id}</span><img src="${spritePath(id)}" alt="${safe(p.name)}" loading="lazy" onerror="this.style.visibility='hidden'"><div class="pokemon-name">${safe(p.name)}</div><div class="mini-types">${(p.types||[]).map((t,i)=>`<img src="${safe(typePath(p,i))}" alt="${safe(t)}" title="${safe(t)}" onerror="this.style.display='none'">`).join('')}</div></button>`).join('');
  grid.querySelectorAll('.pokemon-card').forEach(card=>card.addEventListener('click',()=>onOpenPokemon(card.dataset.id)));
 }
 search.addEventListener('input',()=>paint(search.value));paint();
}
const evStats=[['hp','KP'],['attack','Angriff'],['defense','Verteidigung'],['specialAttack','Spezial-Angriff'],['specialDefense','Spezial-Verteidigung'],['speed','Initiative']];
function renderEvYield(yieldData){
 if(!yieldData||typeof yieldData!=='object')return '<span class="ev-hint">EV-Ertrag noch nicht hinterlegt</span>';
 const items=evStats.filter(([key])=>Number(yieldData[key])>0).map(([key,label])=>`<span class="ev-chip ev-active">${label} +${Number(yieldData[key])}</span>`);
 return items.length?items.join(''):'<span class="ev-hint">Keine EV-Daten hinterlegt</span>';
}

function renderEvTraining(trainingData){
 if(!trainingData||typeof trainingData!=='object')return '<p class="ev-hint">Trainingsempfehlung noch nicht hinterlegt</p>';
 return `<div class="ev-training-list">${evStats.map(([key,label])=>{
   const val = Math.max(0, Number(trainingData[key]) || 0);
   const valClass = val > 0 ? 'class="ev-active"' : '';
   return `<span>${label}</span><span ${valClass}>${val} EV</span>`;
 }).join('')}</div>`;
}

const baseStatFields=[['hp','KP'],['attack','Angriff'],['defense','Verteidigung'],['special-attack','Spezial-Angriff'],['special-defense','Spezial-Verteidigung'],['speed','Initiative']];
function renderBaseStats(stats){
 const rows=baseStatFields.map(([key,label])=>({label,value:Number(stats[key])||0}));
 const total=rows.reduce((sum,row)=>sum+row.value,0);
 return `<div class="base-stats-list">${rows.map(row=>`<div class="base-stat-row"><span class="base-stat-label">${row.label}</span><strong>${row.value}</strong><span class="base-stat-track"><i style="width:${Math.min(100,row.value/255*100)}%"></i></span></div>`).join('')}<div class="base-stat-total"><span>Gesamt</span><strong>${total}</strong></div></div>`;
}
async function loadBaseStats(root,id,p){
 const host=root.querySelector('#pokemon-base-stats');
 if(!host)return;
 const local=p.baseStats||p.base_stats||p.stats;
 if(local&&typeof local==='object'){
   const normalized={hp:local.hp,attack:local.attack,defense:local.defense,'special-attack':local['special-attack']??local.specialAttack??local.spAttack,'special-defense':local['special-defense']??local.specialDefense??local.spDefense,speed:local.speed};
   if(baseStatFields.every(([key])=>Number.isFinite(Number(normalized[key])))){host.innerHTML=renderBaseStats(normalized);return;}
 }
 host.innerHTML='<p class="base-stats-loading">Basiswerte werden geladen …</p>';
 try{
   const response=await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(Number(id))}/`);
   if(!response.ok)throw new Error('Pokémon nicht verfügbar');
   const payload=await response.json();
   if(!root.isConnected||root.querySelector('#pokemon-base-stats')!==host)return;
   const stats=Object.fromEntries((payload.stats||[]).map(item=>[item.stat.name,item.base_stat]));
   if(!baseStatFields.every(([key])=>Number.isFinite(Number(stats[key]))))throw new Error('Basiswerte unvollständig');
   host.innerHTML=renderBaseStats(stats);
 }catch(error){
   if(root.isConnected&&root.querySelector('#pokemon-base-stats')===host)host.innerHTML='<p class="base-stats-loading">Basiswerte konnten nicht geladen werden. Bitte Internetverbindung prüfen.</p>';
 }
}


function renderPokemonFundorte(id){
 const rows=typeof window.getPokemonFundorteFromRegions==='function'?window.getPokemonFundorteFromRegions(id):[];
 if(!rows.length)return '<p class="pokemon-data-empty">Für dieses Pokémon sind in den regionalen Fundortdaten noch keine Einträge hinterlegt.</p>';
 const regionOrder=['Kanto','Johto','Hoenn','Sinnoh','Einall'];
 const orderedRows=[...rows].sort((a,b)=>regionOrder.indexOf(a.region)-regionOrder.indexOf(b.region));
 const availableRegions=regionOrder.filter(region=>rows.some(row=>row.region===region));
 return `<div class="pokemon-location-filter-wrap"><div class="pokemon-region-filters" role="group" aria-label="Fundorte nach Region filtern"><button type="button" class="pokemon-region-filter selected" data-region="all" aria-pressed="true">Alle Regionen</button>${availableRegions.map(region=>`<button type="button" class="pokemon-region-filter" data-region="${safe(region)}" aria-pressed="false">${safe(region)}</button>`).join('')}</div><div class="pokemon-season-filter" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--panel2)"><label for="pokemon-location-season" style="font-weight:800">Jahreszeit:</label><select id="pokemon-location-season" class="pokemon-location-season" style="padding:7px 10px;border:1px solid var(--border);border-radius:7px;background:var(--panel);color:var(--text);font:inherit"><option value="Frühling">Frühling</option><option value="Sommer">Sommer</option><option value="Herbst">Herbst</option><option value="Winter">Winter</option></select><span style="font-size:12px;color:var(--muted)">Die Wahrscheinlichkeit wird anhand der hinterlegten Jahreszeiten angezeigt.</span></div><p class="pokemon-location-count" aria-live="polite">${orderedRows.length} Fundort${orderedRows.length===1?'':'e'}</p><div class="pokemon-table-scroll"><table class="pokemon-data-table pokemon-locations-table"><thead><tr><th>Region</th><th>Route</th><th>Pokémon / Gruppe</th><th>Ort / Methode</th><th>Level</th><th>Wahrscheinlichkeit</th><th>Morgen</th><th>Tag</th><th>Nacht</th><th>Getragenes Item</th><th>Attacken</th></tr></thead><tbody>${orderedRows.map(row=>{const seasons=Array.isArray(row.seasons)&&row.seasons.length?row.seasons:['Frühling','Sommer','Herbst','Winter'];return `<tr data-location-region="${safe(row.region)}" data-location-seasons="${safe(seasons.join('|'))}" data-location-rate="${safe(row.rate||'--')}"><td>${safe(row.region)}</td><td>${safe(row.route)}</td><td>${safe(row.pokemon)}</td><td>${safe(row.habitat)}</td><td>${safe(row.levelRange)}</td><td class="pokemon-location-rate">${safe(row.rate||'--')}</td><td>${safe(row.morning)}</td><td>${safe(row.day)}</td><td>${safe(row.night)}</td><td>${safe(row.heldItem)}</td><td>${safe(row.moves)}</td></tr>`;}).join('')}</tbody></table></div><p class="pokemon-data-empty pokemon-location-no-results" hidden>Für die ausgewählten Regionen sind keine Fundorte vorhanden.</p></div>`;
}

function renderPokemonAttacken(id){
 const all=window.PokemonAttacken||{};
 const rows=all[String(id).padStart(3,'0')]||all[String(Number(id))]||[];
 if(!rows.length)return '<p class="pokemon-data-empty">Für dieses Pokémon sind noch keine Attacken hinterlegt.</p>';
 const order={'Start':0,'TM':200,'VM':201,'Attacken-Lehrer':202,'Ei':203,'Speziell':204,'Entwickeln':205};
 const sorted=[...rows].sort((a,b)=>{
   const rank=v=>{if(/^Lv\.?\s*\d+/i.test(String(v)))return 1+parseInt(String(v).replace(/\D/g,''),10);return order[v]??206;};
   return rank(a.level)-rank(b.level);
 });
 const typeSlug=v=>({'Normal':'normal','Feuer':'feuer','Wasser':'wasser','Elektro':'elektro','Pflanze':'pflanze','Eis':'eis','Kampf':'kampf','Gift':'gift','Boden':'boden','Flug':'flug','Psycho':'psycho','Käfer':'kaefer','Gestein':'gestein','Geist':'geist','Drache':'drache','Unlicht':'unlicht','Stahl':'stahl','Fee':'fee'}[v]||'');
 return `<div class="pokemon-table-scroll"><table class="pokemon-data-table"><thead><tr><th>Level</th><th>Name</th><th>Typ</th><th>Kraft</th><th>AP</th><th>Gen</th></tr></thead><tbody>${sorted.map(a=>{const slug=typeSlug(a.type||'');const icon=slug?`<img src="types/${slug}.png" alt="${safe(a.type)}" title="${safe(a.type)}" loading="lazy" style="width:58px;height:auto;max-height:24px;object-fit:contain;vertical-align:middle">`:'—';return `<tr><td>${safe(a.level||'—')}</td><td>${safe(a.name||'—')}</td><td>${icon}</td><td>${safe(a.power??'—')}</td><td>${safe(a.pp??'—')}</td><td>${safe(a.gen??'—')}</td></tr>`;}).join('')}</tbody></table></div>`;
}

function renderDetail(root,id,onBack,onOpenPokemon){
 const p=data[id];
 if(!p){root.innerHTML='<button class="back-button" id="back">← Zurück zum Pokédex</button><div class="empty-state">Dieses Pokémon wurde nicht gefunden.</div>';root.querySelector('#back').onclick=onBack;return;}
 const evo=(p.evolution&&p.evolution.length?p.evolution:[id]).map(String);
 const uniqueEvo=[...new Set(evo)].filter(e=>data[e]);
 const stages=uniqueEvo.map(e=>({id:e,p:data[e]}));
 const detailText=(eid,index)=>{
  if(index===0)return 'Basis-Pokémon';
  for(const stage of stages){const detail=stage.p.evolutionDetails&&stage.p.evolutionDetails[eid];if(detail)return detail;}
  return 'Methode nicht hinterlegt';
 };
 root.innerHTML=`<style>.pokemon-extra-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;width:100%;margin:22px 0}.pokemon-extra-panel{min-width:0;width:100%;margin:0;padding:22px;border:1px solid var(--border);border-radius:16px;background:var(--panel)}.pokemon-extra-panel h2{margin:0 0 14px}.pokemon-data-empty{color:var(--muted);margin:0}.base-stats-panel{margin:18px 0;padding:14px;border:1px solid var(--border);border-radius:12px;background:var(--panel2)}.base-stats-panel h3{margin:0 0 12px}.base-stats-list{display:grid;gap:9px}.base-stat-row{display:grid;grid-template-columns:minmax(110px,1fr) 34px minmax(70px,1.1fr);align-items:center;gap:9px;font-size:12px}.base-stat-row strong,.base-stat-total strong{text-align:right;font-variant-numeric:tabular-nums}.base-stat-track{height:7px;overflow:hidden;border-radius:99px;background:var(--border)}.base-stat-track i{display:block;height:100%;border-radius:inherit;background:var(--accent)}.base-stat-total{display:flex;justify-content:space-between;padding-top:9px;border-top:1px solid var(--border);font-weight:850}.base-stats-loading{margin:0;color:var(--muted);font-size:12px}.pokemon-region-table{margin:18px 0}.pokemon-region-table h3{margin:0 0 8px}.pokemon-location-filter-wrap{margin:0 0 12px}.pokemon-region-filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.pokemon-region-filter{border:1px solid var(--border);border-radius:999px;padding:8px 13px;background:var(--panel2);color:var(--text);font:inherit;font-size:12px;font-weight:800;cursor:pointer;transition:border-color .15s,background .15s}.pokemon-region-filter:hover{border-color:var(--accent)}.pokemon-region-filter.selected,.pokemon-region-filter[aria-pressed="true"]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);color:var(--accent)}.pokemon-location-count{font-size:12px;color:var(--muted);margin:0 0 8px}.pokemon-table-scroll{width:100%;overflow-x:auto}.pokemon-data-table{width:100%;border-collapse:collapse;min-width:560px}.pokemon-data-table th,.pokemon-data-table td{padding:10px 12px;text-align:left;border:1px solid var(--border)}.pokemon-data-table th{background:var(--panel2);font-weight:800}.pokemon-data-table tbody tr:nth-child(even){background:var(--panel2)}.pokemon-locations-table{min-width:0;table-layout:fixed;font-size:11px}.pokemon-locations-table th,.pokemon-locations-table td{padding:5px 4px;overflow-wrap:anywhere;word-break:normal;line-height:1.25}.pokemon-locations-table th{font-size:10px}.pokemon-locations-table th:nth-child(1){width:9%}.pokemon-locations-table th:nth-child(2){width:12%}.pokemon-locations-table th:nth-child(3){width:13%}.pokemon-locations-table th:nth-child(4){width:13%}.pokemon-locations-table th:nth-child(5){width:6%}.pokemon-locations-table th:nth-child(6){width:9%}.pokemon-locations-table th:nth-child(7),.pokemon-locations-table th:nth-child(8),.pokemon-locations-table th:nth-child(9){width:5%}.pokemon-locations-table th:nth-child(10){width:12%}.pokemon-locations-table th:nth-child(11){width:12%}@media(max-width:760px){.pokemon-extra-grid{grid-template-columns:minmax(0,1fr)}}@media(max-width:600px){.pokemon-extra-panel{padding:14px}}</style><button class="back-button" id="back">← Zurück zum Pokédex</button><div class="eyebrow">Pokédex · Detailansicht</div><h1 class="page-title">${safe(p.name)}</h1><p class="page-intro">Alle wichtigen Informationen zu diesem Pokémon auf einen Blick.</p><div class="detail-top"><div class="detail-visuals"><section class="sprite-panel"><h3>Normal</h3><img id="normal-sprite" alt="${safe(p.name)} – normal"></section><section class="sprite-panel"><h3>Shiny</h3><img id="shiny-sprite" alt="${safe(p.name)} – Shiny"></section></div><section class="detail-info"><div class="detail-number">Nationaldex #${String(id).padStart(3,'0')}</div><h2>${safe(p.name)}</h2><h3>Typ${(p.types||[]).length===1?'':'en'}</h3><div class="type-list">${(p.types||[]).map((t,i)=>`<img src="${safe(typePath(p,i))}" alt="${safe(t)}" title="${safe(t)}" onerror="this.outerHTML='<span style=&quot;padding:7px 12px;border:1px solid var(--border);border-radius:8px;font-weight:800&quot;>${safe(t)}</span>'">`).join('')}</div><p class="detail-note">Die Typen werden aus dem Pokédex-Modul geladen. Fehlende Bilddateien bitte im Ordner <code>types</code> ergänzen.</p><section class="base-stats-panel"><h3>Basiswerte</h3><div id="pokemon-base-stats" aria-live="polite"><p class="base-stats-loading">Basiswerte werden geladen …</p></div></section><div class="ev-section"><h3>EV-Erhalt beim Besiegen</h3><div class="ev-yield">${renderEvYield(p.evYield)}</div><h3>EV-Training</h3>${renderEvTraining(p.evTraining)}</div></section></div><section class="evolution-panel"><h2>Entwicklungsreihe</h2><p>Normale Sprites und die jeweilige Entwicklungsmethode.</p><div class="evolution-chain">${stages.map((stage,i)=>`${i?`<div class="evo-connector"><div class="evo-method">${safe(detailText(stage.id,i))}</div><div class="evo-arrow" aria-hidden="true">→</div></div>`:''}<button type="button" class="evo-step ${stage.id===String(id)?'current':''}" data-evo-id="${stage.id}" ${stage.id===String(id)?'aria-current="page"':''} title="${stage.id===String(id)?'Aktuelles Pokémon':'Details für '+safe(stage.p.name)+' öffnen'}"><img src="${spritePath(stage.id)}" alt="${safe(stage.p.name)}" onerror="this.style.visibility='hidden'"><div class="evo-name">#${String(stage.id).padStart(3,'0')} ${safe(stage.p.name)}</div><div class="evo-click-hint">${stage.id===String(id)?'Aktuelle Seite':'Details öffnen'}</div></button>`).join('')}</div><div class="notice">Entwicklungsmethoden stammen aus den Daten in <code>pokedex.js</code>. Falls eine Methode fehlt oder nicht stimmt, kannst du sie dort unter <code>evolutionDetails</code> bearbeiten.</div></section><div class="pokemon-extra-grid"><section class="pokemon-extra-panel"><h2>Fundorte des Pokémon</h2>${renderPokemonFundorte(id)}</section><section class="pokemon-extra-panel"><h2>Attacken des Pokémon</h2>${renderPokemonAttacken(id)}</section></div><div class="footer">Pokédex-Daten aus dem mitgelieferten Modul</div>`;
 const locationFilter=root.querySelector('.pokemon-location-filter-wrap');
 if(locationFilter){
   const selectedRegions=new Set();
   const locationRows=[...locationFilter.querySelectorAll('tbody tr[data-location-region]')];
   const seasonSelect=locationFilter.querySelector('.pokemon-location-season');
   const updateSeasonRates=()=>{
     const season=seasonSelect?seasonSelect.value:'Frühling';
     locationRows.forEach(row=>{
       const seasons=(row.dataset.locationSeasons||'').split('|').filter(Boolean);
       const available=seasons.includes(season);
       const cell=row.querySelector('.pokemon-location-rate');
       if(cell)cell.textContent=available?(row.dataset.locationRate||'--'):'—';
       row.dataset.seasonAvailable=available?'true':'false';
       row.title=available?'In '+season+' verfügbar':'In '+season+' nicht verfügbar';
     });
   };
   if(seasonSelect)seasonSelect.addEventListener('change',updateSeasonRates);
   updateSeasonRates();
   const updateLocations=()=>{
     let visible=0;
     locationRows.forEach(row=>{
       const show=selectedRegions.size===0||selectedRegions.has(row.dataset.locationRegion);
       row.hidden=!show;
       if(show)visible++;
     });
     locationFilter.querySelector('.pokemon-location-count').textContent=`${visible} Fundort${visible===1?'':'e'}${selectedRegions.size?' in den ausgewählten Regionen':''}`;
     locationFilter.querySelector('.pokemon-location-no-results').hidden=visible!==0;
     locationFilter.querySelectorAll('.pokemon-region-filter').forEach(btn=>{
       const active=btn.dataset.region==='all'?selectedRegions.size===0:selectedRegions.has(btn.dataset.region);
       btn.classList.toggle('selected',active);
       btn.setAttribute('aria-pressed',active?'true':'false');
     });
   };
   locationFilter.querySelectorAll('.pokemon-region-filter').forEach(button=>button.addEventListener('click',()=>{
     const region=button.dataset.region;
     if(region==='all')selectedRegions.clear();
     else if(selectedRegions.has(region))selectedRegions.delete(region);
     else selectedRegions.add(region);
     updateLocations();
   }));
 }
 root.querySelector('#back').addEventListener('click',onBack);
 root.querySelectorAll('[data-evo-id]').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.evoId!==String(id)&&onOpenPokemon)onOpenPokemon(button.dataset.evoId);}));
 imageFallback(root.querySelector('#normal-sprite'),[spritePath(id)]);
 imageFallback(root.querySelector('#shiny-sprite'),[shinyPath(id),`sprites/${String(id).padStart(3,'0')}-shiny-gif.gif`,`sprites/${String(id).padStart(3,'0')}-shiny-gif`]);
 loadBaseStats(root,id,p);
 
}

function renderCategory(root,category,options={}){
 const onOpenPokemon=options.onOpenPokemon||(()=>{});
 const categoryAliases={
  swarm:['swarm','swarmPokemon','schwarm','schwarmPokemon','swarmData'],
  alpha:['alpha','alphaPokemon','alphaData'],
  pheno:['pheno','phenomenon','phenoPokemon','phenoData'],
  rotation:['rotation','rotationPokemon','rotationData'],
  shiny:['shiny','shinyPokemon','shinyData']
 };
 const aliases=categoryAliases[category.key]||[category.key];
 const categoryTokens={
  swarm:['swarm','schwarm','schwarmpokemon'],
  alpha:['alpha','alphapokemon'],
  pheno:['pheno','phenomenon','phenomenonpokemon','phenopokemon'],
  rotation:['rotation','rotationpokemon'],
  shiny:['shiny','shinypokemon']
 }[category.key]||[category.key];
 const normalizeCategory=v=>String(v).toLocaleLowerCase('de').replace(/[^a-zäöüß]/g,'').replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue').replaceAll('ß','ss');
 const all=entries();
 const tagged=all.filter(([id,p])=>{
   const values=[];
   for(const key of aliases){
     if(Array.isArray(p[key])) values.push(...p[key]);
     else if(p[key]!==undefined&&p[key]!==null) values.push(p[key]);
   }
   if(Array.isArray(p.specialCategories)) values.push(...p.specialCategories);
   if(Array.isArray(p.categories)) values.push(...p.categories);
   return values.some(v=>categoryTokens.some(token=>normalizeCategory(v).includes(normalizeCategory(token))));
 });
 root.innerHTML=`<div class="eyebrow">Pokémon-Datenbank · Kategorie</div>
 <h1 class="page-title">${safe(category.title)}</h1>
 <p class="page-intro">${safe(category.description)}</p>
 <div class="section-head"><h2>${safe(category.title)} <span id="special-count" style="color:var(--muted);font-size:14px"></span></h2>
 <input class="searchbox" id="special-search" type="search" placeholder="Name oder Nummer suchen…" aria-label="${safe(category.title)} suchen"></div>
 <div class="pokemon-grid" id="special-grid"></div>
 <div class="notice">Die Unterseite ist angelegt. Pokémon werden hier angezeigt, sobald sie in den Daten mit der Kategorie „${safe(category.title)}“ gekennzeichnet sind.</div>
 <div class="footer"><button type="button" class="back-button" id="back-to-pokedex">← Zurück zum Pokédex</button></div>`;
 const grid=root.querySelector('#special-grid'),search=root.querySelector('#special-search'),count=root.querySelector('#special-count');
 function paint(){
  const q=search.value.trim().toLocaleLowerCase('de');
  const filtered=tagged.filter(([id,p])=>!q||String(id).includes(q)||String(p.name||'').toLocaleLowerCase('de').includes(q));
  count.textContent=`(${filtered.length})`;
  if(!filtered.length){
   grid.innerHTML=`<div class="empty-state" style="grid-column:1/-1">${tagged.length?'Keine passenden Pokémon gefunden.':'Für diese Kategorie sind noch keine Pokémon-Daten hinterlegt.'}</div>`;
   return;
  }
  grid.innerHTML=filtered.map(([id,p])=>`<button class="pokemon-card" data-id="${safe(id)}" aria-label="${safe(p.name)} – Details öffnen"><span class="pokemon-num">#${String(id).padStart(3,'0')}</span><img src="${spritePath(id)}" alt="${safe(p.name)}" loading="lazy" onerror="this.style.visibility='hidden'"><div class="pokemon-name">${safe(p.name)}</div><div class="mini-types">${(p.types||[]).map((ty,i)=>`<img src="${safe(typePath(p,i))}" alt="${safe(ty)}" title="${safe(ty)}" onerror="this.style.display='none'">`).join('')}</div></button>`).join('');
  grid.querySelectorAll('.pokemon-card').forEach(card=>card.addEventListener('click',()=>onOpenPokemon(card.dataset.id)));
 }
 search.addEventListener('input',paint);
 root.querySelector('#back-to-pokedex').addEventListener('click',()=>options.onBack?options.onBack():window.PokedexModule.render(root,{onOpenPokemon}));
 paint();
}

window.PokedexModule={render,renderDetail,renderCategory};
})();
