/* Ausführlicher Guide: Alpha-Pokémon (PokeMMO) */
(function () {
  window.PokedexInfoPages = window.PokedexInfoPages || {};
  window.PokedexInfoPages['alpha-pokemon'] = {
    render(container) {
      container.innerHTML = `
      <div class="eyebrow">PokeMMO · Begegnungen & Jagd</div>
      <h1 class="page-title">🔴 Alpha-Pokémon – finden, besiegen und fangen</h1>
      <p class="page-intro">Alpha-Pokémon sind besonders auffällige und anspruchsvolle Begegnungen. Dieser Guide erklärt, wie du Meldungen richtig liest, dich vorbereitest und den Fang möglichst sicher durchführst.</p>
      <style>
      .guide-wrap{display:grid;gap:16px}.guide-panel{background:var(--panel,rgba(255,255,255,.035));border:1px solid var(--border,rgba(148,163,184,.2));border-radius:14px;padding:18px}.guide-panel h2{margin:0 0 10px;font-size:19px}.guide-panel h3{margin:14px 0 6px;font-size:15px}.guide-panel p,.guide-panel li{line-height:1.65}.guide-panel ul,.guide-panel ol{padding-left:22px;margin:8px 0}.guide-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.guide-callout{border-left:4px solid var(--accent,#ef4444);background:rgba(239,68,68,.08);padding:13px 15px;border-radius:9px;margin-top:12px}.guide-tag{display:inline-block;padding:4px 9px;border-radius:999px;background:rgba(148,163,184,.12);margin:3px 5px 3px 0;font-size:12px}.guide-link{color:var(--accent,#60a5fa);font-weight:600}.guide-step{font-weight:700;color:var(--accent,#60a5fa)}
      </style>
      <div class="guide-wrap">
        <section class="guide-panel"><h2>Was ist ein Alpha?</h2>
          <p>Ein Alpha ist eine besondere, deutlich erkennbare Begegnung: Das Pokémon ist größer als seine normale Form und im Kampf durch seine auffällige Alpha-Kennzeichnung zu erkennen. Alphas sind stärker als gewöhnliche wilde Pokémon und sollten nicht wie ein normaler Routenfund behandelt werden.</p>
          <div class="guide-callout"><strong>Wichtig:</strong> Alpha-Meldungen sind zeitkritisch. Prüfe immer die aktuellste Meldung mit Pokémon, Region, Fundort und Zeitfenster, bevor du losreist. Eine alte Meldung ist keine Garantie, dass das Alpha noch da ist.</div>
          <span class="guide-tag">Besondere Begegnung</span><span class="guide-tag">Anspruchsvoller Kampf</span><span class="guide-tag">Zeitkritisch</span>
        </section>
        <section class="guide-panel"><h2>📣 Sofortmeldungen auf unserem Discord</h2>
          <p><strong>Unser Discord wird über Alphapedia automatisch mit Alpha-Meldungen versorgt.</strong> Sobald eine bestätigte Alpha-Meldung über die eingerichtete Alphapedia-Webhook-Verbindung veröffentlicht wird, erscheint sie in unserem Discord-Kanal. Du musst dafür nicht ständig die Alphapedia-Seite aktualisieren.</p>
          <p>Die Discord-Nachricht enthält – soweit von Alphapedia mitgeliefert – Pokémon, Region, Ort sowie zusätzliche Angaben wie Shiny-Tier und Zeitinformationen. Öffne bei Unsicherheit die Originalmeldung, denn Zeitfenster und Status können sich ändern.</p>
          <p><a class="guide-link" href="https://alpha.pokemmotools.org/" target="_blank" rel="noopener noreferrer">Alphapedia öffnen</a> · <a class="guide-link" href="https://alpha.pokemmotools.org/help" target="_blank" rel="noopener noreferrer">Alphapedia-Hilfe</a></p>
        </section>
        <div class="guide-grid">
          <section class="guide-panel"><h2>🧭 Meldung richtig lesen</h2><ul>
            <li><strong>Pokémon:</strong> Welches Alpha gemeldet wurde.</li><li><strong>Region:</strong> Kanto, Johto, Hoenn, Sinnoh oder Einall.</li><li><strong>Ort:</strong> Route, Höhle oder anderes Gebiet. Nutze die Karte und den passenden Eingang.</li><li><strong>VM erforderlich:</strong> Prüfe vor der Reise, ob ein Hindernis oder eine benötigte Fähigkeit/VM den Zugang blockiert.</li><li><strong>Zeit:</strong> Beachte veröffentlichte Spawn- und Endzeiten. Zeitzonen können eine Rolle spielen.</li><li><strong>Shiny-Tier:</strong> Ein Einordnungswert für die Shiny-Jagd, keine Garantie für ein Shiny.</li>
          </ul></section>
          <section class="guide-panel"><h2>🎒 Vorbereitung</h2><ul>
            <li>Nimm ein ausreichend trainiertes Team mit und heile vor dem Betreten des Gebiets.</li><li>Packe genügend Pokébälle ein; wähle den Ball passend zu Pokémon, Gebiet und Fangstrategie.</li><li>Lege Heilitems und AP-Wiederherstellung bereit.</li><li>Ein Pokémon mit <strong>Trugschlag</strong> hilft, die KP kontrolliert zu senken.</li><li>Ein Statusverursacher mit Schlaf oder Paralyse kann den Fang erleichtern, sofern die Attacke beim Ziel funktioniert.</li><li>Prüfe Attacken, Fähigkeiten und mögliche Gefahren des gemeldeten Alpha-Pokémon im Pokédex.</li>
          </ul></section>
        </div>
        <section class="guide-panel"><h2>⚔️ Schritt-für-Schritt: Alpha sicher angehen</h2><ol>
          <li><span class="guide-step">Meldung prüfen:</span> Kontrolliere, ob die Meldung aktuell ist und ob der Fundort eindeutig angegeben wurde.</li>
          <li><span class="guide-step">Reise vorbereiten:</span> Heile dein Team, kaufe Bälle und nimm die nötigen Items mit.</li>
          <li><span class="guide-step">Alpha finden:</span> Suche am genannten Ort nach dem auffälligen Pokémon. Verwechsle es nicht mit normalen Begegnungen derselben Art.</li>
          <li><span class="guide-step">Kampf kontrollieren:</span> Beobachte KP, Status und Kampfverlauf. Nutze Trugschlag und Status nur, wenn es taktisch sicher ist.</li>
          <li><span class="guide-step">Fangen:</span> Wirf Bälle, solange die Fangchance vertretbar ist. Halte dein Team am Leben und vermeide unnötige Risiken.</li>
          <li><span class="guide-step">Ergebnis teilen:</span> Wenn du die Meldung bestätigst oder eine neue Beobachtung machst, nutze den vorgesehenen Community-/Discord-Kanal und kennzeichne unbestätigte Angaben klar.</li>
        </ol><div class="guide-callout"><strong>Team-Tipp:</strong> Ein zuverlässiger Trugschlag-Nutzer, ein Status-Pokémon und ein defensiver Wechselpartner sind eine gute Grundidee. Passe das Team aber an die konkrete Alpha-Art und ihre Attacken an.</div></section>
        <div class="guide-grid">
          <section class="guide-panel"><h2>🎁 Was ist besonders?</h2><p>Alphas sind als spezielle Begegnungen begehrt. Community-Guides beschreiben unter anderem garantierte perfekte IVs und die versteckte Fähigkeit beim Fang. Prüfe bei spielrelevanten Änderungen immer die aktuelle Spielversion und die verlinkten Quellen, statt dich auf alte Erfahrungswerte zu verlassen.</p></section>
          <section class="guide-panel"><h2>⚠️ Häufige Fehler</h2><ul><li>Eine ältere Discord-Meldung mit einem noch aktiven Spawn verwechseln.</li><li>Ohne genügend Bälle oder Heilitems losziehen.</li><li>Das Alpha unterschätzen und das Team nicht vorbereiten.</li><li>Shiny-Tier als tatsächliche Shiny-Wahrscheinlichkeit missverstehen.</li><li>Eine unbestätigte Sichtung als bestätigten Spawn weitergeben.</li></ul></section>
        </div>
        <section class="guide-panel"><h2>❓ Häufige Fragen</h2>
          <h3>Wo sehe ich das nächste Alpha?</h3><p>Auf Alphapedia sowie in unserem Discord. Die Discord-Webhook-Meldung ist für schnelle Hinweise gedacht; die Alphapedia-Seite liefert ergänzende Listen, Status und Historie.</p>
          <h3>Ist jedes Alpha garantiert fangbar?</h3><p>Ein Fangversuch kann scheitern. Plane genügend Bälle ein und sichere den Kampf mit einem passenden Team ab.</p>
          <h3>Ist das Shiny-Tier eine Fang- oder Shiny-Garantie?</h3><p>Nein. Es ist eine Klassifizierung für die Einordnung des Pokémon im Shiny-Kontext und keine Zusage, dass ein Shiny erscheint.</p>
          <h3>Kann ich eine alte Meldung noch nutzen?</h3><p>Nur nach Prüfung des aktuellen Status. Zeitfenster und Verfügbarkeit können bereits abgelaufen sein.</p>
        </section>
        <section class="guide-panel"><h2>Weiterführende Seiten</h2><p><a class="guide-link" href="https://alpha.pokemmotools.org/" target="_blank" rel="noopener noreferrer">Alphapedia – Live-Status, Alpha-Liste und Historie</a></p><p><a class="guide-link" href="https://forums.pokemmo.com/index.php?/topic/197731-alphapedia-real-time-alphaswarm-pok%C3%A9mon-notifications-and-history-for-pc-mobile/" target="_blank" rel="noopener noreferrer">Vorstellung und Funktionsübersicht von Alphapedia im PokeMMO-Forum</a></p><button class="back-button" type="button" data-open-pokedex>Zum Pokédex</button></section>
      </div>`;
      container.querySelector('[data-open-pokedex]')?.addEventListener('click', () => { if (typeof window.showWikiPage === 'function') window.showWikiPage('pokedex'); else document.querySelector('[data-page="pokedex"]')?.click(); });
    }
  };
})();
