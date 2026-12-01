(function(){
'use strict';
const months=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const birds=[{name:'Zapdos',id:145},{name:'Lavados',id:146},{name:'Arktos',id:144}];
const beasts=[{name:'Entei',id:244},{name:'Suicune',id:245},{name:'Raikou',id:243}];
const rotation=months.map((month,i)=>({month,bird:birds[i%3],beast:beasts[i%3]}));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(root){
 const current=new Date().getMonth();
 root.innerHTML=`<div class="eyebrow">Guides · Legendäre Pokémon</div><h1 class="page-title">Roaming-Legendaries-Kalender</h1><p class="page-intro">Monatsübersicht der roamenden Legendären Pokémon in PokeMMO – mit Kanto-Vogel und Johto-Raubtier.</p>
 <style>
 .rc-current{border-color:var(--accent)!important;box-shadow:0 0 0 1px var(--accent) inset}
 .rc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:12px}
 .rc-month{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:14px;min-width:0}
 .rc-month h2{margin:0 0 12px;font-size:17px;display:flex;justify-content:space-between}
 .rc-mon{display:flex;align-items:center;gap:12px;margin:9px 0;padding:8px;border-radius:10px;background:var(--panel2)}
 .rc-mon img{width:62px;height:62px;object-fit:contain;image-rendering:pixelated}
 .rc-mon small{display:block;color:var(--muted);font-size:11px}
 .rc-info{margin-top:22px}.rc-info details{margin:9px 0}
 .rc-info details>summary{cursor:pointer;font-weight:750;padding:12px 14px;background:var(--panel);border:1px solid var(--border);border-radius:10px}
 .rc-info .region-accordion-content{padding:14px 16px;color:var(--muted)}
 .rc-note{padding:14px;border:1px solid var(--border);border-radius:12px;background:var(--panel);margin:14px 0}
 </style>
 <div class="hero"><h2>Monatsrotation</h2><p>Jeder Monat enthält ein roamendes Legendäres aus Kanto und eines aus Johto. Der aktuell laufende Monat ist hervorgehoben.</p></div>
 <div class="rc-grid">${rotation.map((m,i)=>`<article class="rc-month ${i===current?'rc-current':''}"><h2><span>${String(i+1).padStart(2,'0')} · ${m.month}</span>${i===current?'<span class="eyebrow">Aktuell</span>':''}</h2><div class="rc-mon"><img src="sprites/${m.bird.id}.gif" alt="${m.bird.name}" onerror="this.style.opacity='.25'"><div><small>Kanto · Legendärer Vogel</small><b>${m.bird.name}</b></div></div><div class="rc-mon"><img src="sprites/${m.beast.id}.gif" alt="${m.beast.name}" onerror="this.style.opacity='.25'"><div><small>Johto · Legendäres Raubtier</small><b>${m.beast.name}</b></div></div></article>`).join('')}</div>
 <div class="rc-info"><div class="section-head"><h2>Allgemeine Informationen</h2></div>
 <div class="rc-note"><b>Wie viele Legendäre kann ich pro Monat fangen?</b><p>Du kannst jeden Monat zwei roamende Legendäre fangen: eines aus Johto (die legendären Raubtiere) und eines aus Kanto (die legendären Vögel). Die beiden Regionen sind unabhängig voneinander.</p></div>
 <details><summary>Voraussetzungen und Spawn-Mechanik</summary><div class="region-accordion-content"><ul><li>Für Johto: Ho-Oh-Bosskampf während der Johto-Story besiegen.</li><li>Für Kanto: Alle 8 Orden in Kanto sammeln.</li><li>Sie erscheinen als zufällige Wild-Begegnung (Random Encounter).</li><li>Johto: Außen-Grasflächen in Johto, Safari-Zone ausgenommen. Suicune kann zusätzlich beim Surfen erscheinen.</li><li>Kanto: Außenbereiche in Kanto einschließlich Sevii-Inseln.</li><li>Keine Begegnungen in Höhlen, Wäldern oder beim Angeln.</li><li>Begegnungsrate laut zugrunde liegendem Guide: extrem gering (&lt;0,1%).</li></ul></div></details>
 <details><summary>Was passiert, wenn ich es besiege oder fliehe?</summary><div class="region-accordion-content"><p>Du kannst ihm erneut begegnen. Laut Guide erhöht sich die Spawnchance deutlich, wenn du es bei der ersten Begegnung nicht fängst.</p></div></details>
 <details><summary>Können roamende Legendäre Shiny sein?</summary><div class="region-accordion-content"><p>Ja. Der Shiny-Status wird bei der ersten Begegnung festgelegt und bleibt danach fix. Klassisches Shiny-Hunting durch Resetten ist nicht möglich.</p></div></details>
 <details><summary>Wie viele kann ich fangen?</summary><div class="region-accordion-content"><p>Ein Pokémon pro Charakter, pro Region und pro Monatsrotation. Johto- und Kanto-Legendäre sind unabhängig voneinander. Du kannst nach einer späteren Rotation erneut eines fangen.</p></div></details>
 <details><summary>Muss ich Suicune fangen, um Raikou zu bekommen?</summary><div class="region-accordion-content"><p>Nein. Alle drei legendären Raubtiere sind unabhängig voneinander.</p></div></details>
 <details><summary>Kann ich IVs oder Wesen ändern?</summary><div class="region-accordion-content"><ul><li>Raubtiere: Anpassung über Rainbow Quills.</li><li>Vögel: Anpassung über Elemental Orbs.</li><li>Wesen: Änderung über Nature Herbs.</li></ul></div></details>
 <details><summary>Wie erhalte ich diese Items?</summary><div class="region-accordion-content"><ul><li>Rainbow Quills: Beim Fang eines Raubtiers (20 Stück garantiert); weitere durch Pickup-Fähigkeit in Johto.</li><li>Nature Herbs: Zufällige Drops beim Ernten von Gracidea-Pflanzen.</li><li>Elemental Orbs: Zufällige Drops beim Besiegen wilder Pokémon mit Attacken des passenden Elements.</li></ul></div></details>
 <div class="notice">Hinweis: Die Kalenderrotation und FAQ-Inhalte wurden anhand der verlinkten PokeMMOIndex-Kalenderseite übernommen. Bitte beachte, dass sich Spielmechaniken durch Updates ändern können.</div>
 </div>`;
}
window.RoamingCalendarModule={render};
})();