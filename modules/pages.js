(function(){
const pages={
"erklaerung":{eyebrow:"PokeMMO · Grundlagen",title:"Was ist PokeMMO?"
,intro:"Ein erster Überblick für neue Spielerinnen und Spieler.",
body:`<style>
.pokemmo-intro-layout{display:flex;align-items:center;gap:28px}
.pokemmo-intro-text{flex:1;min-width:0}
.pokemmo-logo-slot{flex:0 0 800px;display:flex;align-items:center;justify-content:center}
.pokemmo-logo-slot img{display:block;width:200%;max-width:430px;height:auto;object-fit:contain}
@media(max-width:800px){.pokemmo-intro-layout{flex-direction:column;align-items:stretch}.pokemmo-logo-slot{flex-basis:auto;align-self:center;width:min(200%,420px)}}
</style>
<section class="hero pokemmo-intro-layout">
<div class="pokemmo-intro-text">
<h2>Pokémon gemeinsam erleben</h2>
<p>Wenn du PokeMMO startest, betrittst du eine kostenlose, von der Community getragene Online‑Welt, die mehrere klassische Pokémon‑Regionen zu einem einzigen, lebendigen MMO verbindet. Du spielst nicht mehr allein – überall begegnest du anderen Trainern, kannst mit ihnen handeln, kämpfen oder dich zu Gruppen zusammenschließen. Gleichzeitig bleibt der vertraute Charme der alten Spiele vollständig erhalten: dieselben Regionen, dieselben Geschichten, dieselben Pokémon – nur ergänzt durch moderne MMO‑Mechaniken, die dein Abenteuer strategischer, anspruchsvoller und langfristiger machen.</p>
<br>
<p>Schon nach kurzer Zeit wirst du merken, dass PokeMMO weit mehr ist als ein nostalgischer Mix aus alten Pokémon‑Titeln. Die Trainer, denen du begegnest, sind stärker, die Level‑Begrenzungen strenger, dein Geld wertvoller und deine Entscheidungen bedeutsamer. Die Story einer Region ist nicht einfach ein Durchlauf bis zu den Top Vier – sie ist dein Trainingsgelände, auf dem du ein stabiles Fundament für deinen gesamten Account aufbaust.</p>
<br>
<p>Viele erfahrene Spieler und Einsteiger‑Guides betonen genau das: PokeMMO ist herausfordernder als ein klassisches Einzelspieler‑Pokémon. Deshalb ist es wichtig, dass du von Anfang an einen klaren Plan hast und dir solide Grundlagen schaffst. Wenn du das tust, wirst du schnell merken, wie viel Tiefe, Freiheit und Langzeitmotivation dieses Spiel dir bietet.</p>
</div>
<div class="pokemmo-logo-slot"><img src="images/pokemmo-logo.png" alt="PokeMMO-Logo"></div>
</section><div class="info-grid"><article class="info-card">

<div class="big">🌍</div><h3>Mehrere Regionen</h3><p>
Erkunde bekannte Regionen und arbeite dich durch Arenen und Story-Aufgaben von Kanto, Johto, Hoenn, Sinnoh und Einall.</p></article><article class="info-card">

<div class="big">🤝</div><h3>Online-Community</h3><p>Triff andere Trainer, tausche Pokémon und schließe dich unserer Community an.</p></article><article class="info-card">

<div class="big">📘</div><h3>Community-Wiki</h3><p>Dieses Wiki sammelt alle nützlichen Informationen und Guides, die dich unterstützen, deinen Fortschritt in PokeMMO erfolgreich zu steigern.</p></article></div><div class="notice">Hinweis: PokeMMO ist ein inoffizielles Fanprojekt. Nutze ausschließlich eigene, legal beschaffte Spieldateien und beachte die offiziellen Nutzungsbedingungen.</div>`},

"was-braucht-man":{eyebrow:"PokeMMO · Einstieg",title:"Was braucht man?",intro:"Eine einfache Checkliste für den Start.",body:`<section class="hero">
<h2>Das brauchst du zum Spielen</h2>
<p>Die genauen Anforderungen können sich ändern. Prüfe hier die aktuellen Installationshinweise, oder auf der offiziellen <a href="https://pokemmo.com/de/">PokeMMO-Website</a>.</p></section>

<div class="info-grid"><article class="info-card"><div class="big">💻</div><h3>Ein kompatibles Gerät</h3>
<p>Ein unterstützter Client für Windows, macOS, Linux oder mobile Endgeräte ist erforderlich. Unterstützte Geräte sind unter anderem:
<br>
<br>
<a href="https://pokemmo.com/de/downloads/windows/">Windows</a> (Windows 7, 8, 10, 11)
<br>
<a href="https://pokemmo.com/de/downloads/mac/">macOS‑Geräte</a>
<br>
<a href="https://pokemmo.com/de/downloads/ios/">iOS‑Geräte</a>
<br>
<a href="https://pokemmo.com/de/downloads/linux/">Linux‑Systeme</a> (verschiedene Distributionen)
<br>
<a href="https://pokemmo.com/de/downloads/android/">Android</a>

</article><article class="info-card"><div class="big">📁</div><h3>PokeMMO & Benötigte ROM-Dateien</h3>
<p>Damit du PokeMMO spielen kannst, benötigst du nicht nur die PokeMMO Anwendung, sondern auch die entsprechenden ROM's der Editionen. In diesem Wiki wird dir kein Hinweis gegeben, wo diese zu finden sind. Grundsätzlich gilt, dass du diese ROM's selber besitzt.
<br>
<br>
 Hier findest du die möglichen Editionen, die in PokeMMO spielbar sind:</p>

<!-- Start der Cover-Liste -->
<div style="display: flex; flex-direction: column; gap: 12px; margin-top: 15px;">

  <div style="display: flex; align-items: center; gap: 15px;">
    <img src="images/cover/feuerrot.jpg" alt="Feuerrot" style="width: 45px; height: auto; object-fit: contain; border-radius: 4px;">
    <span style="font-weight: 500;">Pokémon Feuerrote Edition (optional)</span>
  </div>

  <div style="display: flex; align-items: center; gap: 15px;">
    <img src="images/cover/HeartGold.jpg" alt="HeartGold" style="width: 45px; height: auto; object-fit: contain; border-radius: 4px;">
    <span style="font-weight: 500;">Pokémon HeartGold Edition (optional)</span>
  </div>

  <div style="display: flex; align-items: center; gap: 15px;">
    <img src="images/cover/smaragd.jpg" alt="Smaragd" style="width: 45px; height: auto; object-fit: contain; border-radius: 4px;">
    <span style="font-weight: 500;">Pokémon Smaragd Edition (optional)</span>
  </div>

  <div style="display: flex; align-items: center; gap: 15px;">
    <img src="images/cover/platin.jpg" alt="Platin" style="width: 45px; height: auto; object-fit: contain; border-radius: 4px;">
    <span style="font-weight: 500;">Pokémon Platin Edition (optional)</span>
  </div>

  <div style="display: flex; align-items: center; gap: 15px;">
    <img src="images/cover/schwarz.jpg" alt="Schwarz" style="width: 45px; height: auto; object-fit: contain; border-radius: 4px;">
    <span style="font-weight: 500;">Pokémon Schwarze Edition (zwingend benötigt)</span>
  </div>

</div>
<!-- Ende der Cover-Liste -->

</article>
<article class="info-card"><div class="big">👤</div><h3>Ohne Konto geht's nicht</h3><p>Ein PokeMMO-Konto und eine Internetverbindung für die Onlinewelt. Hier findest du den <a href="https://pokemmo.com/de/account/">Link</a> zur Registrierung. 
<br>
<br>
Damit du und deine Daten sicher sind, empfehle ich dir Accountdaten anzulegen, die du sonst nicht verwendest. Nutze starke Passwörter, oder sogar ggf. eine andere E-Mail Adresse zum spielen.
</p></article></div><p class="notice">Installationsseite: <a href="https://pokemmo.com/" target="_blank" rel="noopener" style="color:var(--accent)">pokemmo.com</a>. Bitte keine ROM-Dateien aus unbekannten Quellen herunterladen.</p>`},


"zucht":{eyebrow:"Guide · Zucht",title:"Zucht erklärt",intro:"Die Grundlagen der Pokémon-Zucht in PokeMMO – von Eltern-Pokémon bis zu gezielt vererbten Statuswerten.",body:`<section class="hero"><h2>Wie funktioniert Zucht?</h2><p>Bei der Zucht werden zwei kompatible Pokémon abgegeben, um ein Ei zu erhalten. In PokeMMO werden die Eltern dabei verbraucht. Plane die Zucht deshalb vorher sorgfältig und prüfe insbesondere Geschlecht, Zuchtgruppe, Wesen, IVs und gewünschte Attacken.</p></section><div class="info-grid"><article class="info-card"><div class="big">🥚</div><h3>Kompatible Eltern</h3><p>In der Regel müssen die Pokémon unterschiedlichen Geschlechts sein und mindestens eine gemeinsame Zuchtgruppe besitzen. Ditto kann mit vielen zuchtfähigen Pokémon als Partner verwendet werden; Pokémon aus der nicht zuchtfähigen Ei-Gruppe können nicht regulär gezüchtet werden.</p></article><article class="info-card"><div class="big">📊</div><h3>IVs vererben</h3><p>IVs sind individuelle Werte von 0 bis 31. Mit passenden Halteitems lassen sich ausgewählte IVs gezielt an das Ei weitergeben. Die Items kosten Geld – kalkuliere daher vorher, welche Werte du wirklich brauchst.</p></article><article class="info-card"><div class="big">🌿</div><h3>Wesen und Fähigkeiten</h3><p>Das gewünschte Wesen kann mit einem passenden Item gezielt vererbt werden. Fähigkeiten und Attacken sollten vor dem Zuchtvorgang geprüft werden, da die Vererbung von den Spielregeln und den beteiligten Pokémon abhängt.</p></article></div><h2>Vor jeder Zucht prüfen</h2><ul><li>Welche Zuchtgruppe(n) hat jedes Eltern-Pokémon?</li><li>Welche IVs sollen beim Nachwuchs garantiert sein?</li><li>Welches Wesen und welche Fähigkeit werden benötigt?</li><li>Welche Attacken müssen über Zucht vererbt werden?</li><li>Wie hoch sind die Kosten für Zuchtitems und Eltern-Pokémon?</li></ul><p class="notice">Wichtig: Die Zuchtmechanik und Itemkosten können sich ändern. Prüfe die Angaben im Spiel und nutze den Rechner als Planungshilfe.</p>`},
"zucht-erklaert":{eyebrow:"Guide · Zucht",title:"Zucht erklärt",intro:"Schritt für Schritt zu einem gezielt gezüchteten Pokémon.",body:`<section class="hero"><h2>Die Zucht planen statt raten</h2><p>Definiere zuerst das Ziel: Welche Statuswerte sollen hohe IVs haben, welches Wesen ist sinnvoll und welche Attacken werden gebraucht? Suche danach passende Eltern und kontrolliere ihre Zuchtgruppen, bevor du Items ausgibst.</p></section><h2>Der Ablauf</h2><ol><li><strong>Ziel festlegen:</strong> Entscheide dich für Wesen, Fähigkeit, gewünschte IVs und gegebenenfalls Zuchtattacken.</li><li><strong>Eltern auswählen:</strong> Prüfe Geschlecht und Zuchtgruppen. Ein gemeinsamer Zuchtgruppen-Eintrag ist entscheidend.</li><li><strong>Vererbung planen:</strong> Weise passende Halteitems den Eltern zu, um bestimmte IVs oder das Wesen zu vererben.</li><li><strong>Kosten vergleichen:</strong> Berücksichtige die Preise der Items und gegebenenfalls den Kauf geeigneter Eltern.</li><li><strong>Vor dem Bestätigen kontrollieren:</strong> In PokeMMO werden die Eltern bei der Zucht verbraucht. Vergewissere dich, dass du die richtigen Pokémon verwendest.</li></ol><h2>Begriffe kurz erklärt</h2><ul><li><strong>IV:</strong> Individueller Statuswert von 0 bis 31 je Statuswert.</li><li><strong>Wesen:</strong> Beeinflusst üblicherweise einen Statuswert positiv und einen anderen negativ.</li><li><strong>Zuchtgruppe:</strong> Kategorie, die bestimmt, welche Pokémon miteinander gezüchtet werden können.</li><li><strong>Halteitem:</strong> Kann die Vererbung eines bestimmten Merkmals beeinflussen.</li></ul><p class="notice">Tipp: Nutze den <a href="https://pokemmohub.com/tools/breeding/" target="_blank" rel="noopener">PokeMMO Hub Zucht-Rechner</a>, um Zuchtwege, IVs und voraussichtliche Kosten vorab zu vergleichen.</p>`},
"zucht-eingruppen":{eyebrow:"Guide · Zucht",title:"Zucht – Ei-Gruppen",intro:"Übersicht aller Ei-Gruppen mit Suchfunktion für kompatible Pokémon.",body:`
<style>
.egg-group-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:12px;margin:18px 0}.egg-group-card{text-align:center;padding:16px;width:100%;color:inherit;cursor:pointer;border:1px solid var(--border);border-radius:12px;background:var(--surface);font:inherit}.egg-group-card:hover{border-color:var(--accent);transform:translateY(-2px)}.egg-group-card .big{font-size:25px}.egg-search-hints{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0}.egg-suggestion{padding:8px 12px;border:1px solid var(--border);border-radius:9px;background:var(--surface);color:inherit;cursor:pointer}.egg-suggestion:hover{border-color:var(--accent)}.egg-results-wrap{overflow-x:auto}.egg-results{width:100%;border-collapse:collapse;margin-top:14px}.egg-results th,.egg-results td{padding:10px;text-align:left;border-bottom:1px solid var(--border)}.egg-results th{background:var(--surface)}
</style>
<section class="hero"><h2>Alle Ei-Gruppen auf einen Blick</h2><p>Pokémon können miteinander gezüchtet werden, wenn sie mindestens eine gemeinsame Ei-Gruppe besitzen und die übrigen Zuchtbedingungen erfüllen. Wähle unten dein Wunsch-Pokémon, um kompatible Partner zu finden.</p></section>
<div id="egg-group-overview" class="egg-group-grid"></div>
<section class="breed-panel"><h2>Kompatible Pokémon finden</h2><label for="egg-pokemon-search"><strong>Mein gewünschtes Pokémon</strong></label><input id="egg-pokemon-search" type="search" autocomplete="off" placeholder="Pokémon suchen, z. B. Pikachu …" style="display:block;width:100%;max-width:520px;padding:12px;margin:8px 0;border:1px solid var(--border);border-radius:10px;background:var(--background);color:inherit"><div id="egg-search-hints" class="egg-search-hints"></div><div id="egg-compatible-results"><p class="notice">Gib einen Pokémon-Namen ein und wähle ihn aus.</p></div></section>
<p class="notice">Die Übersicht zeigt Pokémon mit mindestens einer gemeinsamen Ei-Gruppe. Geschlecht, Zuchtfähigkeit und Sonderregeln (z. B. Ditto oder „Unentdeckt“) müssen zusätzlich berücksichtigt werden.</p>`},
"zucht-rechner":{eyebrow:"Guide · Zucht",title:"Zucht-Rechner",intro:"Ein direkt in die Wiki integrierter Planer: Wähle Ziel-IVs, Wesen und Preise, um eine grobe Zuchtplanung samt Kosten und Zuchtschritten zu erhalten.",body:`<section class="hero"><h2>Interaktiver Zuchtplaner</h2><p>Dieser Rechner bildet die Kernidee des PokeMMO-Hub-Rechners nach: gewünschte 31er-IVs auswählen, optionale Wesenvererbung berücksichtigen und einen groben Bedarf an Eltern, Zuchtvorgängen und PokéYen schätzen. Die Kosten sind deine eigenen Eingaben – keine Live-GTL-Preise.</p></section>
<style>.breed-wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin:18px 0}.breed-panel{border:1px solid var(--border, #4444);border-radius:14px;padding:16px;background:var(--card, transparent)}.breed-panel h3{margin-top:0}.breed-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:16px 0}.breed-stat{padding:14px;border:1px solid var(--border,#4444);border-radius:12px}.breed-stat strong{display:block;font-size:1.35rem;margin-top:5px}.breed-ivs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.breed-ivs label,.breed-check{display:flex;gap:8px;align-items:center;padding:8px;border-radius:8px;background:var(--surface, #8881)}.breed-fields{display:grid;grid-template-columns:1fr 120px;gap:9px;align-items:center}.breed-fields input,.breed-fields select{width:100%;min-width:0;padding:9px;border:1px solid var(--border,#8885);border-radius:8px;background:var(--background,transparent);color:inherit}.breed-action{padding:10px 16px;border:0;border-radius:9px;background:var(--accent);color:white;font-weight:700;cursor:pointer}.breed-tree{display:flex;flex-wrap:wrap;gap:8px}.breed-node{border:1px solid var(--border,#8885);border-radius:10px;padding:10px 12px;min-width:120px}.breed-node small{display:block;opacity:.75;margin-top:4px}.breed-note{font-size:.92rem;opacity:.85}.breed-progress{height:8px;border-radius:99px;background:#8883;overflow:hidden}.breed-progress span{display:block;height:100%;background:var(--accent);width:0%}@media(max-width:480px){.breed-fields{grid-template-columns:1fr}.breed-ivs{grid-template-columns:1fr 1fr}}</style>
<div class="breed-wrap"><section class="breed-panel"><h3>1. Ziel-IVs auswählen</h3><p class="breed-note">Aktiviere jeden Statuswert, der am Ende 31 haben soll.</p><div class="breed-ivs"><label><input type="checkbox" class="breed-iv" value="KP"> KP (HP)</label><label><input type="checkbox" class="breed-iv" value="Angriff"> Angriff</label><label><input type="checkbox" class="breed-iv" value="Verteidigung"> Verteidigung</label><label><input type="checkbox" class="breed-iv" value="Sp.-Angriff"> Sp.-Angriff</label><label><input type="checkbox" class="breed-iv" value="Sp.-Verteidigung"> Sp.-Verteidigung</label><label><input type="checkbox" class="breed-iv" value="Initiative"> Initiative</label></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" class="breed-action" data-preset="phys">5x31 physisch</button><button type="button" class="breed-action" data-preset="special">5x31 speziell</button><button type="button" class="breed-action" data-preset="six">6x31</button><button type="button" class="breed-action" data-preset="clear" style="background:var(--surface,#7774);color:inherit">Zurücksetzen</button></div></section>
<section class="breed-panel"><h3>2. Optionen</h3><div class="breed-fields"><label for="breed-nature">Wesen gezielt vererben</label><select id="breed-nature"><option value="0">Nein</option><option value="1">Ja (Ewigstein)</option></select><label for="breed-ditto">Ditto einplanen</label><select id="breed-ditto"><option value="0">Nein</option><option value="1">Ja</option></select><label for="breed-ratio">Geschlechterverhältnis</label><select id="breed-ratio"><option value="5000">50 % / 50 % · 5.000 ₽</option><option value="10000">75 % / 25 % · 10.000 ₽</option><option value="25000">87,5 % / 12,5 % · 25.000 ₽</option></select></div><p class="breed-note">Die Geschlechtswahl ist als optionale Pauschale eingerechnet. Wähle sie nur, wenn sie für dein Ziel relevant ist.</p></section>
<section class="breed-panel"><h3>3. Deine Marktpreise (PokéYen)</h3><div class="breed-fields"><label for="breed-price1">Pokémon mit 1x31</label><input id="breed-price1" type="number" min="0" value="10000"><label for="breed-price-nature">1x31 mit gewünschtem Wesen</label><input id="breed-price-nature" type="number" min="0" value="15000"><label for="breed-price-ditto">1x31 Ditto</label><input id="breed-price-ditto" type="number" min="0" value="25000"><label for="breed-brace">Zuchtitem / Machtitem</label><input id="breed-brace" type="number" min="0" value="10000"><label for="breed-everstone">Ewigstein</label><input id="breed-everstone" type="number" min="0" value="5000"></div><p class="breed-note">Passe die Beispielpreise an deine aktuellen GTL-Preise und deinen Bestand an.</p></section></div>
<button type="button" id="breed-calculate" class="breed-action">Zuchtplan berechnen</button><div id="breed-results" aria-live="polite"><p class="notice">Wähle die gewünschten IVs und klicke auf „Zuchtplan berechnen“.</p></div>
<h2>So liest du das Ergebnis</h2><ul><li><strong>Basis-Pokémon:</strong> grobe Schätzung der 1x31-Eltern, die für den geplanten Aufbau benötigt werden.</li><li><strong>Zuchtvorgänge:</strong> vereinfachte Baum-Schätzung; jeder Zuchtvorgang verbraucht beide Eltern.</li><li><strong>Kostenschätzung:</strong> basiert auf deinen eingegebenen Preisen und ist kein Angebot oder Live-Marktdaten.</li><li><strong>Zuchtbaum:</strong> visualisiert eine vereinfachte Zusammenführung der gewünschten IVs. Die konkrete optimale Elternwahl hängt von Geschlecht, Zuchtgruppen, vorhandenen Pokémon und Preisen ab.</li></ul><p class="notice">Hinweis: Dies ist eine eigenständige, vereinfachte Nachbildung der Planungsfunktionen und kein exakter Klon des PokeMMO-Hub-Algorithmus. Sie berücksichtigt nicht automatisch alle Pokémon-spezifischen Zuchtgruppen, den kompletten Bestand oder Live-GTL-Preise. Die Eltern werden in PokeMMO bei der Zucht verbraucht. <a href="https://pokemmohub.com/tools/breeding/" target="_blank" rel="noopener">Originalrechner zum Gegenprüfen öffnen ↗</a>.</p>`},




};
function placeholder(title,description){return {eyebrow:"Weitere Inhalte",title,intro:description,body:`<div class="placeholder"><strong>${title}</strong><p>${description}</p><p style="margin-top:12px">Du kannst den Inhalt später direkt in <code>modules/pages.js</code> ergänzen.</p></div>`};}
function render(root,key){
 const guideRoutes={
  "geld-verdienen":"geldVerdienen",
  "boss-fights":"bossFights",
  "arena-rerun":"arenaRerun",
  "normale-raids":"normaleRaids",
  "event-raids":"eventRaids"
 };
 if(guideRoutes[key]){
  const guide=window.GuideModules&&window.GuideModules[guideRoutes[key]];
  if(guide&&typeof guide.render==="function"){guide.render(root);return;}
 }
 if(key==="raids"){
  root.innerHTML='<div class="eyebrow">Guides</div><h1 class="page-title">Raids</h1><p class="page-intro">Wähle in der Navigation zwischen normalen Raids und zeitlich begrenzten Event-Raids.</p><section class="hero"><h2>Raid-Übersicht</h2><p>Die Raid-Inhalte sind in reguläre Begegnungen und Event-Raids unterteilt. Öffne einen der beiden Unterpunkte, um die jeweilige Vorbereitung und Datenübersicht aufzurufen.</p></section><div class="info-grid"><article class="info-card"><h3>Normale Raids</h3><p>Reguläre Raid-Begegnungen, Teamrollen und Vorbereitung.</p></article><article class="info-card"><h3>Event-Raids</h3><p>Zeitlich begrenzte Begegnungen und besondere Event-Regeln.</p></article></div>';
  return;
 }
 if(["kanto","johto","hoenn","sinnoh","einall"].includes(key)){window.RegionModule.render(root,key,id=>window.openPokemonFromRegion&&window.openPokemonFromRegion(id,key));return;}
 const page=pages[key]||pages.erklaerung;
 root.innerHTML=`<div class="eyebrow">${page.eyebrow}</div><h1 class="page-title">${page.title}</h1><p class="page-intro">${page.intro}</p>${page.body}<div class="footer">PokeMMO Community-Wiki · Lokal bereitgestellt</div>`;
 if(key==="zucht-rechner") initBreedingCalculator(root);
 if(key==="zucht-eingruppen") initEggGroups(root);
}
function initEggGroups(root){
 const dex=window.pokedexDaten||{};
 const entries=Object.entries(dex).map(([id,p])=>({id:String(id).padStart(3,'0'),name:p.name||'Unbekannt',groups:Array.isArray(p.eggGroups)?p.eggGroups:[]})).filter(p=>p.groups.length);
 const names={monster:'Monster', 'wasser a':'Wasser 1','wasser b':'Wasser 2','wasser c':'Wasser 3',käfer:'Käfer',flug:'Flug',feld:'Feld',fee:'Fee',pflanze:'Pflanze',humanotyp:'Humanähnlich',mineral:'Mineral',chaos:'Chaos',drache:'Drache',ditto:'Ditto',geschlechtslos:'Geschlechtslos', 'kann sich nicht fortpflanzen':'Nicht zuchtfähig'};
 const label=g=>names[String(g).toLowerCase()]||String(g);const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const groups=[...new Set(entries.flatMap(p=>p.groups))].sort((a,b)=>label(a).localeCompare(label(b),'de'));
 root.querySelector('#egg-group-overview').innerHTML=groups.map(g=>'<button type="button" class="egg-group-card" data-group="'+safe(g)+'"><div class="big">🥚</div><h3>'+safe(label(g))+'</h3><p>'+entries.filter(p=>p.groups.includes(g)).length+' Pokémon</p><small>Pokémon dieser Gruppe ansehen →</small></button>').join('');
 root.querySelectorAll('.egg-group-card[data-group]').forEach(card=>card.addEventListener('click',()=>showEggGroupDetail(card.dataset.group)));
 function showEggGroupDetail(group){
  const members=entries.filter(p=>p.groups.includes(group)).sort((a,b)=>a.name.localeCompare(b.name,'de'));
  const rows=members.map(p=>'<tr><td><img src="sprites/'+p.id+'.gif" alt="" style="width:42px;height:42px;object-fit:contain;vertical-align:middle;margin-right:8px" onerror="this.style.display=\'none\'">'+safe(p.name)+'</td><td>'+safe(p.groups.map(label).join(', '))+'</td><td><button type="button" class="egg-suggestion" data-pokemon="'+p.id+'">Kompatible Partner</button></td></tr>').join('');
  const overview=root.querySelector('#egg-group-overview'), search=root.querySelector('.breed-panel'), note=root.querySelector('.notice');
  overview.innerHTML='<section class="hero" style="grid-column:1/-1"><button type="button" class="egg-suggestion" id="egg-group-back">← Zurück zur Ei-Gruppen-Übersicht</button><h2>🥚 Ei-Gruppe: '+safe(label(group))+'</h2><p>'+members.length+' Pokémon gehören zu dieser Ei-Gruppe.</p></section><div class="egg-results-wrap" style="grid-column:1/-1"><table class="egg-results"><thead><tr><th>Pokémon</th><th>Ei-Gruppe(n)</th><th>Aktion</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
  if(search) search.style.display='none'; if(note) note.style.display='none';
  root.querySelector('#egg-group-back').addEventListener('click',()=>{overview.innerHTML='';if(search)search.style.display='';if(note)note.style.display='';initEggGroups(root)});
  overview.querySelectorAll('[data-pokemon]').forEach(btn=>btn.addEventListener('click',()=>{const poke=entries.find(x=>x.id===btn.dataset.pokemon);if(poke){if(search)search.style.display='';if(note)note.style.display='';overview.innerHTML='';initEggGroups(root);const field=root.querySelector('#egg-pokemon-search');field.value=poke.name;field.dispatchEvent(new Event('input'));const suggestion=Array.from(root.querySelectorAll('.egg-suggestion')).find(x=>x.textContent===poke.name);if(suggestion)suggestion.click();}}));
 }
 const input=root.querySelector('#egg-pokemon-search'),hints=root.querySelector('#egg-search-hints'),out=root.querySelector('#egg-compatible-results');
 function choose(p){input.value=p.name;hints.innerHTML='';const nonBreed='kann sich nicht fortpflanzen';const isDitto=x=>x.groups.includes('ditto');const matches=entries.filter(q=>{if(q.id===p.id||q.groups.includes(nonBreed))return false;if(isDitto(p))return !isDitto(q);if(isDitto(q))return true;if(p.groups.includes('geschlechtslos')||q.groups.includes('geschlechtslos'))return false;return q.groups.some(g=>p.groups.includes(g)&&g!=='geschlechtslos'&&g!==nonBreed)}).sort((a,b)=>a.name.localeCompare(b.name,'de'));out.innerHTML='<p class="notice"><strong>'+safe(p.name)+'</strong> · Ei-Gruppe(n): '+safe(p.groups.map(label).join(', '))+' · '+matches.length+' mögliche Partner</p>'+(matches.length?'<div class="egg-results-wrap"><table class="egg-results"><thead><tr><th>Pokémon</th><th>Ei-Gruppe(n)</th><th>Gemeinsame Gruppe(n)</th></tr></thead><tbody>'+matches.map(q=>'<tr><td><img src="sprites/'+q.id+'.gif" alt="" style="width:36px;height:36px;object-fit:contain;vertical-align:middle;margin-right:7px">'+safe(q.name)+'</td><td>'+safe(q.groups.map(label).join(', '))+'</td><td><strong>'+safe(q.groups.filter(g=>p.groups.includes(g)).map(label).join(', '))+'</strong></td></tr>').join('')+'</tbody></table></div>':'<p>Keine kompatiblen Partner gefunden.</p>')}
 input.addEventListener('input',()=>{const q=input.value.trim().toLocaleLowerCase('de');if(!q){hints.innerHTML='';return}const found=entries.filter(p=>p.name.toLocaleLowerCase('de').includes(q)).slice(0,12);hints.innerHTML=found.map(p=>'<button type="button" class="egg-suggestion" data-id="'+p.id+'">'+safe(p.name)+'</button>').join('')||'<small>Kein Pokémon gefunden.</small>';hints.querySelectorAll('[data-id]').forEach(b=>b.addEventListener('click',()=>{const p=entries.find(x=>x.id===b.dataset.id);if(p)choose(p)}))});
}

function initBreedingCalculator(root){
 const $=sel=>root.querySelector(sel); const all=sel=>Array.from(root.querySelectorAll(sel));
 const presets={phys:["Angriff","Verteidigung","Sp.-Verteidigung","Initiative","KP"],special:["KP","Verteidigung","Sp.-Angriff","Sp.-Verteidigung","Initiative"],six:["KP","Angriff","Verteidigung","Sp.-Angriff","Sp.-Verteidigung","Initiative"]};
 all('[data-preset]').forEach(btn=>btn.addEventListener('click',()=>{const p=btn.dataset.preset;all('.breed-iv').forEach(cb=>cb.checked=(presets[p]||[]).includes(cb.value));}));
 $('#breed-calculate').addEventListener('click',()=>{
  const selected=all('.breed-iv:checked').map(x=>x.value), n=selected.length, nature=$('#breed-nature').value==='1', ditto=$('#breed-ditto').value==='1';
  const num=id=>Math.max(0,Number($('#'+id).value)||0); const baseParents=n===0?0:(n===1?2:Math.pow(2,n-1)); const breeds=n===0?0:baseParents-1; const parentCount=baseParents*(nature?2:1);
  const price1=num('breed-price1'), priceNature=num('breed-price-nature'), priceDitto=num('breed-price-ditto'), brace=num('breed-brace'), stone=num('breed-everstone'), gender=num('breed-ratio');
  const pokemonCost=ditto?Math.ceil(parentCount/2)*priceDitto+Math.floor(parentCount/2)*price1:parentCount*price1;
  const itemCost=Math.max(0,breeds*2-2)*brace+(nature?breeds*stone:0)+(n>0?gender:0); const total=pokemonCost+itemCost+(nature?priceNature:0);
  const money=v=>new Intl.NumberFormat('de-DE',{maximumFractionDigits:0}).format(v)+' ₽';
  const stats=n?selected.join(', '):'Keine IVs ausgewählt';
  const levels=[]; if(n>=2){for(let i=2;i<=n;i++)levels.push({count:Math.pow(2,i-1)-1, label:i+' gewünschte 31er-IVs'});}
  $('#breed-results').innerHTML=`<div class="breed-stats"><div class="breed-stat">Ziel<strong>${n}x31</strong><small>${stats}</small></div><div class="breed-stat">Basis-Pokémon<strong>${parentCount}</strong><small>${nature?'inkl. Wesen-Option':'ohne Wesen-Option'}</small></div><div class="breed-stat">Zuchtvorgänge<strong>${breeds*(nature?2:1)}</strong><small>vereinfachte Schätzung</small></div><div class="breed-stat">Geschätzte Kosten<strong>${money(total)}</strong><small>mit deinen Preisangaben</small></div></div><h3>Kostenübersicht</h3><div class="breed-panel"><p>Eltern-Pokémon: <strong>${money(pokemonCost)}</strong></p><p>Zuchtitems und Ewigsteine: <strong>${money(itemCost)}</strong></p><p>Geschlechtswahl (falls benötigt): <strong>${money(n?gender:0)}</strong></p><p>Wesen-Zuschlag / Preisreserve: <strong>${money(nature?priceNature:0)}</strong></p><hr><p><strong>Geschätzte Gesamtsumme: ${money(total)}</strong></p></div><h3>Vereinfachter Zuchtbaum</h3><div class="breed-tree">${(n?selected:[]).map((stat,i)=>`<div class="breed-node"><strong>${stat} · 31</strong><small>${i===0?'Zielwert':`Schritt ${i+1}`}</small></div>`).join('')||'<p>Wähle mindestens einen IV-Wert aus, um den Zuchtbaum zu sehen.</p>'}</div><p class="breed-note">Modellannahme: Der Rechner verwendet eine vereinfachte Verdopplung der benötigten Basis-Eltern je zusätzlichem IV-Ziel. Reale Zuchtwege können je nach Elternbestand, Zuchtgruppe und Preisen deutlich abweichen.</p>`;
 });
}
window.WikiPages={render};
})();