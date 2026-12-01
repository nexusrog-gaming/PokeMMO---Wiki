(function(){
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dex=()=>window.pokedexDaten||{};
const sprite=(id,shiny=false)=>'sprites/'+String(id).padStart(3,'0')+(shiny?'-shiny':'')+'.gif';
const natures=['Hart','Mutig','Froh','Scheu','Mäßig','Still','Kühn','Pfiffig','Sacht','Forsch','Solo','Frech','Lasch','Locker','Sanft','Hastig','Naiv','Hitzig','Ruhig','Ernst','Robust','Mild','Zaghaft','Gemäßigt','Kauzig'];
const statKeys=['hp','attack','defense','sp_attack','sp_defense','speed'];
const statNames=['KP','Angriff','Verteidigung','Sp.-Angriff','Sp.-Verteidigung','Initiative'];
const defaults=()=>({pokemon:'',nickname:'',level:100,item:'',ability:'',nature:'Hart',shiny:false,alpha:false,ivs:{hp:31,attack:31,defense:31,sp_attack:31,sp_defense:31,speed:31},evs:{hp:0,attack:0,defense:0,sp_attack:0,sp_defense:0,speed:0},moves:['','','','']});
let team=Array.from({length:6},defaults),teamName='Mein PokeMMO-Team';
function pokemonList(){return Object.entries(dex()).sort((a,b)=>a[1].name.localeCompare(b[1].name,'de')).map(([id,p])=>({id,name:p.name,p}));}
function selected(pokemon){return pokemonList().find(x=>x.id===String(pokemon));}
function download(name,content,type='text/plain;charset=utf-8'){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function teamData(){return {name:teamName,game:'PokeMMO',pokemon:team.filter(x=>x.pokemon).map(x=>({...x}))};}
function htmlOverview(){
 const d=teamData(),cards=d.pokemon.map((x,i)=>{const p=selected(x.pokemon),name=x.nickname||p?.name||'Pokémon';return `<article class="mon"><h2>${esc(name)}</h2><img src="${esc(sprite(x.pokemon,x.shiny))}" onerror="if(!this.dataset.normal){this.dataset.normal='1';this.src='${esc(sprite(x.pokemon,false))}'}else{this.style.visibility='hidden'}" alt="${esc(name)}"><p>${esc(p?.p.types?.join(' / ')||'')} · Lv. ${x.level}</p><p><b>Fähigkeit:</b> ${esc(x.ability||'—')}<br><b>Item:</b> ${esc(x.item||'—')}<br><b>Wesen:</b> ${esc(x.nature)}</p><p><b>Attacken</b><br>${x.moves.map(esc).filter(Boolean).join('<br>')||'—'}</p><p><b>EVs:</b> ${statKeys.map((k,j)=>statNames[j]+' '+x.evs[k]).join(' · ')}</p></article>`;}).join('');
 return `<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(d.name)}</title><style>body{margin:0;padding:28px;background:#10131a;color:#f4f6fb;font:15px/1.5 system-ui}h1{margin-top:0}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.mon{background:#191e28;border:1px solid #30394a;border-radius:14px;padding:16px;break-inside:avoid}.mon img{width:120px;height:110px;object-fit:contain;image-rendering:pixelated}.mon h2{font-size:19px}@media print{body{background:white;color:#111}.mon{background:white;border-color:#aaa;color:#111}}</style><h1>${esc(d.name)}</h1><p>PokeMMO-Teamübersicht · ${d.pokemon.length}/6 Pokémon</p><main class="grid">${cards}</main><script>window.onload=()=>{}</script></html>`;
}
function embedModule(){
 const data=JSON.stringify(teamData(),null,2);
 return `/* PokeMMO Wiki – exportiertes Team. Sprite-Pfade bleiben relativ zum Wiki-Ordner. */\n(function(){\n const team=${data};\n window.PokeMMOExportedTeams=window.PokeMMOExportedTeams||{};\n window.PokeMMOExportedTeams[${JSON.stringify(teamName)}]=team;\n window.renderPokeMMOExportedTeam=function(targetId){\n  const root=document.getElementById(targetId);if(!root)return;\n  const esc=s=>String(s??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\n  root.innerHTML='<section class=\"exported-pokemon-team\"><h2>'+esc(team.name)+'</h2><div class=\"exported-pokemon-grid\">'+team.pokemon.map(p=>'<article><img src=\"sprites/'+String(p.pokemon).padStart(3,'0')+'.gif\" alt=\"\"><h3>'+esc(p.nickname||((window.pokedexDaten||{})[p.pokemon]||{}).name||p.pokemon)+'</h3><p>Lv. '+p.level+' · '+esc(p.nature)+'</p><p>'+esc(p.item||'Kein Item')+'</p><p>'+p.moves.map(esc).filter(Boolean).join(' · ')+'</p></article>').join('')+'</div></section>';\n };\n})();\n/* Einbindung in index.html:\n   <div id=\"mein-export-team\"></div>\n   <script src=\"modules/mein-team.js\"></script>\n   <script>renderPokeMMOExportedTeam('mein-export-team');</script>\n*/\n`;
}

function showdownText(){
 const d=teamData();
 return d.pokemon.map(x=>{
  const p=selected(x.pokemon),species=p?.name||x.pokemon,header=x.nickname&&x.nickname!==species?`${x.nickname} (${species})` : species;
  const ev=statKeys.map((k,i)=>x.evs[k]?`${x.evs[k]} ${['HP','Atk','Def','SpA','SpD','Spe'][i]}`:null).filter(Boolean).join(' / ');
  const iv=statKeys.map((k,i)=>x.ivs[k]!==31?`${x.ivs[k]} ${['HP','Atk','Def','SpA','SpD','Spe'][i]}`:null).filter(Boolean).join(' / ');
  return `${header}${x.item?' @ '+x.item:''}\n${x.ability?'Ability: '+x.ability+'\n':''}Level: ${x.level}\n${x.shiny?'Shiny: Yes\n':''}${x.alpha?'Alpha: Yes\n':''}${x.nature}\n${ev?'EVs: '+ev+'\n':''}${iv?'IVs: '+iv+'\n':''}${x.moves.filter(Boolean).map(m=>'- '+m).join('\n')}`;
 }).join('\n\n');
}
function parseShowdown(text){
 const blocks=String(text||'').trim().split(/\n\s*\n/).filter(Boolean);
 const result=[];
 for(const block of blocks){
  const lines=block.split(/\r?\n/).map(x=>x.trim()).filter(Boolean),first=lines.shift()||'';
  const head=first.split(/\s+@\s+/),speciesPart=head[0].trim(),item=head[1]||'';
  let nickname='',species=speciesPart;
  const m=speciesPart.match(/^(.*?)\s*\(([^()]+)\)$/);if(m){nickname=m[1].trim();species=m[2].trim();}
  const found=pokemonList().find(x=>x.name.toLocaleLowerCase('de')===species.toLocaleLowerCase('de')||x.id===species);
  if(!found)continue;
  const x=defaults();x.pokemon=found.id;x.nickname=nickname;x.item=item;
  for(const line of lines){
   if(/^Ability:/i.test(line))x.ability=line.split(':').slice(1).join(':').trim();
   else if(/^Level:/i.test(line))x.level=Math.min(100,Math.max(1,Number(line.split(':')[1])||100));
   else if(/^Shiny:/i.test(line))x.shiny=/yes/i.test(line);
   else if(/^Alpha:/i.test(line))x.alpha=/yes/i.test(line);
   else if(/^EVs:/i.test(line)||/^IVs:/i.test(line)){
    const isEv=/^EVs:/i.test(line),target=isEv?x.evs:x.ivs;const rest=line.split(':').slice(1).join(':');
    rest.split('/').forEach(part=>{const z=part.trim().match(/^(\d+)\s+(HP|Atk|Def|SpA|SpD|Spe)$/i);if(z){const k=({'HP':'hp','Atk':'attack','Def':'defense','SpA':'sp_attack','SpD':'sp_defense','Spe':'speed'})[z[2]];target[k]=Number(z[1]);}});
   }else if(/^[A-Za-zÀ-ÿ-]+$/.test(line)&&natures.includes(line))x.nature=line;
   else if(line.startsWith('- '))x.moves[x.moves.findIndex(v=>!v)]=line.slice(2);
  }
  result.push(x);
 }
 return result.slice(0,6);
}
const typeChart={
 Normal:{weak:['Fighting'],immune:['Ghost']},Fire:{weak:['Water','Ground','Rock'],resist:['Fire','Grass','Ice','Bug','Steel']},
 Water:{weak:['Electric','Grass'],resist:['Fire','Water','Ice','Steel']},Electric:{weak:['Ground'],resist:['Electric','Flying','Steel']},
 Grass:{weak:['Fire','Ice','Poison','Flying','Bug'],resist:['Water','Electric','Grass','Ground']},
 Ice:{weak:['Fire','Fighting','Rock','Steel'],resist:['Ice']},
 Fighting:{weak:['Flying','Psychic'],resist:['Bug','Rock','Dark']},
 Poison:{weak:['Ground','Psychic'],resist:['Fighting','Poison','Bug','Grass']},
 Ground:{weak:['Water','Grass','Ice'],resist:['Poison','Rock'],immune:['Electric']},
 Flying:{weak:['Electric','Ice','Rock'],resist:['Fighting','Bug','Grass'],immune:['Ground']},
 Psychic:{weak:['Bug','Ghost','Dark'],resist:['Fighting','Psychic']},
 Bug:{weak:['Fire','Flying','Rock'],resist:['Fighting','Ground','Grass']},
 Rock:{weak:['Water','Grass','Fighting','Ground','Steel'],resist:['Normal','Fire','Poison','Flying']},
 Ghost:{weak:['Ghost','Dark'],resist:['Poison','Bug'],immune:['Normal','Fighting']},
 Dragon:{weak:['Ice','Dragon'],resist:['Fire','Water','Electric','Grass']},
 Dark:{weak:['Fighting','Bug'],resist:['Ghost','Dark'],immune:['Psychic']},
 Steel:{weak:['Fire','Fighting','Ground'],resist:['Normal','Grass','Ice','Flying','Psychic','Bug','Rock','Dragon','Steel'],immune:['Poison']}
};
const attackTypes=Object.keys(typeChart);
const typeDE={Normal:'Normal',Fire:'Feuer',Water:'Wasser',Electric:'Elektro',Grass:'Pflanze',Ice:'Eis',Fighting:'Kampf',Poison:'Gift',Ground:'Boden',Flying:'Flug',Psychic:'Psycho',Bug:'Käfer',Rock:'Gestein',Ghost:'Geist',Dragon:'Drache',Dark:'Unlicht',Steel:'Stahl'};
const typeEN={Normal:'Normal',Feuer:'Fire',Wasser:'Water',Elektro:'Electric',Pflanze:'Grass',Eis:'Ice',Kampf:'Fighting',Gift:'Poison',Boden:'Ground',Flug:'Flying',Psycho:'Psychic',Käfer:'Bug',Gestein:'Rock',Geist:'Ghost',Drache:'Dragon',Unlicht:'Dark',Stahl:'Steel'};
function multiplier(attack,defenders){
 let n=1;
 for(const d of defenders){const c=typeChart[d];if(!c)continue;if(c.immune?.includes(attack))return 0;if(c.weak.includes(attack))n*=2;if(c.resist.includes(attack))n*=.5;}
 return n;
}
function coverageHTML(){
 const members=team.filter(x=>x.pokemon).map(x=>selected(x.pokemon)?.p).filter(Boolean);
 if(!members.length)return '<p class="tb-empty">Wähle Pokémon aus, um die defensive Typenabdeckung zu berechnen.</p>';
 return `<div class="tb-coverage-grid">${attackTypes.map(t=>{
  const vals=members.map(p=>multiplier(t,(p.types||[]).map(v=>typeEN[v]||v))),weak=vals.filter(v=>v>=2).length,quad=vals.filter(v=>v>=4).length,res=vals.filter(v=>v>0&&v<1).length,immune=vals.filter(v=>v===0).length;
  const label=quad?`x4 Schwäche: ${quad}`:weak?`x2 Schwäche: ${weak}`:immune?`Immunität: ${immune}`:res?`Resistenz: ${res}`:'Neutral';
  const cls=quad||weak?'weak':immune?'immune':res?'resist':'neutral';
  return `<div class="tb-coverage ${cls}"><b>${typeDE[t]||t}</b><span>${label}</span></div>`;
 }).join('')}</div>`;
}
function render(root){
 root.innerHTML=`<div class="eyebrow">Guides · Teamplanung</div><h1 class="page-title">Teambuilder</h1><p class="page-intro">Stelle dein Team aus bis zu sechs Pokémon zusammen und verwalte deine Teamzusammenstellungen.</p>
 <style>
 .tb-toolbar{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0}.tb-toolbar input{min-width:220px;flex:1}
 .tb-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
 .tb-slot{background:var(--panel);border:1px solid var(--border);border-radius:15px;padding:15px;min-width:0}
 .tb-slot-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.tb-slot-head h3{margin:0;font-size:16px}
 .tb-field{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.tb-field label{font-size:12px;color:var(--muted);display:block}.tb-field input,.tb-field select{width:100%;min-width:0;padding:8px;border:1px solid var(--border);border-radius:8px;background:var(--panel2);color:var(--text)}
 .tb-pokemon{display:flex;align-items:center;gap:12px}.tb-pokemon img{width:88px;height:82px;object-fit:contain;image-rendering:pixelated}
 .tb-moves{display:grid;grid-template-columns:1fr 1fr;gap:7px}.tb-checks{display:flex;gap:14px;flex-wrap:wrap;margin:9px 0}.tb-checks label{font-size:13px;color:var(--text)}
 .tb-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.tb-stats label{font-size:11px;color:var(--muted)}.tb-stats input{width:100%;padding:6px;background:var(--panel2);border:1px solid var(--border);border-radius:7px;color:var(--text)}
 .tb-btn{padding:9px 13px;border:1px solid var(--border);border-radius:9px;background:var(--panel2);color:var(--text);font:inherit}.tb-btn.primary{background:var(--accent);border-color:var(--accent);color:white;font-weight:700}
 .tb-empty{color:var(--muted);font-size:13px;padding:12px 0}.tb-coverage-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:7px}.tb-coverage{padding:9px 10px;border:1px solid var(--border);border-radius:8px;background:var(--panel2);display:flex;justify-content:space-between;gap:6px;font-size:12px}.tb-coverage span{color:var(--muted);text-align:right}.tb-coverage.weak{border-color:#ef4444}.tb-coverage.resist{border-color:#22c55e}.tb-coverage.immune{border-color:#38bdf8}.tb-import{width:100%;min-height:130px;padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--panel);color:var(--text);font:13px/1.5 ui-monospace,monospace}.tb-section{margin:13px 0 7px;font-size:13px;font-weight:800}
 @media(max-width:760px){.tb-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:520px){.tb-grid{grid-template-columns:1fr}}
 @media(max-width:520px){.tb-field{grid-template-columns:1fr}.tb-stats{grid-template-columns:repeat(2,1fr)}}
 </style>
 <div class="tb-toolbar"><input class="searchbox" id="tb-team-name" value="${esc(teamName)}" aria-label="Teamname" placeholder="Teamname"><button class="tb-btn" id="tb-save">Team speichern</button><select class="searchbox" id="tb-saved-list" aria-label="Gespeicherte Teams"><option value="">Gespeicherte Teams …</option></select><button class="tb-btn" id="tb-load">Laden</button></div>
 <div class="tb-grid" id="tb-slots"></div>
 <div class="section-head"><h2>Typ-Deckung (defensiv)</h2></div><div id="tb-coverage"></div>\n <div class="section-head"><h2>Team importieren / exportieren</h2></div><textarea class="tb-import" id="tb-import-text" placeholder="Showdown-Format hier einfügen …"></textarea><div class="tb-toolbar"><button class="tb-btn" id="tb-import">Team importieren</button><button class="tb-btn" id="tb-export-showdown">Showdown-Text herunterladen</button></div>\n <div class="section-head"><h2>Teamdatei</h2></div>
 <div class="tb-toolbar"><button class="tb-btn primary" id="tb-download-json">Team herunterladen</button><button class="tb-btn" id="tb-upload-trigger">Team hochladen</button><input id="tb-upload-file" type="file" accept=".json,application/json" hidden><button class="tb-btn" id="tb-download-html">Übersicht herunterladen</button><button class="tb-btn" id="tb-download-js">HTML-Einbindung herunterladen</button></div>`;
 const slots=root.querySelector('#tb-slots');
 const list=pokemonList();
 const optionList='<option value="">— Pokémon auswählen —</option>'+list.map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('');
 function slotHTML(x,i){
  const found=selected(x.pokemon),p=found?.p;
  const abilities=[...new Set((p?.abilities||[]).map(a=>a.name))];
  const moves=[...new Set((p?.moves||[]).map(m=>m.name).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'de'));
  const abilityOptions='<option value="">— Fähigkeit —</option>'+abilities.map(a=>`<option ${x.ability===a?'selected':''} value="${esc(a)}">${esc(a)}</option>`).join('');
  return `<article class="tb-slot" data-slot="${i}"><div class="tb-slot-head"><h3>Pokémon ${i+1}</h3><button class="tb-btn" data-clear="${i}">Leeren</button></div>
  <select data-field="pokemon" aria-label="Pokémon ${i+1}">${optionList.replace(`value="${esc(x.pokemon)}"`,`value="${esc(x.pokemon)}" selected`)}</select>
  ${p?`<div class="tb-pokemon"><img src="${esc(sprite(x.pokemon,x.shiny))}" onerror="if(!this.dataset.normal){this.dataset.normal='1';this.src='${esc(sprite(x.pokemon,false))}'}else{this.style.visibility='hidden'}" alt="${esc(p.name)}"><div><b>${esc(p.name)}</b><div style="color:var(--muted);font-size:12px">${esc((p.types||[]).join(' / '))}</div></div></div>`:'<div class="tb-empty">Wähle ein Pokémon aus, um Details einzustellen.</div>'}
  <div class="tb-field"><label>Spitzname<input data-field="nickname" value="${esc(x.nickname)}" placeholder="${esc(p?.name||'Spitzname')}"></label><label>Level<input data-field="level" type="number" min="1" max="100" value="${x.level}"></label>
  <label>Item<input data-field="item" value="${esc(x.item)}" placeholder="Getragenes Item"></label><label>Fähigkeit<select data-field="ability">${abilityOptions}</select></label>
  <label>Wesen<select data-field="nature">${natures.map(n=>`<option ${x.nature===n?'selected':''}>${n}</option>`).join('')}</select></label></div>
  <div class="tb-checks"><label><input data-field="shiny" type="checkbox" ${x.shiny?'checked':''}> Shiny</label><label><input data-field="alpha" type="checkbox" ${x.alpha?'checked':''}> Alpha</label></div>
  <div class="tb-section">Attacken</div><div class="tb-moves">${[0,1,2,3].map(j=>`<select data-move="${j}"><option value="">— Attacke ${j+1} —</option>${moves.map(m=>`<option ${x.moves[j]===m?'selected':''}>${esc(m)}</option>`).join('')}</select>`).join('')}</div>
  <div class="tb-section">IVs (0–31)</div><div class="tb-stats">${statKeys.map((k,j)=>`<label>${statNames[j]}<input data-stat="ivs.${k}" type="number" min="0" max="31" value="${x.ivs[k]}"></label>`).join('')}</div>
  <div class="tb-section">EVs (0–252)</div><div class="tb-stats">${statKeys.map((k,j)=>`<label>${statNames[j]}<input data-stat="evs.${k}" type="number" min="0" max="252" value="${x.evs[k]}"></label>`).join('')}</div>
  </article>`;
 }
 function paint(){slots.innerHTML=team.map(slotHTML).join('');root.querySelector('#tb-coverage').innerHTML=coverageHTML();}
 function updateFrom(target){
  const card=target.closest('[data-slot]');if(!card)return;
  const i=Number(card.dataset.slot),x=team[i];
  if(target.dataset.field==='pokemon'){x.pokemon=target.value;x.ability='';paint();return;}
  if(target.dataset.field){const key=target.dataset.field;if(target.type==='checkbox')x[key]=target.checked;else x[key]=target.value;if(key==='ability'||key==='nature'||key==='nickname'||key==='item'||key==='level')return;}
  if(target.dataset.move!==undefined)x.moves[Number(target.dataset.move)]=target.value;
  if(target.dataset.stat){const [group,key]=target.dataset.stat.split('.');x[group][key]=Math.max(0,Number(target.value)||0);}
 }
 slots.addEventListener('change',e=>updateFrom(e.target));
 slots.addEventListener('input',e=>{if(e.target.dataset.field&&e.target.dataset.field!=='pokemon')updateFrom(e.target);if(e.target.dataset.stat)updateFrom(e.target);});
 slots.addEventListener('click',e=>{const b=e.target.closest('[data-clear]');if(b){team[Number(b.dataset.clear)]=defaults();paint();}});
 root.querySelector('#tb-team-name').addEventListener('input',e=>teamName=e.target.value||'Mein PokeMMO-Team');
 function savedTeams(){try{return JSON.parse(localStorage.getItem('pokemmo-wiki-teams')||'{}')}catch(e){return {}}}
 function refreshSaved(){const data=savedTeams(),sel=root.querySelector('#tb-saved-list'),current=sel.value;sel.innerHTML='<option value="">Gespeicherte Teams …</option>'+Object.keys(data).map(k=>`<option value="${esc(k)}">${esc(k)}</option>`).join('');if(data[current])sel.value=current;}
 refreshSaved();
 root.querySelector('#tb-save').onclick=()=>{const data=savedTeams();data[teamName]=teamData();localStorage.setItem('pokemmo-wiki-teams',JSON.stringify(data));refreshSaved();root.querySelector('#tb-saved-list').value=teamName;alert('Team wurde lokal in diesem Browser gespeichert.');};
 root.querySelector('#tb-load').onclick=()=>{try{const d=savedTeams()[root.querySelector('#tb-saved-list').value];if(!d)throw 0;teamName=d.name||'Mein PokeMMO-Team';team=Array.from({length:6},(_,i)=>({...defaults(),...(d.pokemon?.[i]||{})}));root.querySelector('#tb-team-name').value=teamName;paint();}catch(e){alert('Bitte wähle ein gespeichertes Team aus.');}};
 root.querySelector('#tb-import').onclick=()=>{const imported=parseShowdown(root.querySelector('#tb-import-text').value);if(!imported.length){alert('Es wurden keine passenden Pokémon erkannt. Bitte prüfe die deutschen Pokémon-Namen im Showdown-Text.');return;}team=Array.from({length:6},(_,i)=>imported[i]||defaults());paint();alert(imported.length+' Pokémon importiert.');};
 root.querySelector('#tb-export-showdown').onclick=()=>download('pokeMMO-team.txt',showdownText());

 root.querySelector('#tb-download-html').onclick=()=>download('pokeMMO-team.html',htmlOverview(),'text/html;charset=utf-8');
 root.querySelector('#tb-download-js').onclick=()=>download('mein-team.js',embedModule(),'text/javascript;charset=utf-8');
 root.querySelector('#tb-download-json').onclick=()=>download((teamName.trim()||'PokeMMO-Team').replace(/[^a-z0-9_-]+/gi,'-')+'.json',JSON.stringify(teamData(),null,2),'application/json');
 const uploadInput=root.querySelector('#tb-upload-file');
 root.querySelector('#tb-upload-trigger').onclick=()=>uploadInput.click();
 uploadInput.addEventListener('change',async()=>{
  const file=uploadInput.files?.[0];if(!file)return;
  try{
   const imported=JSON.parse(await file.text());
   if(!imported||!Array.isArray(imported.pokemon)||imported.pokemon.length>6)throw new Error('Ungültiges Teamformat');
   teamName=String(imported.name||'Mein PokeMMO-Team');
   team=Array.from({length:6},(_,i)=>{const src=imported.pokemon[i]||{};const base=defaults();return {...base,...src,ivs:{...base.ivs,...(src.ivs||{})},evs:{...base.evs,...(src.evs||{})},moves:Array.isArray(src.moves)?[...src.moves,'','','',''].slice(0,4):base.moves};});
   root.querySelector('#tb-team-name').value=teamName;paint();alert('Team wurde erfolgreich geladen.');
  }catch(err){alert('Die ausgewählte Datei enthält kein gültiges Team.');}
  uploadInput.value='';
 });
 paint();
}
window.TeamBuilderModule={render};
})();