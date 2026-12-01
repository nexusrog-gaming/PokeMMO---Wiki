(function(){
window.GuideModules = window.GuideModules || {};
const esc = value => String(value == null ? "" : value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "'":"&#39;"}[char]));
const shell = (title, intro, body) => '<div class="eyebrow">Guides</div><h1 class="page-title">' + esc(title) + '</h1><p class="page-intro">' + esc(intro) + '</p>' + body + '<div class="footer">PokeMMO Community-Wiki · Guides</div>';
const card=(n,t,d)=>`<article class="info-card"><div class="big">${n}</div><h3>${esc(t)}</h3><p>${d}</p></article>`;
function render(root){
const methods=[
["Mitnahme / Pickup","Passiv beim normalen Spielen","Mitnahme-Pokémon im Team nutzen und nach Kämpfen gefundene Items regelmäßig verkaufen oder selbst verwenden. Die Fundtabellen können je nach Region und Update variieren."],
["Trainer-Rückkämpfe","Einfach planbare Einnahmen","Normale Trainer können nach 6 Stunden erneut kämpfen. Der Cooldown beginnt nach dem Sieg. Für einen erneuten Kampf müssen zusätzlich fünf andere Trainer mit aktivem Rückkampf-Cooldown besiegt worden sein."],
["Beeren anbauen","Planbar, aber zeitgebunden","Beerenfelder regelmäßig pflegen und gefragte Beeren anbauen. Vor dem Pflanzen Marktpreise und Wachstumsdauer vergleichen. Leppabeeren sind wegen ihrer Nutzung interessant, ihr Verkaufspreis schwankt."],
["Arena-Rerun","Guter Yen-Run nach der Story","Nach dem Sieg über die Top Vier der jeweiligen Region sind Arenaleiter-Rückkämpfe verfügbar. Arenaleiter haben 18 Stunden Cooldown; zusätzlich gilt die Fünf-Trainer-Regel."],
["Top-Vier-Rückkämpfe","Fortgeschrittener PvE-Run","Mit einem eingespielten Team können E4-Rückkämpfe eine Einnahmequelle sein. Plane Heilitems, PP und die regionalen Level-Caps ein; Einnahmen hängen von Region, Team und Boni ab."],
["Item-Farming mit Raub","Gezielte Items statt reiner Yen","Mit Fähigkeit Schnüffler/Frisk geeignete wilde Pokémon finden und mit Raub/Thief Items stehlen. Vorher prüfen, ob das gewünschte Pokémon das Item tatsächlich trägt."],
["Alpha-Pokémon fangen","Hoher Aufwand, variable Belohnung","Alpha-Begegnungen können wertvolle Fänge und Items liefern. Fangteam mit Status, Trugschlag und ausreichend Bällen vorbereiten. Nicht jeder Fang erzielt automatisch einen hohen Marktwert."],
["GTL-Handel","Marktkenntnis erforderlich","Unterbewertete Pokémon oder Items kaufen und später verkaufen. Gebühren, Konkurrenz, Nachfrage und gebundenes Kapital berücksichtigen. Preise vor jedem Kauf vergleichen."],
["Zucht","Aufwendig und kapitalintensiv","Gezielt nachgefragte Wesen, Fähigkeiten und IV-Verteilungen züchten. Vor dem Start Kosten für Eltern, Zuchtitems und Gebühren gegen den realistischen Verkaufspreis rechnen."]
];
const body=`<section class="hero"><h2>Von einfachen Methoden bis zum Marktgeschäft</h2><p>Die sinnvollste Methode hängt von deinem Story-Fortschritt, deinem Team, deiner verfügbaren Zeit und den aktuellen GTL-Preisen ab. Starte mit Aktivitäten, die du ohne großes Startkapital erledigen kannst, und investiere erst später in Handel und Zucht.</p></section>
<div class="info-grid">${methods.map((m,i)=>card(i+1,m[0],`<p><strong>Aufwand:</strong> ${esc(m[1])}</p><p>${m[2]}</p>`)).join("")}</div>
<h2>Rückkämpfe: Cooldowns und Voraussetzungen</h2>
<ul><li><strong>Normale Trainer:</strong> 6 Stunden Cooldown.</li><li><strong>Arenaleiter:</strong> 18 Stunden Cooldown; Rückkämpfe werden nach dem Sieg über die Top Vier der jeweiligen Region freigeschaltet.</li><li><strong>Fünf-Trainer-Regel:</strong> Für einen weiteren Rückkampf müssen fünf andere Trainer besiegt werden, deren Rückkampf-Cooldown aktiv ist. Die Top Vier zählen dafür nicht. Die drei Arenaleiter von Orion City zählen als drei einzelne Trainer.</li><li>Der Cooldown startet direkt nach dem gewonnenen Kampf. Bei Arenaleitern gibt es keine eindeutige Bereitschaftsanzeige; sprich sie an, um es zu prüfen.</li></ul>
<h2>Effizienz verbessern</h2>
<ul><li>Vor einem Run Team, Attacken-PP und Heilitems vollständig vorbereiten.</li><li>Ein Münzamulett oder andere Geldboni nur dann einsetzen, wenn die jeweiligen Bedingungen erfüllt sind; Boni und Stapelregeln im Spiel prüfen.</li><li>Bei Beeren, Zucht und GTL immer mit aktuellen Preisen rechnen. Community-Ertragszahlen sind keine Garantie.</li><li>Seit dem Update vom 29. Juli 2026 wurden unter anderem Mitnahme-Fundtabellen in Johto und Sinnoh angepasst. Ältere Listen können veraltet sein.</li></ul>
<p class="notice">Es werden bewusst keine festen Yen-pro-Stunde-Versprechen genannt: Marktpreise, Kampfbelohnungen, Eventregeln und Updates können die Ergebnisse verändern.</p>`;
root.innerHTML=shell("Geld verdienen","Praktische Methoden für PokéYen – vom einfachen Einstieg bis zu fortgeschrittenen Aktivitäten.",body);
}
window.GuideModules.geldVerdienen={render};
})();