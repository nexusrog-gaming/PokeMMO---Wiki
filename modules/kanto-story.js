/* Kanto Story & Tipps – vollständiger Guide. */
(function () {
  "use strict";

  const content = `<style>
.kst-wrap {
  color:var(--text);
}
.kst-wrap h3 {
  font-size:20px;
  margin:24px 0 10px;
  color:var(--text);
}
.kst-wrap h4 {
  margin:0 0 9px;
  font-size:16px;
}
.kst-wrap h5 {
  margin:13px 0 6px;
  font-size:14px;
}
.kst-wrap p {
  margin:0 0 10px;
  line-height:1.6;
}
.kst-starters {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:12px;
  margin:14px 0 18px;
}
.kst-starter {
  display:flex;
  align-items:center;
  gap:12px;
  padding:13px;
  border:1px solid var(--border);
  border-radius:13px;
  background:var(--panel2);
}
.kst-starter img {
  width:78px;
  height:78px;
  object-fit:contain;
  flex-shrink:0;
}
.kst-starter strong {
  display:block;
}
.kst-starter span {
  font-size:12px;
  color:var(--muted);
}
.kst-tip {
  border-left:3px solid var(--accent);
  padding:12px 14px;
  background:rgba(var(--accent-rgb),.08);
  border-radius:0 10px 10px 0;
  margin:12px 0;
}
.kst-steps {
  display:block;
}
.kst-page[hidden] {
  display:none!important;
}
.kst-page {
  display:grid;
  gap:12px;
}
.kst-step {
  position:relative;
  padding:15px 16px 14px 54px;
  border:1px solid var(--border);
  border-radius:13px;
  background:var(--panel2);
}
.kst-step:before {
  content:"";
  position:absolute;
  left:14px;
  top:15px;
  width:27px;
  height:27px;
  border-radius:9px;
  background:var(--accent);
  opacity:.14;
}
.kst-pokemon {
  display:inline-flex;
  vertical-align:middle;
  align-items:center;
  margin:0 2px;
  height:30px;
}
.kst-pokemon img {
  width:40px;
  height:30px;
  object-fit:contain;
}
.kst-pokemon strong {
  display:none!important;
}
.kst-type {
  display:inline-block;
  width:48px;
  height:20px;
  object-fit:contain;
  vertical-align:middle;
  margin:0 2px;
}
.kst-bullet {
  padding-left:22px;
  margin:6px 0 10px;
}
.kst-bullet li {
  margin:6px 0;
  line-height:1.6;
}
.kst-tableline {
  padding:7px 9px;
  border:1px solid var(--border);
  border-radius:7px;
  background:var(--panel);
}
.kst-pagination {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  margin-top:16px;
  padding-top:12px;
  border-top:1px solid var(--border);
}
.kst-pagination button {
  border:1px solid var(--border);
  background:var(--panel2);
  color:var(--text);
  border-radius:9px;
  padding:9px 15px;
  font-weight:700;
  cursor:pointer;
}
.kst-pagination button:disabled {
  opacity:.45;
  cursor:not-allowed;
}
.kst-page-label {
  font-size:12px;
  color:var(--muted);
}
.kst-starters {
  grid-template-columns:1fr;
}
.kst-step {
  padding:13px 12px 13px 45px;
}
.kst-type {
  width:40px;
  height:18px;
}
</style>
<div class="kst-wrap">
  <h3>Der perfekte Start: Die Starter-Wahl</h3>
  <p>Wenn du Alabastia verlässt, stehst du vor der klassischen Wahl: Bisasam, Glumanda oder Schiggy.</p>
  <div class="kst-starters">
    <div class="kst-starter">
      <img src="sprites/001.gif" alt="Bisasam" loading="lazy">
      <div>
        <strong>Bisasam</strong>
        <span>Unsere Empfehlung für den Start</span>
      </div>
    </div>
    <div class="kst-starter">
      <img src="sprites/004.gif" alt="Glumanda" loading="lazy">
      <div>
        <strong>Glumanda</strong>
        <span>Offensiv, aber früher schwieriger</span>
      </div>
    </div>
    <div class="kst-starter">
      <img src="sprites/007.gif" alt="Schiggy" loading="lazy">
      <div>
        <strong>Schiggy</strong>
        <span>Solider Wasser-Starter</span>
      </div>
    </div>
  </div>
  <div class="kst-tip">
    <strong>Unsere klare Empfehlung für PokeMMO Kanto: Bisasam!</strong>
    <ul class="kst-bullet">
      <li>
        <strong>Der strategische Vorteil:</strong> Bisasam ist gegen die ersten beiden Arenen (Rocko und Misty) dank seines Pflanzen-Typs besonders hilfreich.</li>
        <li>
          <strong>Das PokeMMO-Geheimnis:</strong> Bis zum Erhalt des zweiten Ordens kannst du auch den anderen beiden Starter-Pokémon in der Wildnis begegnen.</li>
        </ul>
      </div>
      <h3>Play-Through: Die komplette Kanto-Story</h3>
      <div class="kst-steps">
        <div class="kst-page" data-page="1" >
          <section class="kst-step">
            <h4>1. Schritt: Der Aufbruch in Alabastia</h4>
            <p>Deine Reise beginnt in deinem Zimmer. Gehe nach unten, verlasse das Haus und laufe ins hohe Gras im Norden. Professor Eich hält dich auf und bringt dich in sein Labor. Wähle <span class="kst-pokemon" title="Bisasam">
              <img src="sprites/001.gif" alt="Bisasam" loading="lazy">
            </span> als deinen Starter. Direkt im Anschluss fordert dich dein Rivale heraus. Nutze konsequent Tackle – dank Bisasams guten defensiven Grundwerten solltest du diesen ersten <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> problemlos gewinnen.</p>
          </section>
          <section class="kst-step">
            <h4>2. Schritt: Route 1 &amp; Vertania City</h4>
            <p>Nutze Route 1, um dein <span class="kst-pokemon" title="Bisasam">
              <img src="sprites/001.gif" alt="Bisasam" loading="lazy">
            </span> auf Level 7 oder 8 zu trainieren, damit es Rankenhieb erlernt. In Vertania City angekommen, heilst du dein Team im Pokémon-Center. Gehe in den Supermarkt (Poké-Markt), um Eichs Paket abzuholen. Bringe das Paket zurück zu Eich nach Alabastia. Als Belohnung erhältst du den Pokédex und deine ersten Pokébälle.</p>
          </section>
          <section class="kst-step">
            <h4>3. Schritt: Vorbereitung auf Route 22 (Optional, aber empfohlen)</h4>
            <p>Bevor du nach Norden aufbrichst, gehe in Vertania City nach Westen auf Route 22. Hier wartet dein Rivale zu einem zweiten, deutlich knackigeren <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> auf dich.</p>
            <ul class="kst-bullet">
              <li>Tipp: Fange dir auf Route 1 oder Route 22 ein <span class="kst-pokemon" title="Taubsi">
                <img src="sprites/016.gif" alt="Taubsi" loading="lazy">
              </span> oder <span class="kst-pokemon" title="Rattfratz">
              <img src="sprites/019.gif" alt="Rattfratz" loading="lazy">
            </span>, um <span class="kst-pokemon" title="Bisasam">
            <img src="sprites/001.gif" alt="Bisasam" loading="lazy">
          </span> im <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> unterstützen zu können. Besiege den Rivalen für wichtige EP und Pokédollar.</li>
        </ul>
      </section>
      <section class="kst-step">
        <h4>4. Schritt: Der Vertania-Wald</h4>
        <p>Ziehe nun von Vertania City aus nach Norden auf Route 2. Betrete den Vertania-Wald. Hier wimmelt es von Käfersammlern.</p>
        <ul class="kst-bullet">
          <li>Achtung vor Vergiftungen: Nimm dir unbedingt 2–3 Gegengifte aus dem Markt mit. Die Giftpuder-Attacken der wilden Pokémon können dein Team sonst auf dem Weg mürbe machen.</li>
          <li>Pokémon-Tipp: Wenn du Glück hast, fängst du hier ein <span class="kst-pokemon" title="Pikachu">
            <img src="sprites/025.gif" alt="Pikachu" loading="lazy">
          </span> (selten) oder ein <span class="kst-pokemon" title="Raupy">
          <img src="sprites/010.gif" alt="Raupy" loading="lazy">
        </span>, das sich schnell zu <span class="kst-pokemon" title="Smettbo">
        <img src="sprites/012.gif" alt="Smettbo" loading="lazy">
      </span> entwickelt (lernt früh starke Status-Attacken wie Schlafpuder).</li>
    </ul>
  </section>
  <section class="kst-step">
    <h4>5. Schritt: Ankunft in Marmoria City</h4>
    <p>Sobald du den Wald im Norden verlässt, erreichst du Marmoria City. Heile deine Pokémon aus. Das Level-Cap für den ersten Orden liegt bei Level 20. Wenn dein <span class="kst-pokemon" title="Bisasam">
      <img src="sprites/001.gif" alt="Bisasam" loading="lazy">
    </span> bereits Rankenhieb oder gar Rasierblatt beherrscht, bist du perfekt für die Arena vorbereitet. Rockos <img class="kst-type" src="types/Gestein.png" alt="Gestein" title="Gestein" loading="lazy" onerror="this.style.display='none'">- und <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'">-Pokémon haben gegen deine <img class="kst-type" src="types/Pflanze.png" alt="Pflanze" title="Pflanze" loading="lazy" onerror="this.style.display='none'">-Attacken absolut keine Chance. Fordere Rocko heraus und hole dir deinen ersten Orden!</p>
  </section>
  <section class="kst-step">
    <h4>6. Schritt: Route 3 und der Fang von Glumanda 🔥</h4>
    <p>Nachdem du Rocko besiegt hast, verlässt du Marmoria City nach Osten in Richtung Route 3. Hier warten zahlreiche Trainer auf dich, die perfekte Erfahrungspunkte für dein Team liefern.</p>
    <ul class="kst-bullet">
      <li>Der Starter-Fang (<span class="kst-pokemon" title="Glumanda">
        <img src="sprites/004.gif" alt="Glumanda" loading="lazy">
      </span>): Das erste Highlight der Reise! Im hohen Gras von Route 3 hast du eine sehr geringe Chance, einem wilden <span class="kst-pokemon" title="Glumanda">
      <img src="sprites/004.gif" alt="Glumanda" loading="lazy">
    </span> zu begegnen (Köder - Kauf ab Marmoia City möglich)).</li>
  </ul>
</section>
<section class="kst-step">
  <h4>7. Schritt: Das Pokémon-Center &amp; Vorbereitung auf den Mondberg</h4>
  <p>Am Ende von Route 3 erreichst du ein Pokémon-Center direkt vor dem Eingang zum Mondberg.</p>
  <ul class="kst-bullet">
    <li>Der <span class="kst-pokemon" title="Karpador">
      <img src="sprites/129.gif" alt="Karpador" loading="lazy">
    </span>-Verkäufer: Im Center bietet dir ein Händler ein <span class="kst-pokemon" title="Karpador">
    <img src="sprites/129.gif" alt="Karpador" loading="lazy">
  </span> für 500 Pokédollar an. In PokeMMO ist das ein verlockender Deal, da sich <span class="kst-pokemon" title="Karpador">
  <img src="sprites/129.gif" alt="Karpador" loading="lazy">
</span> auf Level 20 zu <span class="kst-pokemon" title="Garados">
<img src="sprites/130.gif" alt="Garados" loading="lazy">
</span> entwickelt – einem der absolut stärksten Kanto-Story-Pokémon (Zusatz-Tipp: Du kannst es alternativ auch kurz nach der nächsten Arena umsonst mit der Profiangel fischen).</li>
</ul>
</section>
<section class="kst-step">
  <h4>8. Schritt: Die Durchquerung des Mondbergs (Mt. Moon)</h4>
  <p>Der Mondberg ist ein verschachteltes Höhlensystem voller Trainer, Team-Rocket-Rüpel und wilder Pokémon.</p>
  <ul class="kst-bullet">
    <li>Vorbereitung: Kaufe Tränke und vor allem Fluchtseile. <span class="kst-pokemon" title="Smettbo">
      <img src="sprites/012.gif" alt="Smettbo" loading="lazy">
    </span> oder <span class="kst-pokemon" title="Bisasam">
    <img src="sprites/001.gif" alt="Bisasam" loading="lazy">
  </span> sind mit ihren Status-Attacken (Schlafpuder/Giftpuder) extrem nützlich, um wilde Zubats und Kleinsteins zu kontrollieren.</li>
  <li>Das Fossil: Am Ende der Höhle besiegst du einen Nerd und darfst dir ein Fossil aussuchen (Helixfossil für <span class="kst-pokemon" title="Amonitas">
    <img src="sprites/138.gif" alt="Amonitas" loading="lazy">
  </span>, Domfossil für <span class="kst-pokemon" title="Kabuto">
  <img src="sprites/140.gif" alt="Kabuto" loading="lazy">
</span>). Du kannst es viel später auf den Zinnoberinseln wiederbeleben.</li>
<li>Der Ausgang: Verlasse die Höhle auf der anderen Seite, um auf Route 4 zu landen. Folge dem Weg nach Osten (du musst zwei Kanten hinunterspringen und kannst vorerst nicht zurück) direkt nach Azuria City.</li>
</ul>
</section>
<section class="kst-step">
  <h4>9. Schritt: Ankunft in Azuria City, die Nugget-Brücke &amp; Bills Küstenhaus</h4>
  <p>In Azuria City angekommen, heilst du sofort deine Pokémon. Gehe direkt nach Norden auf die Nugget-Brücke (Route 24). Dort fängt dich dein Rivale für einen harten <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> ab. Besiegst du ihn, kannst du die Brückentrainer bezwingen, um dir am Ende ein wertvolles Nugget zu sichern.</p>
  <ul class="kst-bullet">
    <li>Der Starter-Fang (<span class="kst-pokemon" title="Schiggy">
      <img src="sprites/007.gif" alt="Schiggy" loading="lazy">
    </span>): Biege direkt nach der Brücke links in das kleine Grasfeld auf Route 24 ab. Zünde ein Lockparfüm (Lure), um hier ein wildes <span class="kst-pokemon" title="Schiggy">
    <img src="sprites/007.gif" alt="Schiggy" loading="lazy">
  </span> anzulocken und zu fangen.</li>
  <li>Der Weg zu Bill (Route 25): Folge dem Weg nach Osten über Route 25 durch das Labyrinth aus Trainern. Am Ende erreichst du Bills Küstenhaus. Bill hat sich durch ein missglücktes Experiment in ein Pokémon verwandelt. Sprich ihn an, warte, bis er in die Kapsel steigt, und bediene den Computer. Als Dank verwandelt er sich zurück und schenkt dir das Bootsticket für die M.S. Anne.</li>
</ul>
</section>
<section class="kst-step">
  <h4>10. Schritt: Das Finale gegen Misty 💧</h4>
  <p>Erst jetzt, da du Bills Ticket besitzt, ist der Weg zur Arena frei. Misty ist in PokeMMO eine der ersten großen Mauern. Ihr <span class="kst-pokemon" title="Starmie">
    <img src="sprites/121.gif" alt="Starmie" loading="lazy">
  </span> ist verdammt schnell, teilt mit Aquawelle und Psystrahl brutalen Schaden aus und heilt sich sofort mit Genesung, wenn seine KP niedrig sind.</p>
  <ul class="kst-bullet">
    <li>Taktik: Trainiere dein <span class="kst-pokemon" title="Bisaknosp">
      <img src="sprites/002.gif" alt="Bisaknosp" loading="lazy">
    </span> nahe an das Level-Cap von 26 heran. Fange dir auf dem Weg zu Bill (Route 24/25) ein wildes <span class="kst-pokemon" title="Myrapla">
    <img src="sprites/043.gif" alt="Myrapla" loading="lazy">
  </span> oder <span class="kst-pokemon" title="Knofensa">
  <img src="sprites/069.gif" alt="Knofensa" loading="lazy">
</span> als zusätzliche Pflanzen-Unterstützung. Nutze Status-Veränderungen wie Schlaf (Schlafpuder) oder Paralyse (Stachelspore), um Starmies enorme Initiative zu brechen. Erst wenn es verlangsamt ist, kannst du es mit deinen Pflanzen-Attacken sicher besiegen und dir den Quellorden sichern!</li>
</ul>
</section>
</div>
<div class="kst-page" data-page="2" hidden>
  <section class="kst-step">
    <h4>11. Schritt: Das ausgeraubte Haus &amp; Route 5</h4>
    <p>Nach deinem Sieg über Misty gehst du zum Haus oben rechts in Azuria City, vor dem zuvor ein Officer stand. Das Haus wurde von Team Rocket ausgeraubt.</p>
    <ul class="kst-bullet">
      <li>Der <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'">: Gehe durch das verwüstete Haus in den Hinterhof. Dort lauert der Team Rocket Rüpel. Besiege ihn, um die TM Schaufler zurückzuerhalten.</li>
      <li>Route 5 &amp; Das Pensions-Häuschen: Folge dem Weg nach Süden auf Route 5. Da das große Wachhäuschen nach Saffronia City wegen der durstigen Wachen gesperrt ist, nutzt du das kleine Gebäude rechts daneben: den Untergrundtunnel. Dieser führt dich sicher unter Saffronia City hindurch direkt auf Route 6.</li>
    </ul>
  </section>
  <section class="kst-step">
    <h4>12. Schritt: Route 6 &amp; Ankunft in Orania City</h4>
    <p>Du kommst auf Route 6 aus dem Tunnel heraus. Kämpfe dich durch die dortigen Trainer nach Süden, um Orania City zu erreichen.</p>
    <ul class="kst-bullet">
      <li>Wichtige Items in Orania:</li>
    </ul>
    <ol class="kst-bullet">
      <li>Gehe in das Haus links neben dem Pokémon-Center. Der Fischer dort schenkt dir die Angel, mit der du nun überall <span class="kst-pokemon" title="Tentacha">
        <img src="sprites/072.gif" alt="Tentacha" loading="lazy">
      </span> oder <span class="kst-pokemon" title="Karpador">
      <img src="sprites/129.gif" alt="Karpador" loading="lazy">
    </span> angeln kannst.</li>
    <li>Gehe in den Pokémon-Fanclub (über der Arena). Höre dir die lange Geschichte des Vorsitzenden an, und er schenkt dir den Rad-Gutschein. Diesen kannst du später in Azuria City gegen ein kostenloses Fahrrad eintauschen!</li>
  </ol>
</section>
<section class="kst-step">
  <h4>13. Schritt: Das Abenteuer auf der M.S. Anne 🚢</h4>
  <p>Bevor du die Arena von Orania City betreten kannst, musst du das Luxusschiff im Süden der Stadt betreten. Zeige dem Wärter dein Bootsticket von Bill.</p>
  <ul class="kst-bullet">
    <li>Erfahrungspunkte &amp; Trainer: Die M.S. Anne ist vollgepackt mit Matrosen und Gentlemen. Nutze diese Kämpfe, um dein Team (und vor allem <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'">- oder Pflanzen-Pokémon für die nächste Arena) zu trainieren.</li>
    <li>Der Rivale: Kurz vor der Kapitänskajüte stellt sich dir dein Rivale in den Weg. Sein Team ist mittlerweile stärker und nutzt in PokeMMO clevere Wechseltaktiken. Heile dein Team vor dem Gang zur Treppe vollständig durch!</li>
    <li>Die VM Zerschneider: Gehe nach dem Sieg zum Kapitän, dem es übel ist. Sprich ihn an, um ihm den Rücken zu massieren. Als Dank schenkt er dir die VM01 Zerschneider. Sobald du die M.S. Anne verlässt, fährt das Schiff für immer ab.</li>
  </ul>
</section>
<section class="kst-step">
  <h4>14. Schritt: Vorbereitung &amp; Kampf gegen Major Bob ⚡</h4>
  <p>Bringe einem deiner Pokémon (z. B. <span class="kst-pokemon" title="Bisaknosp">
    <img src="sprites/002.gif" alt="Bisaknosp" loading="lazy">
  </span> oder einem gefangenen <span class="kst-pokemon" title="Rattfratz">
  <img src="sprites/019.gif" alt="Rattfratz" loading="lazy">
</span>) Zerschneider bei, um den kleinen Baum vor der Arena zu fällen.</p>
<ul class="kst-bullet">
  <li>Das Schalter-Rätsel: In der Arena musst du die Mülleimer untersuchen. Findest du den ersten Schalter, befindet sich der zweite direkt in einem der angrenzenden Mülleimer. Klickst du falsch, resettet sich das Rätsel.</li>
  <li>Taktik gegen Major Bob: Major Bob nutzt eine extrem schnelle <img class="kst-type" src="types/Elektro.png" alt="Elektro" title="Elektro" loading="lazy" onerror="this.style.display='none'">-Taktik. Sein <span class="kst-pokemon" title="Raichu">
    <img src="sprites/026.gif" alt="Raichu" loading="lazy">
  </span> teilt brutal aus und nutzt oft Kehrtwende, um Druck aufzubauen.</li>
  <li>Der ultimative Counter: Gehe vor dem <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> östlich von Orania City in die <span class="kst-pokemon" title="Digda">
    <img src="sprites/050.gif" alt="Digda" loading="lazy">
  </span>-Höhle. Fange dir dort ein <span class="kst-pokemon" title="Digda">
  <img src="sprites/050.gif" alt="Digda" loading="lazy">
</span> oder <span class="kst-pokemon" title="Digdri">
<img src="sprites/051.gif" alt="Digdri" loading="lazy">
</span> auf hohem Level. Da <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'">-Pokémon komplett immun gegen <img class="kst-type" src="types/Elektro.png" alt="Elektro" title="Elektro" loading="lazy" onerror="this.style.display='none'">-Attacken sind, kannst du Major Bobs Team mit der Attacke Intensität oder Schlitzer mühelos im Alleingang zerlegen und dir den Donnerorden sichern!</li>
</ul>
</section>
<section class="kst-step">
  <h4>15. Schritt: Zurück zu Route 2 &amp; Die VM Blitz 🔦</h4>
  <p>Nachdem du den Donnerorden besitzt, solltest du nicht sofort nach Osten aufbrechen. Dir fehlt noch ein wichtiges Werkzeug für den späteren Felsentunnel.</p>
  <ul class="kst-bullet">
    <li>Die <span class="kst-pokemon" title="Digda">
      <img src="sprites/050.gif" alt="Digda" loading="lazy">
    </span>-Höhle: Gehe östlich von Orania City in die <span class="kst-pokemon" title="Digda">
    <img src="sprites/050.gif" alt="Digda" loading="lazy">
  </span>-Höhle und durchquere sie komplett bis zum anderen Ende. Du kommst auf Route 2 (nahe Alabastia/Vertania City) wieder heraus.</li>
  <li>Das Geschenk von Eichs Assistenten: Laufe nach Süden zu dem großen Durchgangshaus. Wenn du mindestens 10 verschiedene Pokémon-Arten gefangen hast, schenkt dir Professor Eichs Assistent hier die VM05 Blitz.</li>
  <li>Wichtig für PokeMMO: Bring Blitz direkt einem deiner Pokémon (z. B. einem wilden <span class="kst-pokemon" title="Digda">
    <img src="sprites/050.gif" alt="Digda" loading="lazy">
  </span>) bei, da der Felsentunnel in PokeMMO ohne Licht absolut stockfinster ist und das Navigieren unmöglich macht.</li>
  <li>Zurück nach Azuria: Nutze den Rückweg durch die Höhle nach Orania City. Gehe nun nach Norden durch den Untergrundtunnel zurück nach Azuria City. Hol dir im Fahrradladen dein verdientes Fahrrad ab, indem du den Rad-Gutschein einlöst.</li>
</ul>
</section>
<section class="kst-step">
  <h4>16. Schritt: Route 9, Route 10 &amp; Der Kraftwerk-Eingang</h4>
  <p>Verlasse Azuria City nach Osten über Route 9. Hier musst du einen kleinen Busch zerschneiden, um den Weg freizumachen.</p>
  <ul class="kst-bullet">
    <li>Das Trainer-Labyrinth: Route 9 zieht sich über mehrere Klippen und ist vollgepackt mit Wanderern und Picknickern. Nutze die Kämpfe, um dein Team gleichmäßig zu trainieren.</li>
    <li>Route 10 &amp; Das Pokémon-Center: Am Ende von Route 9 erreichst du Route 10, die nach Süden abknickt. Hier triffst du auf einen Fluss (der zum Kraftwerk führt, für das du später Surfer brauchst) und ein äußerst praktisches Pokémon-Center direkt vor dem Höhleneingang. Heile dein Team unbedingt komplett durch!</li>
  </ul>
</section>
<section class="kst-step">
  <h4>17. Schritt: Die Durchquerung des Felsentunnels ⛰️</h4>
  <p>Betrete die Höhle und setze sofort Blitz ein, um den gesamten Bildschirm zu erhellen. Der Felsentunnel ist lang, unübersichtlich und voller Trainer, die dich unvorbereitet im Dunkeln überraschen wollen.</p>
  <ul class="kst-bullet">
    <li>Die größte Gefahr (Selbstzerstörung): In PokeMMO nutzen die wilden Kleinsteins und die Pokémon der Wanderer (wie <span class="kst-pokemon" title="Georok">
      <img src="sprites/075.gif" alt="Georok" loading="lazy">
    </span>) extrem gerne die Attacke Self-Destruct (Selbstzerstörung). Diese Attacke zieht enorme KP ab und kann dein Team schnell dezimieren.</li>
    <li>Taktischer Tipp: Nimm ein <img class="kst-type" src="types/Geist.png" alt="Geist" title="Geist" loading="lazy" onerror="this.style.display='none'">-Pokémon (wie ein wildes <span class="kst-pokemon" title="Nebulak">
      <img src="sprites/092.gif" alt="Nebulak" loading="lazy">
    </span> aus dem späteren Pokémon-Turm, falls du schon eines im GTL gekauft hast) oder ein Pokémon mit der Fähigkeit Feuchtigkeit (wie <span class="kst-pokemon" title="Enton">
    <img src="sprites/054.gif" alt="Enton" loading="lazy">
  </span>) mit. <img class="kst-type" src="types/Geist.png" alt="Geist" title="Geist" loading="lazy" onerror="this.style.display='none'">-Pokémon sind immun gegen <img class="kst-type" src="types/Normal.png" alt="Normal" title="Normal" loading="lazy" onerror="this.style.display='none'">-Attacken wie Selbstzerstörung, und Feuchtigkeit verhindert die Explosion komplett. <span class="kst-pokemon" title="Schiggy">
  <img src="sprites/007.gif" alt="Schiggy" loading="lazy">
</span>/<span class="kst-pokemon" title="Schillok">
<img src="sprites/008.gif" alt="Schillok" loading="lazy">
</span> oder <span class="kst-pokemon" title="Bisaknosp">
<img src="sprites/002.gif" alt="Bisaknosp" loading="lazy">
</span> leisten hier mit ihren Typen-Vorteilen ebenfalls gute Arbeit gegen die <img class="kst-type" src="types/Gestein.png" alt="Gestein" title="Gestein" loading="lazy" onerror="this.style.display='none'">-Pokémon.</li>
</ul>
</section>
<section class="kst-step">
  <h4>18. Schritt: Ankunft im unheimlichen Lavandia 🌆</h4>
  <p>Sobald du die Leitern des Felsentunnels nach oben geklettert bist und den Ausgang erreichst, stehst du auf dem südlichen Teil von Route 10. Folge dem Pfad ein paar Schritte nach Süden, um die neblige und mysteriöse Stadt Lavandia zu erreichen.</p>
  <ul class="kst-bullet">
    <li>Der Pokémon-Turm: In Lavandia angekommen, fällt dir sofort der riesige Pokémon-Turm ins Auge. Wenn du ihn betrittst und die ersten Stockwerke erklimmst, wirst du von deinem Rivalen zu einem <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> herausgefordert.</li>
    <li>Die Geister-Barriere: Nach dem Rivalen-<img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> wirst du im Turm schnell auf unbezwingbare Geister-Silhouetten stoßen, die deine Pokémon in die Flucht schlagen. Du kannst den Turm zu diesem Zeitpunkt noch nicht abschließen. Dir fehlt die Silph Scope, um die Geister zu identifizieren.</li>
    <li>Die nächste Station: Heile deine Pokémon im Center und verlasse Lavandia nach Westen in Richtung Route 7/Prismania City, um das Geheimnis von Team Rocket zu lüften und die nötige Ausrüstung zu besorgen.</li>
  </ul>
</section>
<section class="kst-step">
  <h4>19. Schritt: Über Route 8 nach Prismania City 🏙️</h4>
  <p>Da der direkte Weg durch das Saffronia-Wachhäuschen immer noch blockiert ist, verlässt du Lavandia nach Westen über Route 8.</p>
  <ul class="kst-bullet">
    <li>Der Untergrundtunnel: Kämpfe dich durch die Trainer auf Route 8. Am Ende der Route findest du erneut ein kleines Gebäude, das in einen Untergrundtunnel führt. Dieser Tunnel bringt dich sicher unter Saffronia City hindurch und spuckt dich auf Route 7 wieder aus. Von dort sind es nur noch wenige Schritte nach Westen bis in die riesige Metropole Prismania City.</li>
  </ul>
</section>
<section class="kst-step">
  <h4>20. Schritt: Wichtige Erledigungen in Prismania City</h4>
  <h5>Prismania City bietet extrem viele nützliche Orte, die du vor den großen Kämpfen besuchen solltest:</h5>
  <ul class="kst-bullet">
    <li>Das Prismania-Einkaufszentrum: Im riesigen Kaufhaus kannst du starke TMs (wie Eisstrahl, Flammenwurf oder Donnerblitz) kaufen, die deinem Team eine enorme Typen-Abdeckung verleihen.</li>
    <li>Das Poké-Pupperich-Haus (Prismania-Villen): Gehe in das große Gebäude von hinten hinein (die Prismania-Villen). Im obersten Stockwerk findest du ein <span class="kst-pokemon" title="Evoli">
      <img src="sprites/133.gif" alt="Evoli" loading="lazy">
    </span> auf dem Tisch, das du geschenkt bekommst. Über das GTL oder im Einkaufszentrum kannst du dir Entwicklungssteine kaufen, um es flexibel an dein Team anzupassen.</li>
    <li>Das Tee-Item holen: Sprich im Erdgeschoss der Prismania-Villen mit der alten Dame. Sie schenkt dir das Item Tee. Wichtig für PokeMMO: Sobald du diesen Tee den durstigen Wachen an den Toren von Saffronia City zeigst, öffnen sie dir dauerhaft die Durchgänge!</li>
  </ul>
</section>
</div>
<div class="kst-page" data-page="3" hidden>
  <section class="kst-step">
    <h4>21. Schritt: Das Team Rocket Versteck im Spielkasino 🕹️</h4>
    <p>Gehe in die Spielhalle von Prismania City. An der hinteren Wand steht ein Rocket-Rüpel vor einem Poster. Besiege ihn im <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> und drücke anschließend den geheimen Schalter hinter dem Poster, um die Treppe zum Geheimen Hauptquartier freizuschalten.</p>
    <ul class="kst-bullet">
      <li>Das Fließband-Rätsel: Im Untergeschoss musst du dich durch Labyrinthe aus beweglichen Pfeil-Fliesen navigieren.</li>
      <li>Der Lift-Schlüssel: Besiege auf der unteren Ebene den Rüpel im Nordosten, um den Lift-Schlüssel zu erhalten. Nur mit diesem Schlüssel kannst du den Aufzug benutzen, um in die oberste Chef-Etage zu gelangen.</li>
      <li>Bosskampf gegen Giovanni: Im Büro angekommen, stellt sich dir der Boss von Team Rocket entgegen. Seine Pokémon (u.a. <span class="kst-pokemon" title="Kangama">
        <img src="sprites/115.gif" alt="Kangama" loading="lazy">
      </span> und <span class="kst-pokemon" title="Onix">
      <img src="sprites/095.gif" alt="Onix" loading="lazy">
    </span>) schlagen hart zu. Nutze hier dein <span class="kst-pokemon" title="Bisaknosp">
    <img src="sprites/002.gif" alt="Bisaknosp" loading="lazy">
  </span> oder ein schnelles <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'">-Pokémon (<span class="kst-pokemon" title="Schillok">
  <img src="sprites/008.gif" alt="Schillok" loading="lazy">
</span>/<span class="kst-pokemon" title="Garados">
<img src="sprites/130.gif" alt="Garados" loading="lazy">
</span>), um sein Team auszumanövrieren. Bei einer Niederlage hinterlässt Giovanni das unverzichtbare Item: die Silph Scope!</li>
</ul>
</section>
<section class="kst-step">
  <h4>22. Schritt: Das Finale gegen Erika 🌹</h4>
  <p>Bevor du Prismania City verlässt, forderst du die örtliche Arenaleiterin Erika heraus. Schneide mit Zerschneider den Busch im Süden der Stadt weg, um den Zugang zur Pflanzen-Arena freizumachen.</p>
  <ul class="kst-bullet">
    <li>Die Gefahr in PokeMMO: Erika nutzt in PokeMMO eine extrem defensive und nervige Stall-Taktik. Ihre Pokémon wie <span class="kst-pokemon" title="Giflor">
      <img src="sprites/045.gif" alt="Giflor" loading="lazy">
    </span> und <span class="kst-pokemon" title="Tangela">
    <img src="sprites/114.gif" alt="Tangela" loading="lazy">
  </span> spammen Schlafpuder, Stachelspore und Heil-Attacken wie Synthese. Ein unvorbereitetes Team wird hier langsam aber sicher mürbe gemacht.</li>
  <li>Taktischer Konter: Wenn du zu Beginn <span class="kst-pokemon" title="Glumanda">
    <img src="sprites/004.gif" alt="Glumanda" loading="lazy">
  </span> gefangen und trainiert hast, schlägt jetzt die Stunde von <span class="kst-pokemon" title="Glurak">
  <img src="sprites/006.gif" alt="Glurak" loading="lazy">
</span> oder <span class="kst-pokemon" title="Glutexo">
<img src="sprites/005.gif" alt="Glutexo" loading="lazy">
</span>. Alternativ fegen starke <img class="kst-type" src="types/Flug.png" alt="Flug" title="Flug" loading="lazy" onerror="this.style.display='none'">-Pokémon (wie <span class="kst-pokemon" title="Tauboss">
<img src="sprites/018.gif" alt="Tauboss" loading="lazy">
</span> oder ein im Felsentunnel gefangenes <span class="kst-pokemon" title="Ibitak">
<img src="sprites/022.gif" alt="Ibitak" loading="lazy">
</span>) mit <img class="kst-type" src="types/Flug.png" alt="Flug" title="Flug" loading="lazy" onerror="this.style.display='none'">-Attacken durch die Arena. Packe dir zur Sicherheit ein paar Aufwacher und Antidot ein, um im <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> sofort auf Erikas Status-Effekte reagieren zu können. Nach deinem Sieg erhältst du den Farborden!</li>
</ul>
</section>
<section class="kst-step">
  <h4>23. Schritt: Rückkehr nach Lavandia 🌆</h4>
  <p>Nachdem du Erika besiegt und die Silph Scope aus dem Rocket-Versteck erbeutet hast, fliegst du entweder nach Lavandia zurück (falls du bereits die VM Fliegen besitzt) oder du nutzt den bekannten Weg über Route 7, den Untergrundtunnel und Route 8 zu Fuß oder mit dem Fahrrad.</p>
</section>
<section class="kst-step">
  <h4>24. Schritt: Der Pokémon-Turm (Mit der Silph Scope) 👻</h4>
  <p>Betrete den großen Pokémon-Turm im Nordosten von Lavandia. Dank der Silph Scope in deiner Tasche sind die unheimlichen Geister-Silhouetten ab dem dritten Stockwerk kein Rätsel mehr. Sie entpuppen sich als wilde <span class="kst-pokemon" title="Nebulak">
    <img src="sprites/092.gif" alt="Nebulak" loading="lazy">
  </span> und <span class="kst-pokemon" title="Alpollo">
  <img src="sprites/093.gif" alt="Alpollo" loading="lazy">
</span>.</p>
<ul class="kst-bullet">
  <li>Der tragische <img class="kst-type" src="types/Geist.png" alt="Geist" title="Geist" loading="lazy" onerror="this.style.display='none'"> (<span class="kst-pokemon" title="Knogga">
    <img src="sprites/105.gif" alt="Knogga" loading="lazy">
  </span>): Kurz vor der obersten Treppe im 6. Stockwerk wirst du von einem ganz besonderen <img class="kst-type" src="types/Geist.png" alt="Geist" title="Geist" loading="lazy" onerror="this.style.display='none'"> angegriffen. Es ist die Seele von Mamas <span class="kst-pokemon" title="Knogga">
  <img src="sprites/105.gif" alt="Knogga" loading="lazy">
</span>, die von Team Rocket getötet wurde.</li>
<li>Achtung in PokeMMO: <span class="kst-pokemon" title="Knogga">
  <img src="sprites/105.gif" alt="Knogga" loading="lazy">
</span> schlägt physisch extrem hart zu. Da du es nicht fangen kannst, musst du es im <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> besiegen, um seine Seele zu erlösen. Nutze hier Pflanzen- oder <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'">-Attacken (z. B. von <span class="kst-pokemon" title="Bisaflor">
<img src="sprites/003.gif" alt="Bisaflor" loading="lazy">
</span> oder <span class="kst-pokemon" title="Schillok">
<img src="sprites/008.gif" alt="Schillok" loading="lazy">
</span>/<span class="kst-pokemon" title="Garados">
<img src="sprites/130.gif" alt="Garados" loading="lazy">
</span>), um den <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> schnell zu beenden.</li>
<li>Die Rettung von Mr. Fuji: Im obersten Stockwerk triffst du auf drei Team-Rocket-Rüpel, die den alten Mr. Fuji gefangen halten. Besiege sie nacheinander. Sprich anschließend mit Mr. Fuji. Er bedankt sich bei dir und teleportiert euch beide automatisch sicher in sein Haus in Lavandia.</li>
</ul>
</section>
<section class="kst-step">
  <h4>25. Schritt: Das Geschenk – Die Pokéflöte 🎶</h4>
  <p>Sprich Mr. Fuji in seinem Haus noch einmal an. Als Belohnung für die Rettung überreicht er dir die Pokéflöte.</p>
  <ul class="kst-bullet">
    <li>Der Nutzen in PokeMMO: Die Pokéflöte ist ein extrem wichtiges Werkzeug für den weiteren Spielverlauf. Mit ihr kannst du die beiden fetten <span class="kst-pokemon" title="Relaxo">
      <img src="sprites/143.gif" alt="Relaxo" loading="lazy">
    </span> aufwecken, die dir die wichtigen Routen im Süden blockieren.</li>
    <li>
      <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'">-Tipp für unterwegs: Du kannst die Flöte außerdem unendlich oft im <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> benutzen, um deine eigenen Pokémon kostenlos aus dem Schlaf-Status aufzuwecken. Das spart dir im späteren Spielverlauf eine Menge Geld für Aufwacher!</li>
    </ul>
    <h5>Wie geht es weiter? (Die Weggabelung):</h5>
    <h5>Mit der Pokéflöte in der Tasche öffnet sich Kanto nun spürbar. Du hast jetzt zwei Hauptwege, um die Story fortzusetzen:</h5>
  </section>
  <section class="kst-step">
    <h4>1. Der östliche Weg (Route 12 bis 15): Du weckst das Relaxo südlich von Lavandia auf und kämpfst dich über die malerischen Stege der Schweigsamen Brücke nach Süden bis nach Fuchsania City.</h4>
  </section>
  <section class="kst-step">
    <h4>2. Der westliche Weg (Radweg / Route 16 bis 18): Du weckst das Relaxo westlich von Prismania City auf, holst dir im versteckten Haus die VM02 Fliegen und saust den steilen Radweg hinunter nach Fuchsania City.</h4>
  </section>
  <section class="kst-step">
    <h4>26.1 Der westliche Weg: Route 16, der Radweg &amp; VM Fliegen 🚴</h4>
    <p>Verlasse Prismania City nach Westen auf Route 16. Hier blockiert das erste <span class="kst-pokemon" title="Relaxo">
      <img src="sprites/143.gif" alt="Relaxo" loading="lazy">
    </span> den Weg. Stell dich davor und benutze die Pokéflöte, um es aufzuwecken.</p>
    <ul class="kst-bullet">
      <li>Das <span class="kst-pokemon" title="Relaxo">
        <img src="sprites/143.gif" alt="Relaxo" loading="lazy">
      </span> fangen: Achtung! <span class="kst-pokemon" title="Relaxo">
      <img src="sprites/143.gif" alt="Relaxo" loading="lazy">
    </span> taucht in der Story nur zweimal auf. In PokeMMO ist es ein fantastischer Tank mit enormen KP. Versuche unbedingt, es zu fangen (Nutze <span class="kst-pokemon" title="Smettbo">
    <img src="sprites/012.gif" alt="Smettbo" loading="lazy">
  </span> mit Schlafpuder und Hyperbälle).</li>
  <li>Das Geheimversteck (VM02 Fliegen): Bevor du den Radweg betrittst, nutze Zerschneider am oberen Busch auf Route 16. Gehe durch das geheime Durchgangshaus in das versteckte Areal dahinter. Im dortigen Haus schenkt dir ein Mädchen die VM02 Fliegen. Bring sie sofort einem <img class="kst-type" src="types/Flug.png" alt="Flug" title="Flug" loading="lazy" onerror="this.style.display='none'">-Pokémon bei, um ab jetzt schnell zwischen allen bereits besuchten Städten hin- und herzuwarpen.</li>
  <li>Der Radweg (Route 17 &amp; 18): Schwing dich auf dein Fahrrad. Auf dem Radweg wirst du automatisch nach unten gezogen. Kämpfe dich durch die zahlreichen Biker und Glatzköpfe. Am Ende von Route 18 erreichst du das westliche Tor von Fuchsania City.</li>
</ul>
</section>
<section class="kst-step">
  <h4>26.2 Der östliche Weg: Route 12 bis 15 (Die Schweigsamen Brücken) 🎣</h4>
  <p>Verlasse Lavandia nach Süden auf Route 12. Hier blockiert das zweite <span class="kst-pokemon" title="Relaxo">
    <img src="sprites/143.gif" alt="Relaxo" loading="lazy">
  </span> den Durchgang. Wecke es ebenfalls mit der Pokéflöte auf (deine zweite Chance, es zu fangen, falls das erste besiegt wurde).</p>
  <ul class="kst-bullet">
    <li>Die Superangel: Im Haus auf den Stegen von Route 12 schenkt dir ein Fischer die Superangel, mit der du nun hochkarätige <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'">-Pokémon wie <span class="kst-pokemon" title="Garados">
      <img src="sprites/130.gif" alt="Garados" loading="lazy">
    </span>, <span class="kst-pokemon" title="Seeper">
    <img src="sprites/116.gif" alt="Seeper" loading="lazy">
  </span> oder <span class="kst-pokemon" title="Dratini">
  <img src="sprites/147.gif" alt="Dratini" loading="lazy">
</span> angeln kannst.</li>
<li>Route 13, 14 &amp; 15: Der Weg zieht sich über lange Holzstege und Hecken-Labyrinthe. Hier triffst du auf extrem viele Vogelfänger und Picknicker. Dieser Pfad zieht sich etwas länger als der Radweg, bietet dir aber tonnenweise EP, um dein Team perfekt auf das Level-Cap von 47 vorzubereiten. Am Ende erreichst du das östliche Tor von Fuchsania City.</li>
</ul>
</section>
<section class="kst-step">
  <h4>27. Schritt: Die Safari-Zone (VM Surfer &amp; Goldzähne) 🦁</h4>
  <h5>Im Norden von Fuchsania City befindet sich der Eingang zur Safari-Zone. Der Eintritt kostet 500 Pokédollar, und du hast eine begrenzte Schrittanzahl zur Verfügung. In PokeMMO musst du hier zwei essenzielle Story-Gegenstände finden:</h5>
  <ol class="kst-bullet">
    <li>Die Goldzähne: Suche dich im tiefsten Inneren der Safari-Zone (Areal 3) durch das Gras. Auf dem <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'"> liegt ein Pokéball-Item, das sich als die Goldzähne entpuppt. Bring diese Zähne nach Verlassen der Safari-Zone zum Wärter in das Haus rechts neben dem Pokémon-Center in Fuchsania City. Er schenkt dir dafür die VM04 Stärke, mit der du große Felsbrocken verschieben kannst.</li>
    <li>Das Geheimhaus (VM03 Surfer): Direkt in der Nähe der Goldzähne (ebenfalls in Areal 3) steht das geheime Safari-Haus. Gehe hinein und sprich mit dem Mann. Er schenkt dir die VM03 Surfer. Damit kann dein Team endlich Gewässer überqueren!</li>
  </ol>
</section>
</div>
<div class="kst-page" data-page="4" hidden>
  <section class="kst-step">
    <h4>28. Schritt: Das Finale gegen Koga 🥷</h4>
    <p>Die Arena von Fuchsania City ist ein Labyrinth aus unsichtbaren Wänden. Taste dich vorsichtig an den Wänden entlang zu den Trainern vor, um den Weg zum Arenaleiter Koga im Zentrum freizumachen.</p>
    <ul class="kst-bullet">
      <li>Die Gefahr in PokeMMO: Koga ist ein Meister der Geduldsprobe. Seine <img class="kst-type" src="types/Gift.png" alt="Gift" title="Gift" loading="lazy" onerror="this.style.display='none'">-Pokémon (u.a. <span class="kst-pokemon" title="Smogmog">
        <img src="sprites/110.gif" alt="Smogmog" loading="lazy">
      </span> und Sleimok) nutzen fiese Kombinationen aus Toxin, Komprimator (erhöht den Fluchtwert drastisch, sodass deine Attacken fehlschlagen) und Explosion. Wenn du unvorbereitet hineingehst, vergiften seine Pokémon dein Team und weichen jedem Konter aus.</li>
      <li>Taktischer Konter: Wenn du auf den Routen zuvor ein starkes <img class="kst-type" src="types/Psycho.png" alt="Psycho" title="Psycho" loading="lazy" onerror="this.style.display='none'">-Pokémon wie <span class="kst-pokemon" title="Simsala">
        <img src="sprites/065.gif" alt="Simsala" loading="lazy">
      </span> oder Kadabra trainiert hast, wird dieser <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> zum Kinderspiel. <img class="kst-type" src="types/Psycho.png" alt="Psycho" title="Psycho" loading="lazy" onerror="this.style.display='none'">-Attacken (wie Psychokinese) pulverisieren Kogas <img class="kst-type" src="types/Gift.png" alt="Gift" title="Gift" loading="lazy" onerror="this.style.display='none'">-Pokémon mit einem einzigen Treffer, noch bevor sie ihren Fluchtwert erhöhen können. Alternativ leisten <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'">-Pokémon (<span class="kst-pokemon" title="Digdri">
      <img src="sprites/051.gif" alt="Digdri" loading="lazy">
    </span> / <span class="kst-pokemon" title="Nidoking">
    <img src="sprites/034.gif" alt="Nidoking" loading="lazy">
  </span>) mit Erdbeben hervorragende Arbeit. Nach deinem Sieg erhältst du den Seelenorden!</li>
</ul>
</section>
<section class="kst-step">
  <h4>29. Schritt: Das Dojo der Kampf-Arena (Das optionale Geschenk) 🥊</h4>
  <p>Bevor du das riesige Silph Co.-Gebäude betrittst, solltest du die <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'">-Arena im Nordosten der Stadt (direkt links neben Sabrinas Arena) aufsuchen. Dies ist eine optionale Typer-Arena voller Schwarzgurte.</p>
  <ul class="kst-bullet">
    <li>Der Ablauf: Kämpfe dich durch die vier Trainer bis zum Kampfsportmeister Koichi im hinteren Bereich des Dojos. Seine <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'">-Pokémon teilen physisch ordentlich aus, haben aber eine extrem schwache Spezial-Verteidigung (perfekt für dein <span class="kst-pokemon" title="Simsala">
      <img src="sprites/065.gif" alt="Simsala" loading="lazy">
    </span>/Kadabra oder ein <img class="kst-type" src="types/Flug.png" alt="Flug" title="Flug" loading="lazy" onerror="this.style.display='none'">-Pokémon).</li>
    <li>Das Geschenk: Hast du den Meister besiegt, darfst du dir als Belohnung eines von zwei seltenen <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'">-Pokémon aussuchen, die hinter ihm auf dem <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'"> stehen:</li>
    <li>
      <span class="kst-pokemon" title="Kicklee">
        <img src="sprites/106.gif" alt="Kicklee" loading="lazy">
      </span>: Besitzt eine enorm hohe Angriffs- und Spezial-Verteidigungs-Basis sowie extrem starke Kick-Attacken.</li>
      <li>
        <span class="kst-pokemon" title="Nockchan">
          <img src="sprites/107.gif" alt="Nockchan" loading="lazy">
        </span>: Besitzt eine sehr ausgeglichene Defensive und erlernt die Elementarschläge (Feuerschlag, Donnerschlag, Eishieb), was ihm eine tolle Typen-Abdeckung verleiht.</li>
      </ul>
    </section>
    <section class="kst-step">
      <h4>30. Schritt: Das Silph Co. Hauptquartier 🏢</h4>
      <p>Team Rocket hat das riesige 11-stöckige Gebäude im Zentrum der Stadt komplett besetzt. Hier wartet der größte und verschachteltste Dungeon des Spiels auf dich.</p>
      <ul class="kst-bullet">
        <li>Die Türöffner-Karte (Card Key): Fahre mit dem Aufzug direkt in den 5. Stock. Laufe von dort aus nach Süden und dann nach Osten durch die schmale Passage. Besiege den Rocket-Rüpel auf den Fliesen, um die Öffner-Karte vom <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'"> aufzuheben. Mit dieser Karte kannst du ab jetzt jede elektronische Schiebetür im gesamten Gebäude per Knopfdruck öffnen.</li>
        <li>Das Teleporter-Rätsel: Begib dich in den 3. Stock. Öffne die erste Schiebetür links und nutze das allererste Teleporter-Feld, auf das du stößt. Du wirst sofort in den 9. Stock zu deinem Rivalen teleportiert.</li>
        <li>Der Rivale &amp; Das Geschenk (<span class="kst-pokemon" title="Lapras">
          <img src="sprites/131.gif" alt="Lapras" loading="lazy">
        </span>): Dein Rivale fordert dich zu einem harten <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> heraus. Heile dein Team vor dem Betreten des Teleporters! Direkt nach deinem Sieg spricht dich der Angestellte im selben Raum an und schenkt dir ein <span class="kst-pokemon" title="Lapras">
        <img src="sprites/131.gif" alt="Lapras" loading="lazy">
      </span> auf Level 25. <span class="kst-pokemon" title="Lapras">
      <img src="sprites/131.gif" alt="Lapras" loading="lazy">
    </span> ist in PokeMMO ein herausragender Story-Tank (<img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'">/<img class="kst-type" src="types/Eis.png" alt="Eis" title="Eis" loading="lazy" onerror="this.style.display='none'">), der sich perfekt für die spätere Top Vier eignet.</li>
    <li>Bosskampf gegen Giovanni: Nutze das Teleporter-Feld direkt unter dem Angestellten, um in das Büro des Präsidenten im 11. Stock zu gelangen. Besiege Giovannis starkes Team ein weiteres Mal. Sprich danach mit dem geretteten Silph-Präsidenten. Als ultimativen Dank überreicht er dir den legendären Meisterball, der jedes wilde Pokémon ohne Fehlschlag fängt!</li>
  </ul>
</section>
<section class="kst-step">
  <h4>31. Schritt: Das Finale gegen Sabrina 👁️</h4>
  <p>Da Team Rocket vertrieben wurde, ist die offizielle Arena im Nordosten endlich zugänglich. Das Innere besteht aus Räumen, die über Teleporter-Felder miteinander verbunden sind.</p>
  <ul class="kst-bullet">
    <li>Der schnellste Weg zu Sabrina: Nutze in den Räumen einfach immer konsequent das Teleporter-Feld links oben oder rechts unten, um ohne langes Suchen direkt im Raum der Arenaleiterin zu landen.</li>
    <li>Die Gefahr in PokeMMO: Sabrinas <img class="kst-type" src="types/Psycho.png" alt="Psycho" title="Psycho" loading="lazy" onerror="this.style.display='none'">-Pokémon (u.a. <span class="kst-pokemon" title="Simsala">
      <img src="sprites/065.gif" alt="Simsala" loading="lazy">
    </span> und <span class="kst-pokemon" title="Pantimos">
    <img src="sprites/122.gif" alt="Pantimos" loading="lazy">
  </span>) besitzen eine immense Initiative und einen brutalen Spezial-Angriff. In PokeMMO nutzen sie zudem Attacken wie Psychokinese und Gedankengut, um sich unaufhaltsam hochzubuffen. Wenn du versucht, sie mit speziellen Angreifern zu bekämpfen, ziehen deine Pokémon den Kürzeren.</li>
  <li>Taktischer Konter: Sabrinas Pokémon sind physische &quot;Glass Cannons&quot; – sie halten physisch absolut nichts aus. Setze auf sehr schnelle physische Angreifer oder extrem robuste Pokémon wie <span class="kst-pokemon" title="Relaxo">
    <img src="sprites/143.gif" alt="Relaxo" loading="lazy">
  </span>. Eine einzige starke physische Attacke (wie Bodyslam, Rückkehr oder eine <img class="kst-type" src="types/Unlicht.png" alt="Unlicht" title="Unlicht" loading="lazy" onerror="this.style.display='none'">-Attacke wie Knirscher) besiegt ihre Pokémon meist mit einem einzigen Schlag (One-Hit-KO). Nach deinem Sieg überreichst sie dir den Sumpforden!</li>
</ul>
</section>
<section class="kst-step">
  <h4>32. Schritt: Der Seeweg &amp; Die Seeschauminseln (Route 19 &amp; 20) 🌊</h4>
  <p>Fliege nach Fuchsania City und laufe nach Süden zum Strand auf Route 19. Setze Surfer ein und schwimme nach Süden, bis das <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'"> nach Westen auf Route 20 abknickt. Nach kurzer Zeit erreichst du eine Höhle im Meer: die Seeschauminseln.</p>
  <ul class="kst-bullet">
    <li>Das Strömungs-Rätsel: Im Inneren der Höhle versperren dir reißende Wasserströmungen den Weg. Du musst die VM04 Stärke nutzen, um große graue Felsbrocken in die quadratischen Löcher im <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'"> zu schubsen.</li>
    <li>Der Trick: Fällt ein Stein durch alle Etagen bis ganz nach unten ins <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'">, blockiert er die dortige Strömung. Sobald du beide Stein-Rätsel gelöst hast, beruhigt sich das <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'"> im tiefsten Untergeschoss. Du kannst nun gemütlich nach Westen surfen, um den Höhlenausgang auf der anderen Seite zu erreichen. Folge Route 20 weiter nach Westen, um direkt auf den Zinnoberinseln zu landen.</li>
  </ul>
</section>
<section class="kst-step">
  <h4>33. Schritt: Das verlassene Pokémon-Haus (Der Arena-Schlüssel) 🏚️</h4>
  <p>Die Arena der Zinnoberinseln ist verschlossen. Der Schlüssel befindet sich im baufälligen, mehrstöckigen Pokémon-Haus (direkt links neben der Arena). Hier hausen wilde <img class="kst-type" src="types/Gift.png" alt="Gift" title="Gift" loading="lazy" onerror="this.style.display='none'">- und <img class="kst-type" src="types/Feuer.png" alt="Feuer" title="Feuer" loading="lazy" onerror="this.style.display='none'">-Pokémon sowie Forscher und Diebe.</p>
  <ul class="kst-bullet">
    <li>Der Schalter-Mechanismus: Überall im Haus stehen gruselige Statuen mit leuchtenden Augen. Wenn du sie ansprichst, betätigst du einen Geheimguide, der bestimmte Eisentüren im Haus öffnet und andere schließt.</li>
    <li>Der Weg zum Schlüssel: Kämpfe dich in das 3. Obergeschoss vor. Betätige dort den Schalter der Statue und laufe zur rechten Seite des Raumes. Dort klafft ein großes Loch im <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'">, wo die Absperrung fehlt. Lass dich bewusst durch dieses Loch nach unten fallen! Du landest im geheimen Kellergeschoss (B1F). Laufe dort in den Raum ganz im Nordwesten. Auf dem Tisch liegt der Pranger-Schlüssel (Secret Key). Verlasse das Gebäude mithilfe eines Fluchtseils.</li>
  </ul>
</section>
<section class="kst-step">
  <h4>34. Schritt: Das Finale gegen Pyro 🔥</h4>
  <p>Schließe das Arenator mit dem gefundenen Schlüssel auf. In Pyros Arena musst du nicht zwingend gegen die Trainer kämpfen. An jeder Tür steht eine Quiz-Maschine. Beantwortest du die Pokémon-Frage richtig, öffnet sich die Tür kostenlos (z. B. Frage 1: Entwickelt sich <span class="kst-pokemon" title="Raupy">
    <img src="sprites/010.gif" alt="Raupy" loading="lazy">
  </span> zu <span class="kst-pokemon" title="Smettbo">
  <img src="sprites/012.gif" alt="Smettbo" loading="lazy">
</span>? -&gt; Antwort: JA). Klickst du auf &quot;NEIN&quot;, fordert dich der jeweilige Trainer zum <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> heraus.</p>
<ul class="kst-bullet">
  <li>Die Gefahr in PokeMMO: Pyro versteht keinen Spaß. Seine <img class="kst-type" src="types/Feuer.png" alt="Feuer" title="Feuer" loading="lazy" onerror="this.style.display='none'">-Pokémon (u.a. <span class="kst-pokemon" title="Gallopa">
    <img src="sprites/078.gif" alt="Gallopa" loading="lazy">
  </span>, <span class="kst-pokemon" title="Vulnona">
  <img src="sprites/038.gif" alt="Vulnona" loading="lazy">
</span> und sein extremes <span class="kst-pokemon" title="Arkani">
<img src="sprites/059.gif" alt="Arkani" loading="lazy">
</span>) teilen mit Attacken wie Flammenwurf oder Hitzekoller brutalen Schaden aus. Zudem nutzt Pyros Team in PokeMMO die Fähigkeit/Attacke Sonnentag. Die pralle Sonne verstärkt alle <img class="kst-type" src="types/Feuer.png" alt="Feuer" title="Feuer" loading="lazy" onerror="this.style.display='none'">-Attacken um gigantische 50 % und halbiert gleichzeitig den Schaden deiner <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'">-Attacken!</li>
<li>Taktischer Konter: Versuche, Pyros Sonne auszukontern. Ein robustes <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'">-Pokémon wie <span class="kst-pokemon" title="Garados">
  <img src="sprites/130.gif" alt="Garados" loading="lazy">
</span> (mit Bedroher gegen sein physisches <span class="kst-pokemon" title="Arkani">
<img src="sprites/059.gif" alt="Arkani" loading="lazy">
</span>) oder <span class="kst-pokemon" title="Turtok">
<img src="sprites/009.gif" alt="Turtok" loading="lazy">
</span>/<span class="kst-pokemon" title="Lapras">
<img src="sprites/131.gif" alt="Lapras" loading="lazy">
</span> leistet gute Dienste, wenn du sie nahe an das Level-Cap von 55 trainierst. Alternativ fegen starke <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'">- oder <img class="kst-type" src="types/Gestein.png" alt="Gestein" title="Gestein" loading="lazy" onerror="this.style.display='none'">-Pokémon wie <span class="kst-pokemon" title="Nidoking">
<img src="sprites/034.gif" alt="Nidoking" loading="lazy">
</span>, <span class="kst-pokemon" title="Digdri">
<img src="sprites/051.gif" alt="Digdri" loading="lazy">
</span> oder ein entwickeltes <span class="kst-pokemon" title="Geowaz">
<img src="sprites/076.gif" alt="Geowaz" loading="lazy">
</span> mit Erdbeben und Steinhagel durch sein Team. Nach deinem Sieg überreicht er dir den Vulkanorden!</li>
</ul>
</section>
<section class="kst-step">
  <h4>35. Eiland (One Island) – Die Ankunft &amp; Der Glutberg 🌋</h4>
  <p>Direkt nachdem du Pyro in der Arena der Zinnoberinseln besiegt hast und das Gebäude verlässt, fängt dich Bill ab. Er bittet dich um einen Gefallen: Er möchte mit dir zu den neuentdeckten Sevii Islands (Eiland 1, 2 und 3) reisen, um dort mit seinem Freund Celio das PC-Verbindungssystem zu reparieren.</p>
  <ul class="kst-bullet">
    <li>Wichtig für PokeMMO: Nimm Bills Einladung unbedingt an. Wenn du versehentlich &quot;Nein&quot; sagst, wartet Bill im Pokémon-Center der Zinnoberinseln auf dich, bis du bereit bist.</li>
  </ul>
  <p>Ihr legt mit der Fähre am Hafen von Eiland 1 an. Bill bringt dich direkt ins Pokémon-Netzwerkzentrum zu seinem Freund Celio. Da die Maschine dort nicht funktioniert, gibt dir Bill den Tri-Pass (für die Fähre zwischen den ersten drei Inseln) und einen Meteoriten, den du auf Eiland 2 abliefern sollst.</p>
  <ul class="kst-bullet">
    <li>Der Glutberg (Mt. Ember): Surfe vom Strand im Norden der Insel aus los und folge dem Glutweg nach Norden. Unterwegs passierst du das Gluttherme-Heilbad, in dem du dein Team kostenlos im warmen <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'"> regenerieren kannst.</li>
    <li>Die Team Rocket Rüpel: Am Fuße des Glutbergs triffst du auf zwei Rocket-Rüpel, die vor einer Höhlenwand tuscheln. Besiege sie im <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'">. Wichtig für PokeMMO: Zu diesem Zeitpunkt kannst du die Höhle dahinter noch nicht komplett erkunden, da dir das Post-Game-Item fehlt. Konzentriere dich stattdessen auf dein eigentliches Ziel und reise weiter zu Insel 2.</li>
  </ul>
</section>
<section class="kst-step">
  <h4>36. Eiland (Two Island) – Die Suche nach Lostelle 🍬</h4>
  <p>Nimm die Fähre vom Hafen zu Eiland 2. Die Insel ist recht klein, beherbergt aber das Haus der Attacken-Erinnerer (Kap Brink) im Norden sowie die lokale Spielhalle (Game Corner) im Süden.</p>
  <ul class="kst-bullet">
    <li>Die Spielhalle: Gehe in die Spielhalle, um den Meteoriten beim Besitzer abzugeben. Dieser ist jedoch völlig in Panik: Seine kleine Tochter Lostelle ist spurlos verschwunden. Er schickt dich sofort los, um sie auf Eiland 3 zu suchen.</li>
  </ul>
</section>
<section class="kst-step">
  <h4>37. Eiland (Three Island) – Die Biker-Invasion &amp; Der Beerenforst 🌲</h4>
  <p>Fahre mit der Fähre nach Eiland 3. Sobald du die größte Stadt der Sevii Islands betrittst, merkst du, dass hier etwas gewaltig schief läuft: Eine wilde Biker-Gang (die Kanto-Rüpel) belagert die Stadt und terrorisiert die Bewohner!</p>
  <ul class="kst-bullet">
    <li>Der <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> gegen die Gang: Gehe nach links zum großen Platz der Stadt. Dort stellen sich dir die Biker in den Weg. Du musst vier Biker-Goon-Kämpfe hintereinander und anschließend ihren Anführer Paxton bezwingen. Ihre Pokémon (<span class="kst-pokemon" title="Smogmog">
      <img src="sprites/110.gif" alt="Smogmog" loading="lazy">
    </span>, Sleimok, Ursaring) bewegen sich um Level 40–43. Ein starkes <img class="kst-type" src="types/Psycho.png" alt="Psycho" title="Psycho" loading="lazy" onerror="this.style.display='none'">- oder <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'">-Pokémon (<span class="kst-pokemon" title="Simsala">
    <img src="sprites/065.gif" alt="Simsala" loading="lazy">
  </span> oder <span class="kst-pokemon" title="Nidoking">
  <img src="sprites/034.gif" alt="Nidoking" loading="lazy">
</span>) fegt hier mühelos durch. Als Dank für die Rettung schenken dir die Bewohner ein Top-Elixier.</li>
<li>Der Beerenforst (Berry Forest): Heile dein Team und folge dem Weg im Westen über die Hängebrücke (Bond Bridge) bis ganz nach hinten in den düsteren Beerenforst.</li>
<li>Die Rettung von Lostelle: Kämpfe dich durch das Gras voller <img class="kst-type" src="types/Käfer.png" alt="Käfer" title="Käfer" loading="lazy" onerror="this.style.display='none'">- und Pflanzen-Pokémon bis in die nordwestliche Ecke des Waldes. Dort triffst du auf die weinende Lostelle. Sie wird von einem wilden <span class="kst-pokemon" title="Hypno">
  <img src="sprites/097.gif" alt="Hypno" loading="lazy">
</span> (Level 30) bedroht! Besiege oder fange das <span class="kst-pokemon" title="Hypno">
<img src="sprites/097.gif" alt="Hypno" loading="lazy">
</span>, um das Mädchen sicher nach Hause zu bringen.</li>
</ul>
<h5>Der Abschluss des Auftrags:</h5>
<p>Nachdem du Lostelle gerettet hast, landest du automatisch wieder in der Spielhalle auf Eiland 2. Übergib dem glücklichen Vater den Meteoriten.</p>
<p>Kehre anschließend per Fähre zu Celio auf Eiland 1 zurück. Die Maschinen laufen nun vorerst stabil, und Bill nimmt dich wieder mit zurück nach Kanto auf die Zinnoberinseln. Dein Sevii-Islands-Ausflug ist fürs Erste beendet!</p>
</section>
</div>
<div class="kst-page" data-page="5" hidden>
  <section class="kst-step">
    <h4>40. Schritt: Rückkehr nach Vertania City</h4>
    <p>Fliege mit deinem <img class="kst-type" src="types/Flug.png" alt="Flug" title="Flug" loading="lazy" onerror="this.style.display='none'">-Pokémon nach Vertania City. Die zuvor verschlossene Arena im Nordosten der Stadt hat nun endlich ihre Tore geöffnet. Der mysteriöse Arenaleiter, der sich die ganze Zeit im Verborgenen gehalten hat, ist zurückgekehrt.</p>
  </section>
  <section class="kst-step">
    <h4>41. Schritt: Das Arena-Labyrinth 🌀</h4>
    <p>Das Innere der Vertania-Arena erinnert stark das Team-Rocket-Versteck aus Prismania City. Der <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'"> ist mit rotierenden Pfeil-Fliesen ausgelegt, die dich automatisch in eine bestimmte Richtung katapultieren.</p>
    <ul class="kst-bullet">
      <li>Der Weg zum Leiter: Kämpfe dich durch die Ass-Trainer und Schwarzgurte. Um zu Giovanni zu gelangen, musst du dich strategisch an den Wänden vorbeimanövrieren und die Stopper-Fliesen nutzen.</li>
      <li>Die Enthüllung: Am Ende des Raumes stehst du dem Arenaleiter gegenüber. Es ist kein Geringerer als Giovanni, der Boss von Team Rocket! Nachdem du seine Pläne in Prismania City und der Silph Co. durchkreuzt hast, fordert er dich hier zu einem finalen, alles entscheidenden <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> um seinen Stolz und deinen letzten Orden heraus.</li>
    </ul>
  </section>
  <section class="kst-step">
    <h4>42. Schritt: Der finale Bosskampf gegen Giovanni 👑</h4>
    <p>In PokeMMO ist Giovannis Team extrem gefährlich und nicht mit den klassischen Editionen zu vergleichen. Er leitet den <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> mit starken <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'">-, <img class="kst-type" src="types/Gestein.png" alt="Gestein" title="Gestein" loading="lazy" onerror="this.style.display='none'">- und <img class="kst-type" src="types/Normal.png" alt="Normal" title="Normal" loading="lazy" onerror="this.style.display='none'">-Pokémon ein, die brutale physische Angriffe beherrschen.</p>
    <ul class="kst-bullet">
      <li>Sein Team im Fokus: Er nutzt unter anderem ein massives Rhydon (<span class="kst-pokemon" title="Rizeros">
        <img src="sprites/112.gif" alt="Rizeros" loading="lazy">
      </span>), ein blitzschnelles Dugtri (<span class="kst-pokemon" title="Digdri">
      <img src="sprites/051.gif" alt="Digdri" loading="lazy">
    </span>), <span class="kst-pokemon" title="Nidoking">
    <img src="sprites/034.gif" alt="Nidoking" loading="lazy">
  </span>, <span class="kst-pokemon" title="Nidoqueen">
  <img src="sprites/031.gif" alt="Nidoqueen" loading="lazy">
</span> und oft ein verheerendes <span class="kst-pokemon" title="Tauros">
<img src="sprites/128.gif" alt="Tauros" loading="lazy">
</span> oder <span class="kst-pokemon" title="Kangama">
<img src="sprites/115.gif" alt="Kangama" loading="lazy">
</span>.</li>
<li>Die Gefahr in PokeMMO: Seine Pokémon nutzen verheerende Attacken wie Erdbeben, Steinhagel und Rückkehr. Sie besitzen eine hervorragende Typen-Abdeckung und bestrafen defensive Fehler sofort.</li>
</ul>
<h5>Taktischer Konter:</h5>
<ul class="kst-bullet">
  <li>Der <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'">- / <img class="kst-type" src="types/Eis.png" alt="Eis" title="Eis" loading="lazy" onerror="this.style.display='none'">-Vorteil: Bringe dein <span class="kst-pokemon" title="Lapras">
    <img src="sprites/131.gif" alt="Lapras" loading="lazy">
  </span> (das Geschenk aus der Silph Co.), dein <span class="kst-pokemon" title="Turtok">
  <img src="sprites/009.gif" alt="Turtok" loading="lazy">
</span> oder ein starkes <span class="kst-pokemon" title="Garados">
<img src="sprites/130.gif" alt="Garados" loading="lazy">
</span> auf das maximale Level-Cap von 55. <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'">- und <img class="kst-type" src="types/Eis.png" alt="Eis" title="Eis" loading="lazy" onerror="this.style.display='none'">-Attacken (Surfer, Eisstrahl) verdoppeln oder vervierfachen den Schaden gegen fast sein gesamtes Team und schalten <span class="kst-pokemon" title="Rizeros">
<img src="sprites/112.gif" alt="Rizeros" loading="lazy">
</span>, <span class="kst-pokemon" title="Digdri">
<img src="sprites/051.gif" alt="Digdri" loading="lazy">
</span> und die Nidos oft mit einem Schlag aus.</li>
<li>Bisaflors Pflanzen-Power: Dein Starter <span class="kst-pokemon" title="Bisaflor">
  <img src="sprites/003.gif" alt="Bisaflor" loading="lazy">
</span> rasiert mit Rasierblatt oder Solarstrahl mühelos Giovannis <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'">-Typen. Pass jedoch auf die <img class="kst-type" src="types/Gift.png" alt="Gift" title="Gift" loading="lazy" onerror="this.style.display='none'">-Typen seiner Pokémon auf.</li>
<li>
  <img class="kst-type" src="types/Flug.png" alt="Flug" title="Flug" loading="lazy" onerror="this.style.display='none'">-Pokémon als Immunität: Nimm ein <img class="kst-type" src="types/Flug.png" alt="Flug" title="Flug" loading="lazy" onerror="this.style.display='none'">-Pokémon wie <span class="kst-pokemon" title="Tauboss">
  <img src="sprites/018.gif" alt="Tauboss" loading="lazy">
</span> oder <span class="kst-pokemon" title="Ibitak">
<img src="sprites/022.gif" alt="Ibitak" loading="lazy">
</span> mit. <img class="kst-type" src="types/Flug.png" alt="Flug" title="Flug" loading="lazy" onerror="this.style.display='none'">-Pokémon sind komplett immun gegen die gefährliche Attacke Erdbeben. Du kannst sie sicher einwechseln, wenn du ein Erdbeben des Gegners voraussiehst.</li>
</ul>
<p>Hast du Giovanni in die Knie gezwungen, löst er Team Rocket endgültig auf, zieht sich zurück und überreicht dir den Erdorden!</p>
</section>
<section class="kst-step">
  <h4>43. Schritt: Aufbruch zum Indigo Plateau</h4>
  <p>Mit allen 8 Orden in der Tasche bricht das Level-Cap auf Level 62 auf. Gehe in Vertania City nach Westen auf Route 22.</p>
  <ul class="kst-bullet">
    <li>Der letzte Rivale-<img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> vor der Liga: Auf halbem Weg stellt sich dir dein Rivale zu einem brutalen <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> in den Weg. Sein Team ist komplett austrainiert und auf einem extrem hohen Level. Nutze diesen <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> als ultimativen Härtetest für dein Team.</li>
    <li>Die Kontrollpunkte: Folge dem Weg nach Norden zum großen Durchgangstor. Die Wachen kontrollieren nacheinander alle deine 8 Orden. Passierst du den letzten Posten, stehst du direkt vor dem Eingang der legendären Siegesstraße.</li>
  </ul>
</section>
<section class="kst-step">
  <h4>44. Schritt: Die Durchquerung der Siegesstraße (Victory Road) ⛰️</h4>
  <p>Die Siegesstraße ist eine riesige, mehrstöckige Höhle voller Elite-Trainer. Um sie zu durchqueren, benötigst du zwingend ein Pokémon mit der VM04 Stärke, um weiße Felsbrocken auf runde Bodenschalter zu schieben. Nur so öffnest du die blockierten Barrieren auf den höheren Ebenen.</p>
  <ul class="kst-bullet">
    <li>Das Haupt-Rätsel: Schiebe den ersten Stein direkt am Eingang nach rechts auf den Schalter. Klettere die Leitern hoch. Auf den oberen Etagen musst du Steine oft über weite Strecken schieben und sie sogar durch Löcher im <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'"> werfen, um sie auf der darunterliegenden Etage auf die Schalter zu bugsieren.</li>
    <li>Der Ausgang: Wenn du den letzten Stein im oberen Stockwerk im Loch versenkt hast, spring hinterher, schiebe ihn auf den Schalter ganz links und verlasse die Höhle im Nordosten. Du erreichst das Indigo Plateau!</li>
  </ul>
</section>
<section class="kst-step">
  <h4>45. Schritt: Die ultimative Vorbereitung für die Top Vier 🛒</h4>
  <p>Sobald du das Indigo Plateau betrittst, kannst du dein Team im Pokémon-Center heilen. Wichtig für PokeMMO: Wenn du die Hallen der Top Vier einmal betrittst, gibt es kein Zurück mehr. Du musst alle fünf Kämpfe (Top Vier + Champion) hintereinander gewinnen.</p>
  <ul class="kst-bullet">
    <li>Einkaufsliste: Gib dein gesamtes Geld für Hyperheiler, Top-Tränke und Kuhmuh-Milch aus. Da du Beleber in PokeMMO während des Kampfes gegen die Top Vier nicht einsetzen darfst (sie sind im <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'"> gesperrt!), musst du deine Pokémon vor dem virtuellen K.O. rechtzeitig hochheilen.</li>
    <li>Gehaltene Items: Statte deine Pokémon mit nützlichen Items aus. Prunusbeeren (heilen Statusprobleme) oder Schadensverstärker (wie Zauberwasser, Magnet, Krummlöffel) sind Pflicht.</li>
  </ul>
</section>
<section class="kst-step">
  <h4>46. Schritt: Die Kämpfe der Top Vier (Strategie &amp; Konter)</h4>
  <p class="kst-tableline">Mitglied &nbsp;|&nbsp; Typ-Spezialisierung &nbsp;|&nbsp; Taktischer Konter &amp; Strategie</p>
  <ol class="kst-bullet">
    <li>Lorelei	<img class="kst-type" src="types/Eis.png" alt="Eis" title="Eis" loading="lazy" onerror="this.style.display='none'"> /  <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'">	Ihr Team nutzt Hagelsturm-Kombinationen. Greife ihre <img class="kst-type" src="types/Eis.png" alt="Eis" title="Eis" loading="lazy" onerror="this.style.display='none'">-Pokémon (u.a. <span class="kst-pokemon" title="Lapras">
      <img src="sprites/131.gif" alt="Lapras" loading="lazy">
    </span>, Austos) nicht mit <img class="kst-type" src="types/Feuer.png" alt="Feuer" title="Feuer" loading="lazy" onerror="this.style.display='none'"> an, sondern nutze starke <img class="kst-type" src="types/Elektro.png" alt="Elektro" title="Elektro" loading="lazy" onerror="this.style.display='none'">-Attacken (Donnerblitz auf <span class="kst-pokemon" title="Simsala">
    <img src="sprites/065.gif" alt="Simsala" loading="lazy">
  </span>/<span class="kst-pokemon" title="Gengar">
  <img src="sprites/094.gif" alt="Gengar" loading="lazy">
</span> oder ein schnelles <img class="kst-type" src="types/Elektro.png" alt="Elektro" title="Elektro" loading="lazy" onerror="this.style.display='none'">-Pokémon).</li>
<li>Bruno	🪨 <img class="kst-type" src="types/Gestein.png" alt="Gestein" title="Gestein" loading="lazy" onerror="this.style.display='none'"> / 🥊 <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'">	Seine <span class="kst-pokemon" title="Onix">
  <img src="sprites/095.gif" alt="Onix" loading="lazy">
</span>-Pokémon haben eine vierfache Schwäche gegen <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'"> &amp; <img class="kst-type" src="types/Pflanze.png" alt="Pflanze" title="Pflanze" loading="lazy" onerror="this.style.display='none'"> (Surfer / Rasierblatt). Seine <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'">-Typen (<span class="kst-pokemon" title="Machomei">
<img src="sprites/068.gif" alt="Machomei" loading="lazy">
</span>, <span class="kst-pokemon" title="Kicklee">
<img src="sprites/106.gif" alt="Kicklee" loading="lazy">
</span>, <span class="kst-pokemon" title="Nockchan">
<img src="sprites/107.gif" alt="Nockchan" loading="lazy">
</span>) schlagen physisch extrem hart zu, werden aber von <img class="kst-type" src="types/Psycho.png" alt="Psycho" title="Psycho" loading="lazy" onerror="this.style.display='none'">- oder <img class="kst-type" src="types/Flug.png" alt="Flug" title="Flug" loading="lazy" onerror="this.style.display='none'">-Attacken sofort pulverisiert.</li>
<li>Agathe	👻 <img class="kst-type" src="types/Geist.png" alt="Geist" title="Geist" loading="lazy" onerror="this.style.display='none'"> / ☠️ <img class="kst-type" src="types/Gift.png" alt="Gift" title="Gift" loading="lazy" onerror="this.style.display='none'">	Ihre Geister (<span class="kst-pokemon" title="Gengar">
  <img src="sprites/094.gif" alt="Gengar" loading="lazy">
</span>, <span class="kst-pokemon" title="Alpollo">
<img src="sprites/093.gif" alt="Alpollo" loading="lazy">
</span>) sind in PokeMMO rasend schnell und nutzen Attacken wie Hypnose und Traumfresser. Da all ihre Pokémon den Zweittyp <img class="kst-type" src="types/Gift.png" alt="Gift" title="Gift" loading="lazy" onerror="this.style.display='none'"> besitzen, ist ein schnelles <img class="kst-type" src="types/Psycho.png" alt="Psycho" title="Psycho" loading="lazy" onerror="this.style.display='none'">-Pokémon (<span class="kst-pokemon" title="Simsala">
<img src="sprites/065.gif" alt="Simsala" loading="lazy">
</span>) oder Erdbeben hier die absolute Geheimwaffe.</li>
<li>Siegfried	🐉 <img class="kst-type" src="types/Drache.png" alt="Drache" title="Drache" loading="lazy" onerror="this.style.display='none'">	Siegfrieds <span class="kst-pokemon" title="Dragoran">
  <img src="sprites/149.gif" alt="Dragoran" loading="lazy">
</span> und <span class="kst-pokemon" title="Garados">
<img src="sprites/130.gif" alt="Garados" loading="lazy">
</span> nutzen Drachentanz, um ihren Angriff und ihre Initiative ins Unermessliche zu steigern. Du musst sie besiegen, bevor sie sich hochbuffen. Nutze <img class="kst-type" src="types/Eis.png" alt="Eis" title="Eis" loading="lazy" onerror="this.style.display='none'">-Attacken (Eisstrahl von <span class="kst-pokemon" title="Lapras">
<img src="sprites/131.gif" alt="Lapras" loading="lazy">
</span>/<span class="kst-pokemon" title="Turtok">
<img src="sprites/009.gif" alt="Turtok" loading="lazy">
</span>), da diese vierfachen Schaden gegen seine Drachen anrichten.</li>
</ol>
</section>
<section class="kst-step">
  <h4>47. Schritt: Der finale Kampf gegen den Champion 👑</h4>
  <p>Hast du die Top Vier bezwungen, betrittst du den Thronsaal. Dort wartet jedoch nicht der Titel auf dich – dein Rivale war schneller und hat sich bereits vor wenigen Minuten zum Champion gekrönt!</p>
  <ul class="kst-bullet">
    <li>Das gegnerische Team: Er nutzt das perfekte Gegenstück zu deinem Team. Seine Pokémon (darunter das gegnerische Starter-Pokémon, <span class="kst-pokemon" title="Tauboss">
      <img src="sprites/018.gif" alt="Tauboss" loading="lazy">
    </span>, <span class="kst-pokemon" title="Rizeros">
    <img src="sprites/112.gif" alt="Rizeros" loading="lazy">
  </span>, <span class="kst-pokemon" title="Simsala">
  <img src="sprites/065.gif" alt="Simsala" loading="lazy">
</span>, <span class="kst-pokemon" title="Garados">
<img src="sprites/130.gif" alt="Garados" loading="lazy">
</span>/<span class="kst-pokemon" title="Arkani">
<img src="sprites/059.gif" alt="Arkani" loading="lazy">
</span>) decken jeden einzelnen Typen im Spiel perfekt ab.</li>
<li>Die KI in PokeMMO: Der Champion wechselt seine Pokémon extrem klug aus. Sieht er, dass du eine effektive Attacke vorbereitest, fängt er den Schaden mit einem resistenten Pokémon ab.</li>
</ul>
<h5>Die Sieges-Taktik:</h5>
<ol class="kst-bullet">
  <li>Konter das Lead-Pokémon: Er startet meist mit <span class="kst-pokemon" title="Tauboss">
    <img src="sprites/018.gif" alt="Tauboss" loading="lazy">
  </span>. Schalte es sofort mit einer <img class="kst-type" src="types/Elektro.png" alt="Elektro" title="Elektro" loading="lazy" onerror="this.style.display='none'">- oder <img class="kst-type" src="types/Eis.png" alt="Eis" title="Eis" loading="lazy" onerror="this.style.display='none'">-Attacke aus.</li>
  <li>Nutze <span class="kst-pokemon" title="Relaxo">
    <img src="sprites/143.gif" alt="Relaxo" loading="lazy">
  </span> als Schutzschild: Wenn der Champion ein gefährliches Spezial-Angriffs-Pokémon wie <span class="kst-pokemon" title="Simsala">
  <img src="sprites/065.gif" alt="Simsala" loading="lazy">
</span> einwechselt, schicke dein <span class="kst-pokemon" title="Relaxo">
<img src="sprites/143.gif" alt="Relaxo" loading="lazy">
</span> in den <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'">. Dank seiner gigantischen KP und Spezial-Verteidigung hält es jeden Treffer aus, während du mit Bodyslam oder Knirscher konterst.</li>
<li>Das Finale: Halte deine Typen-Vorteile aufrecht. Lass dich nicht durch seine Wechsel-Taktiken verwirren. Setze Genesung und Hyperheiler klug zwischen den Runden ein.</li>
</ol>
<p>Sobald sein letztes Pokémon kampfunfähig zu <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'"> geht, hast du es geschafft. Professor Eich betritt den Raum, gratuliert dir und führt dich in die Halle der Ruhmeshalle. Deine Pokémon werden registriert, der Abspann läuft – du hast die Kanto-Story von PokeMMO erfolgreich gemeistert!</p>
<p>Herzlichen Glückwunsch!</p>
</section>
<section class="kst-step">
  <h4>48. Schritt: Der Rubin auf Eiland 1 &amp; Der Bunt-Pass 💎</h4>
  <p>Fliege nach Orania City und nimm die Fähre nach Eiland 1. Sprich mit Celio im PC-Zentrum. Er bittet dich, einen seltenen Edelstein zu finden.</p>
  <ol class="kst-bullet">
    <li>Gehe zum Glutberg (Norden von Eiland 1).</li>
    <li>Wo zuvor die zwei Team Rocket Rüpel standen, ist nun ein Höhleneingang in der Felswand frei.</li>
    <li>Durchquere die Höhle (du benötigst Stärke) und sammle am tiefsten Punkt den roten Rubin auf.</li>
    <li>Bringe den Rubin zu Celio. Als Dank überreicht er dir den Bunt-Pass, mit dem die Fähre ab jetzt auch die restlichen Inseln (4, 5, 6 und 7) ansteuert!</li>
  </ol>
</section>
<section class="kst-step">
  <h4>49. Eiland (Four Island) – Das Eis-Abenteuer &amp; Lorelei ❄️</h4>
  <p>Auf Eiland 4 angekommen, triffst du direkt auf deinen Rivalen, der dich jedoch dieses Mal nicht herausfordert.</p>
  <ul class="kst-bullet">
    <li>Die Eiskaskadenhöhle (Icefall Cave): Wandere in den Osten der Insel und betrete die Höhle. Hier musst du über brüchiges <img class="kst-type" src="types/Eis.png" alt="Eis" title="Eis" loading="lazy" onerror="this.style.display='none'"> rutschen und die VM07 Kaskade finden. Bringe sie einem <img class="kst-type" src="types/Wasser.png" alt="Wasser" title="Wasser" loading="lazy" onerror="this.style.display='none'">-Pokémon bei, um den Wasserfall in der Höhle hinaufzuschwimmen.</li>
    <li>Team Rocket &amp; Lorelei: Am Ende der Höhle triffst du auf Lorelei (von den Top Vier), die versucht, Team Rocket Rüpel daran zu hindern, wilde Pokémon zu stehlen. Hilf ihr im <img class="kst-type" src="types/Kampf.png" alt="Kampf" title="Kampf" loading="lazy" onerror="this.style.display='none'">! Nach dem Sieg erfährst du, dass Team Rocket eine große Basis auf Eiland 5 betreibt.</li>
  </ul>
</section>
</div>
<div class="kst-page" data-page="6" hidden>
  <section class="kst-step">
    <h4>50. Eiland (Five Island) – Die Rocket-Lagerhalle 🚀</h4>
    <p>Diese Insel besteht aus vielen kleinen, umliegenden Wasserrouten und Inselchen.</p>
    <ul class="kst-bullet">
      <li>Das Rocket-Lager: Im Osten der Insel befindet sich das schwer bewachte Hauptquartier von Team Rocket. Um das elektronische Tor zu öffnen, benötigst du zwei Passwörter. Das erste Passwort hast du bereits auf Eiland 4 von den Rüpeln belauscht – das zweite Passwort fehlt dir noch. Du musst zuerst Eiland 6 erkunden, um Einlass zu finden.</li>
    </ul>
  </section>
  <section class="kst-step">
    <h4>51. Eiland (Six Island) – Das Saphir-Rätsel 🔮</h4>
    <p>Eiland 6 ist riesig und bietet eine große Wildnis im Süden (Ruinen-Tal).</p>
    <ul class="kst-bullet">
      <li>Das Wandelthal &amp; Die Punktruine: Folge dem Weg nach Süden durch das Gras, bis du vor einer alten, goldenen Steintür stehst. Auf der Tür sind Blindenschrift-Zeichen (Braille) eingraviert.</li>
      <li>Das Tor öffnen: Setze vor der Tür die Attacke Zerschneider ein. Die Tür bricht auf. Lass dich im Inneren der Ruine durch die Löcher fallen (immer in der Reihenfolge der Braille-Schilder: Oben, Links, Rechts, Unten).</li>
      <li>Der Diebstahl: Am <img class="kst-type" src="types/Boden.png" alt="Boden" title="Boden" loading="lazy" onerror="this.style.display='none'"> der Ruine findest du den blauen Saphir. Doch bevor du ihn einpacken kannst, taucht der hinterlistige Forscher Gideon auf, klaut dir den Stein vor der Nase weg und verrät dir dabei versehentlich das zweite Passwort für das Rocket-Lager auf Eiland 5!</li>
    </ul>
    <h5>Rückkehr zu Eiland 5: Das Finale gegen Team Rocket:</h5>
    <p>Fliege zurück nach Eiland 5 und öffne das Lagertor mit den beiden Passwörtern. Kämpfe dich durch die Fließband-Rätsel und besiege die Rocket-Vorstände sowie den Forscher Gideon. Nach seiner Niederlage gibt er dir den Saphir zurück. Team Rocket ist damit in Kanto endgültig geschichte!</p>
  </section>
  <section class="kst-step">
    <h4>52. Eiland (Seven Island) – Der Trainerturm &amp; Die Taniby-Ruinen 🏛️</h4>
    <p>Nimm die Fähre zur letzten Insel. Eiland 7 ist das Paradies für erfahrene Trainer.</p>
    <ul class="kst-bullet">
      <li>Der Trainerturm: Im Norden der Insel steht ein riesiger Kampfturm, in dem du deine strategischen Fähigkeiten in aufeinanderfolgenden Kämpfen unter Beweis stellen kannst.</li>
      <li>Die Icognito-Ruinen (Taniby Ruins): Wandere nach Süden über die Schlucht bis zu den sieben Ruineninseln im Meer. Löse das Stein-Rätsel in der Schluchtbox (schiebe alle runden Steine mit Stärke in die Vertiefungen), um die Kammern zu aktivieren. Ab jetzt kannst du in den Ruinen alle verschiedenen Formen von Icognito fangen.</li>
    </ul>
    <h5>Der finale Abschluss:</h5>
    <p>Bringe den blauen Saphir zurück zu Celio auf Eiland 1. Er verbindet den Rubin und den Saphir miteinander. Du hast die Story in Kanto nun vollständig abgeschlossen!</p>
  </section>
</div>
</div>
<div class="kst-pagination">
  <button class="kst-prev" type="button">← Zurück</button>
  <span class="kst-page-label">Abschnitt 1 von 6</span>
  <button class="kst-next" type="button">Weiter →</button>
</div>
</div>`;


function inject() {
  const root = document.getElementById("content");
  if (!root) return;

  const banner = root.querySelector(".region-banner h2");
  if (
    !banner ||
    !banner.textContent.trim().toLocaleLowerCase("de").startsWith("kanto")
  ) {
    return;
  }

  const accordions = [...root.querySelectorAll("details.region-accordion")];
  const target = accordions.find((accordion) => {
    const summary = accordion.querySelector("summary");
    return (
      summary &&
      summary.textContent.toLocaleLowerCase("de").includes("story & tipps")
    );
  });
  if (!target) return;

  const body = target.querySelector(".region-accordion-content");
  if (!body || body.dataset.kantoStoryInjected === "true") return;

  // Den Story-&-Tipps-Container beim Einfügen geschlossen lassen.
  target.open = false;
  body.innerHTML = content;
  body.dataset.kantoStoryInjected = "true";

  const pages = [...body.querySelectorAll(".kst-page")];
  const controls = body.querySelector(".kst-pagination");
  let activePage = 0;

  function showPage(index) {
    activePage = Math.max(0, Math.min(index, pages.length - 1));

    pages.forEach((page, pageIndex) => {
      page.hidden = pageIndex !== activePage;
    });

    const previousButton = controls.querySelector(".kst-prev");
    const nextButton = controls.querySelector(".kst-next");
    const pageLabel = controls.querySelector(".kst-page-label");

    previousButton.disabled = activePage === 0;
    nextButton.disabled = activePage === pages.length - 1;
    pageLabel.textContent = `Abschnitt ${activePage + 1} von ${pages.length}`;
    previousButton.style.visibility = activePage === 0 ? "hidden" : "visible";
    nextButton.textContent =
      activePage === pages.length - 1 ? "Ende" : "Weiter →";

    // Bei jedem Abschnittswechsel an den Anfang der Liste scrollen.
    const header = target.querySelector("summary") || target;
    const scrollTop = header.getBoundingClientRect().top + window.scrollY - 12;
    window.scrollTo({
      top: Math.max(0, scrollTop),
      behavior: "smooth",
    });
  }

  controls
    .querySelector(".kst-prev")
    .addEventListener("click", () => showPage(activePage - 1));
  controls
    .querySelector(".kst-next")
    .addEventListener("click", () => showPage(activePage + 1));

  showPage(0);
}

function start() {
  inject();

  const contentRoot = document.getElementById("content");
  if (contentRoot) {
    new MutationObserver(inject).observe(contentRoot, {
      childList: true,
      subtree: true,
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}

document.addEventListener("click", (event) => {
  if (event.target.closest('.nav-link[data-page="kanto"]')) {
    setTimeout(inject, 0);
  }
});

window.KantoStoryGuide = { inject };
})();