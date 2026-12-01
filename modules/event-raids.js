(function(){
window.GuideModules = window.GuideModules || {};
const esc = value => String(value == null ? "" : value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "'":"&#39;"}[char]));
const shell = (title, intro, body) => '<div class="eyebrow">Guides</div><h1 class="page-title">' + esc(title) + '</h1><p class="page-intro">' + esc(intro) + '</p>' + body + '<div class="footer">PokeMMO Community-Wiki · Guides</div>';
const sprite=id=>`<img src="sprites/${String(id).padStart(3,"0")}.gif" alt="" loading="lazy" onerror="this.style.display='none'">`;
const halloween=[
["Voltula",596,3,"Vertania-Wald · Kanto","Route 119 · Hoenn"],
["Banette",354,3,"Route 7 · Kanto","Route 123 · Hoenn"],
["Hypno",97,3,"Beerenforst · Kanto","Route 117 · Hoenn"],
["Golgantes",623,3,"Siegesstraße · Kanto","Granithöhle · Hoenn"],
["Cerapendra",545,4,"Eiland 6 · Kanto","Petalburg · Hoenn"],
["Grypheldis",630,4,"Sevii-Canyon · Kanto","Wüstenresort · Einall"],
["Absol",359,4,"Route 10 · Kanto","Route 120 · Hoenn"]
];
function render(root){
const body=`<section class="hero"><h2>Event-Raids sind zeitlich begrenzt</h2><p>Event-Raids verwenden eigene Bosse, Fundorte, Phasen und Belohnungen. Manche Events verlangen mehrere abgeschlossene Raids, bevor eine zusätzliche legendäre Begegnung freigeschaltet wird. Achte auf das offizielle Start- und Enddatum.</p></section>
<h2>Halloween 2026</h2><p>Das Halloween-Event 2026 läuft laut offizieller Ankündigung bis <strong>13. November 2026, 23:59 UTC</strong>. Nicht ausgegebene Event-Währung kann noch bis <strong>16. November 2026, 23:59 UTC</strong> eingelöst werden. Für den Zugang zur Neumondinsel müssen alle sieben Halloween-Raids abgeschlossen werden. Dort wartet der zusätzliche Darkrai-Raid.</p>
<div class="info-grid">${halloween.map(p=>`<article class="info-card"><div class="pokemon-head">${sprite(p[1])}<div><h3>${esc(p[0])}</h3><p class="muted">${p[2]}-Sterne-Raid</p></div></div><p><strong>Beispiel-Fundorte:</strong> ${esc(p[3])}; ${esc(p[4])}. Weitere regionale Fundorte sind im Event-Guide dokumentiert.</p></article>`).join("")}</div>
<div class="info-card"><div class="pokemon-head">${sprite(491)}<div><h3>Darkrai</h3><p class="muted">Zusätzlicher Raid · Neumondinsel</p></div></div><p>Nach Abschluss aller sieben Halloween-Raids wird der Zugang zur Neumondinsel über die Dream Sphere freigeschaltet. Community-Informationen nennen einen 4- und einen 5-Sterne-Darkrai-Raid mit unterschiedlichen Belohnungen. Prüfe die aktive Variante und Belohnungen im Spiel.</p></div>
<h2>Historisches Event: Garados (Lunar New Year 2025)</h2>
<div class="info-card"><div class="pokemon-head">${sprite(130)}<div><h3>Garados · 4 Sterne</h3><p class="muted">Vergangenes Event – nicht als aktuell verfügbar ansehen</p></div></div>
<p>Diese Event-Variante ist vom roten Story-Garados am See des Zorns zu unterscheiden. Community-Strategien dokumentierten Hochmut (Moxie), Verhöhner zu Kampfbeginn, Drachentanz in späteren Phasen und eine Anpassung um etwa die halben KP. Als Attacken wurden Kaskade, Kraftkoloss, Steinhagel und Knirscher genannt.</p>
<ul><li>Garados ist vierfach schwach gegen Elektro und einfach schwach gegen Gestein.</li><li>Stein-Attacken können vor der Anpassungsphase effektiv sein; die genaue Teamstrategie muss die Phasen berücksichtigen.</li><li>Verhöhner und Drachentanz können den Kampf stark beeinflussen. Support und Zugreihenfolge vorher abstimmen.</li></ul></div>
<h2>Event-Checkliste</h2><ul><li>Offizielle Event-Ankündigung auf Start, Ende und Einlösefrist prüfen.</li><li>Alle erforderlichen Raid-Dens in den Regionen ablaufen.</li><li>Boss, Sternestufe und Phasenmechanik nicht mit Story- oder regulären Raid-Varianten verwechseln.</li><li>Belohnungen rechtzeitig einlösen; Event-Währung kann nach Event-Ende eine kürzere Einlösefrist haben.</li></ul>
<p class="notice">Event-Fundorte und Belohnungen können sich ändern. Die sieben Halloween-Bosse und die genannten Fristen beziehen sich auf das Halloween-Event 2026.</p>`;
root.innerHTML=shell("Event-Raids","Saisonale Raid-Inhalte, aktuelle Event-Fristen und historische Sonder-Raids.",body);
}
window.GuideModules.eventRaids={render};
})();