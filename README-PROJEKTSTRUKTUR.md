# PokeMMO Community-Wiki – Projektstruktur

## Grundsatz

Das bestehende Erscheinungsbild und die vorhandenen relativen Bildpfade bleiben erhalten.
Bilddateien müssen nicht im Quellarchiv enthalten sein, damit ihre Verweise im Code bestehen bleiben.

## Ordner

- `index.html` – Grundgerüst der Seite, Navigation und Einbindung der Module
- `css/wiki.css` – bisheriges zentrales Design (aus dem HTML ausgelagert, unverändert)
- `js/app.js` – Navigation, Seiten-Routing und Farbauswahl
- `modules/` – einzelne Inhaltsbereiche und Funktionen
- `sprites/` – Pokémon-GIFs, Dateinamen nach Pokédexnummer (z. B. `001.gif`)
- `types/` – Typ-Symbole
- `images/` – Karten, Logos und weitere vorhandene Bildressourcen

## Inhalte ergänzen

### Neue Wiki-Seite / neues Modul

1. Neue Datei unter `modules/` anlegen, z. B. `modules/mein-guide.js`.
2. Das Modul stellt eine Render-Funktion auf `window` bereit.
3. Die Datei in `index.html` bei den anderen Modul-Skripten einbinden.
4. In der Navigation einen Button mit `data-page="mein-guide"` ergänzen.
5. In `js/app.js` im `showPage()`-Router den passenden Modul-Aufruf ergänzen.

Minimalbeispiel:

```js
(function () {
  function render(root) {
    root.innerHTML = `
      <div class="eyebrow">Guides</div>
      <h1 class="page-title">Mein Guide</h1>
      <p class="page-intro">Kurze Beschreibung.</p>
    `;
  }

  window.MeinGuideModule = { render };
})();
```

Router-Aufruf:

```js
} else if (page === 'mein-guide') {
  window.MeinGuideModule.render(document.getElementById('content'));
} else {
```

### Pokémon-GIFs

Die vorhandene Konvention lautet:

```js
const spritePath = id => `sprites/${String(id).padStart(3, '0')}.gif`;
```

Diese Pfadkonvention bitte beibehalten. Die GIFs werden nicht in die Module kopiert.

### Teambuilder

- Modul: `modules/teambuilder.js`
- Verwendet `window.pokedexDaten` und die vorhandenen Pokémon-GIFs.
- Teamdaten werden lokal im Browser gespeichert.
- Exportformate: HTML-Übersicht, JSON-Teamdaten und JavaScript-Datei zur späteren Einbindung.

### Roaming-Kalender

- Modul: `modules/roaming-calendar.js`
- Monatsdaten und FAQ sind im Modul gebündelt.
- Die aktuelle Monatskarte wird automatisch hervorgehoben.

## Start

- Browser: `index.html` über einen lokalen Webserver öffnen.
- Electron: wie bisher über `npm start` starten.

Für lokale Webserver z. B.:

```bash
python -m http.server 8080
```

Dann `http://localhost:8080` öffnen.
