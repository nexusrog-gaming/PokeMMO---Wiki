(function () {

    const safe = value =>
        String(value ?? '').replace(/[&<>"']/g, c => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[c]));

    function render(root, key, onOpenPokemon, forceOpenAccordionTitle = '') {

        // Beim Aktualisieren nach einer Starterwahl den geöffneten Bereich erhalten.
        // Sonst wird durch root.innerHTML die Rivale-Ansicht geschlossen.
        const previouslyOpenAccordions = new Set(
            Array.from(root.querySelectorAll('details.region-accordion[open]'))
                .map(details => (details.querySelector('summary')?.textContent || '').trim())
                .filter(Boolean)
        );
        // Beim Wechsel des Rivalen-Starters den auslösenden Accordion-Bereich
        // ausdrücklich offen halten – unabhängig vom zuvor gespeicherten Zustand.
        if (forceOpenAccordionTitle) previouslyOpenAccordions.add(String(forceOpenAccordionTitle).trim());

        const dataContainer = window.RegionData || {};
        const originalKey = String(key || '').trim();
        const lowerKey = originalKey.toLowerCase();

        // Sucht tolerant nach "Kanto" oder "kanto"
        const r = dataContainer[originalKey] || dataContainer[lowerKey];

        if (!r) {
            root.innerHTML = `
                <div class="empty-state">
                    Diese Region konnte nicht geladen werden. (Gesuchter Schlüssel: "${safe(originalKey)}")
                </div>`;
            return;
        }

        // Globalen Pokédex abgreifen
        const db = window.pokedexDaten || {};
        const availableStarterIds = (r.starters || []).map(id => String(id).trim().padStart(3, '0'));
        const storedStarter = (() => {
            try {
                const regional = localStorage.getItem('pokemmoSelectedStarter:' + lowerKey) || '';
                const global = localStorage.getItem('pokemmoSelectedStarter') || '';
                if (regional && availableStarterIds.includes(regional)) return regional;
                if (global && availableStarterIds.includes(global)) return global;
            } catch (_) {}
            return '';
        })();
        const defaultStarter = availableStarterIds.length ? availableStarterIds[0] : '';
        const selectedStarterId = storedStarter || defaultStarter;
        const selectedStarterInfo = db[selectedStarterId] || {};
        const selectedStarterName = selectedStarterInfo.name || ({
            '001':'Bisasam','004':'Glumanda','007':'Schiggy',
            '152':'Endivie','155':'Feurigel','158':'Karnimani',
            '252':'Geckarbor','255':'Flemmli','258':'Hydropi',
            '387':'Chelast','390':'Panflam','393':'Plinfa',
            '495':'Serpifeu','498':'Floink','501':'Ottaro'
        })[selectedStarterId] || 'Nicht ausgewählt';

        // Lokale Fallbacks für Namen
        const kantoNamen = { "001": "Bisasam", "004": "Glumanda", "007": "Schiggy" };
        const johtoNamen = { "152": "Endivie", "155": "Feurigel", "158": "Karnimani" };
        const hoennNamen = { "252": "Geckarbor", "255": "Flemmli", "258": "Hydropi" };
        const sinnohNamen = { "387": "Chelast", "390": "Panflam", "393": "Plinfa" };
        const einallNamen = { "495": "Serpifeu", "498": "Floink", "501": "Ottaro" };
        // Starter-Pokémon Buttons dynamisch generieren
        const startersHtml = (r.starters || [])
            .map(id => {
                const cleanId = String(id).trim().padStart(3, '0');
                const pokemonInfo = db[cleanId] || db[id] || {};
                const pokemonName = pokemonInfo.name || kantoNamen[cleanId] || johtoNamen[cleanId] || hoennNamen[cleanId] || sinnohNamen[cleanId] || einallNamen[cleanId] || 'Unbekannt';

                return `
                    <button class="region-pokemon"
                            data-pokemon="${cleanId}"
                            title="Pokédex-Details für ${safe(pokemonName)} öffnen"
                            style="display: inline-flex; flex-direction: column; align-items: center; justify-content: center; padding: 12px; height: auto; min-height: 120px; width: 120px;">

                        <img src="sprites/${cleanId}.gif"
                             alt="${safe(pokemonName)}"
                             onerror="this.style.visibility='hidden'"
                             style="max-width: 65px; height: 65px; object-fit: contain; margin-bottom: 8px;">

                        <div class="pokemon-meta" style="display: block; width: 100%; text-align: center;">
                            <strong style="display: block; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: inherit;">
                                ${safe(pokemonName)}
                            </strong>
                        </div>

                    </button>
                `;
            })
            .join('');

        // Region-Abschnitte stabil generieren
        let sectionsHtml = '';
        let rivalStarterSelectorRendered = false;
        // Die bisherige Sektion „Routen & Fundorte“ wird in allen Regionen ausgeblendet.
        // Direkt nach „Arenen & Orden“ wird eine neue Sektion „Top IV & Champion“ ergänzt.
        const sections = (r.sections || []).filter(section =>
            section.key !== 'routes' && section.title !== 'Routen & Fundorte'
        );
        const gymIndex = sections.findIndex(section => section.key === 'gyms');
        if (gymIndex !== -1 && !sections.some(section => section.key === 'top-iv-champion')) {
            sections.splice(gymIndex + 1, 0, {
                key: 'top-iv-champion',
                title: 'Top IV',
                text: 'Hier findest du die Top-IV-Pokémon und Informationen zum Champion dieser Region.'
            });
        }
        // Die Registerkarte „Rivale“ muss auch dann erscheinen, wenn sie in den
        // Regionsdaten noch nicht als eigener Abschnitt angelegt wurde.
        if (!sections.some(section => String(section.key || '').toLowerCase() === 'rival' || /rivale/i.test(String(section.title || '')))) {
            const rivalData = r.rival || r.rivalData || {};
            sections.push({
                key: 'rival',
                title: 'Rivale',
                text: rivalData.text || 'Hier findest du die Begegnungen und Pokémon-Teams deines Rivalen in dieser Region.',
                rivalData,
                trainers: Array.isArray(rivalData.trainers) ? rivalData.trainers : []
            });
        }

        // Gewünschte Registerkarten-Reihenfolge für alle Regionen:
        // Story und Tipps → Starter-Pokémon → Karte & wichtige Orte → Arenen & Orden → Top IV → Rivale
        const tabPriority = [
            section => /story|tipps/.test(String(section.key || '').toLowerCase()) || /story und tipps/i.test(String(section.title || '')),
            section => ['starter', 'starters'].includes(String(section.key || '').toLowerCase()) || /starter-pokémon/i.test(String(section.title || '')),
            section => String(section.key || '').toLowerCase() === 'map' || /karte.*wichtige ort/i.test(String(section.title || '')),
            section => String(section.key || '').toLowerCase() === 'gyms' || /arena.*orden/i.test(String(section.title || '')),
            section => String(section.key || '').toLowerCase() === 'top-iv-champion' || /^top iv/i.test(String(section.title || '')),
            section => String(section.key || '').toLowerCase() === 'rival' || /rivale/i.test(String(section.title || ''))
        ];
        const priorityOf = section => {
            const index = tabPriority.findIndex(matches => matches(section));
            return index === -1 ? tabPriority.length : index;
        };
        sections.sort((a, b) => priorityOf(a) - priorityOf(b));

        for (let i = 0; i < sections.length; i++) {
            const s = sections[i];
            const keepThisAccordionOpen = previouslyOpenAccordions.has(String(s.title || '').trim());
            const isRivalSection = String(s.key || '').toLowerCase() === 'rival' || /rivale/i.test(String(s.title || ''));
            const isDefaultOpen = previouslyOpenAccordions.size === 0 && i === 0 && s.key !== 'starter' && s.title !== 'Starter-Pokémon';
            // Die Rivalen-Übersicht bleibt auch nach einem vollständigen Render geöffnet.
            // Die Starterauswahl rendert die Region neu; dadurch darf der Rivale-Container
            // nicht wieder in den geschlossenen Ausgangszustand fallen.
            const isOpen = (isRivalSection || keepThisAccordionOpen || isDefaultOpen) ? 'open' : '';

            sectionsHtml += '<details class="region-accordion" ' + isOpen + '>';
            sectionsHtml += '  <summary>';
            sectionsHtml += '    <span>' + safe(s.title) + '</span>';
            sectionsHtml += '    <span class="accordion-plus" aria-hidden="true">＋</span>';
            sectionsHtml += '  </summary>';
            sectionsHtml += '  <div class="region-accordion-content" style="overflow: visible !important; padding: 20px !important;">';
            // Layout für mehrere Karten (z. B. Kanto Hauptübersichten)
            if (s.images && Array.isArray(s.images)) {
                sectionsHtml += '<div class="region-images-layout" style="display: flex; flex-direction: column; gap: 40px; margin: 60px 0 30px 0; width: 100%; align-items: center; overflow: visible !important;">';
                
                if (s.images.length > 0) {
                    const imgUrl1 = s.images[0];
                    const altText1 = safe(s.imageAlt || s.title) + ' - Hauptkarte';
                    sectionsHtml += '<img class="region-section-image" src="' + safe(imgUrl1) + '" alt="' + altText1 + '" onerror="this.style.display=\'none\'" style="width: 100% !important; max-width: 700px !important; height: auto !important; object-fit: contain !important; background: transparent !important; display: block !important; margin: 0 auto !important; padding: 0 !important; border: none !important; box-shadow: none !important; transform: scale(1.8) !important; transform-origin: center center !important;">';
                }
                
                if (s.images.length > 1) {
                    sectionsHtml += '<div class="region-sub-images" style="display: flex; flex-direction: row; flex-wrap: wrap; justify-content: center; gap: 30px; width: 100%; margin-top: 150px; overflow: visible !important;">';
                    for (let j = 1; j < s.images.length; j++) {
                        const imgUrl = s.images[j];
                        const altTextSub = safe(s.imageAlt || s.title) + ' - Inselkarte ' + j;
                        sectionsHtml += '<img class="region-section-image" src="' + safe(imgUrl) + '" alt="' + altTextSub + '" onerror="this.style.display=\'none\'" style="width: 45% !important; max-width: 400px !important; min-width: 250px !important; height: auto !important; object-fit: contain !important; background: transparent !important; padding: 0 !important; border: none !important; box-shadow: none !important; flex-grow: 1 !important;">';
                    }
                    sectionsHtml += '</div>';
                }
                
                sectionsHtml += '</div>';
            } 
            // Layout für Einzelkarte (z. B. Johto & Hoenn)
            else if (s.image) {
                sectionsHtml += '<div class="region-single-image-wrapper" style="width: 100%; display: flex; justify-content: center; padding: 80px 0; box-sizing: border-box !important; overflow: visible !important;">';
                sectionsHtml += '  <img class="region-section-image" src="' + safe(s.image) + '" alt="' + safe(s.imageAlt || s.title) + '" onerror="this.style.display=\'none\'" style="width: 100% !important; max-width: 700px !important; height: auto !important; display: block !important; background: transparent !important; padding: 0 !important; border: none !important; box-shadow: none !important; transform: scale(1.5) !important; transform-origin: center center !important;">';
                sectionsHtml += '</div>';
            }

            // Textinhalt der Sektion
            sectionsHtml += '    <p>' + safe(s.text || 'Hier kannst du eigene Informationen, Bilder, Fundorte und Tipps ergänzen.') + '</p>';

            // ---- CHRONOLOGISCHE REGISTERKARTEN IM MAP-ABSCHNITT (3 ABSCHNITTE) ----
            if (s.key === 'map' && s.locations) {
                // Story-Reihenfolge: Routen und wichtige Orte werden in der Reihenfolge
                // des regulären Spielfortschritts angezeigt; unbekannte Einträge bleiben erhalten.
                const storyNames = {
                  johto: ['Neuborkia','Route 29','Rosalia City','Route 30','Route 31','Viola City','Knofensa-Turm','Route 32','Einheitstunnel','Azalea City','Flegmon-Brunnen','Steineichenwald','Route 34','Dukatia City','Route 35','Nationalpark','Route 36','Route 37','Teak City','Turmruine','Route 38','Route 39','Oliviana City','Leuchtturm von Olvia','Route 40','Route 41','Anemonia City','Kesselberg','Route 42','Mahagonia City','See des Zorns','Route 43','Team Rocket HQ','Rocket-Versteck','Route 44','Eispfad','Ebenholz City','Drachenhöhle','Route 45','Route 46','Tohjo-Fälle','Siegesstraße','Silberberg','Silberberghöhle','Alph-Ruinen','Dunkelhöhle','Abbrand-Turm','Glockenturm','Strudelinseln','Safari-Zone','Pokéathlonhallen'],
                  hoenn: ['Wurzelheim','Route 101','Rosaltstadt','Route 102','Blütenburg City','Route 103','Route 104','Blütenburgwald','Metarost City','Route 116','Metaflurtunnel','Route 105','Route 106','Faustauhaven','Granithöhle','Route 107','Route 108','Schiffswrack','Route 109','Graphitport City','Route 110','Neu Malvenfroh','Route 111','Wüstentunnel','Route 112','Feuriger Pfad','Route 113','Route 114','Meteorfälle','Route 115','Laubwechselfeld','Route 117','Malvenfroh City','Route 118','Route 119','Route 120','Route 121','Safari-zone','Route 122','Pyroberg','Route 123','Route 124','Moosbach City','Route 125','Küstenhöhle','Route 126','Xeneroville','Urzeithöhle','Route 127','Route 128','Tiefseehöhle','Route 129','Route 130','Route 131','Prachtpolis City','Route 132','Route 133','Route 134','Siegesstrasse','Kampfzone'],
                  sinnoh: ['Zweiblattdorf','Route 201','Sandgemme','Route 202','Jubelstadt','Route 203','Erzelingen','Erzelingen-Mine','Route 207','Ewigenau','Ewigwald','Route 205','Windkraftwerk','Route 206','Route 208','Herzhofen','Route 209','Trostu','Trostu-Ruinen','Route 210','Elyses','Route 211','Schleiede','Route 214','Route 215','Weideburg','Großmoor','Route 212','Route 213','Kühnheitsufer','See der Kühnheit','Fleetburg','Eiseninsel','Route 218','Route 219','Route 220','Route 221','Sonnewik','Route 222','Pokémon Liga','Route 223','Siegesstraße','Route 224','Route 225','Route 226','Route 227','Kahlberg','Route 228','Route 229','Route 230','Blizzach-Tempel','Kraterberg','Höhle der Umkehr','Alte Villa','Bizarre Höhle','Maniac-Höhle','Maniac-Tunnel','Feuriohütte','Honigbaum','Erholungsgebiet'],
                  einall: ['Avenitia','Route 1','Route 17','Route 18','Route 2','Orion City','Route 3','Grundwassersenke','Route 4','Wüstenresort','Alter Palast','Route 5','Route 6','Elektrolithhöhle','Route 7','Turm des Himmels','Nevaio City','Moor von Nevaio','Route 8','Route 9','Route 10','Route 11','Route 12','Route 13','Ondula','Bucht von Ondula','Route 14','Schrein der Ernte','Route 15','Route 16','Wunderbrücke','Dorfbrücke','Route 17','Route 18','Route 19','Route 20','Route 21','Route 22','Route 23','Siegesstraße','Drachenstiege','Riesengrotte','Höhle der Schulung','Traumbrache','Ewigenwald','Panaero-Höhle','Tiefkühlcontainer','Wendelberg','Hain der Täuschung','Kammer der Prüfung','Kammer der Weisung','P2-Labor']
                };
                const storyKey = String(key || '').toLowerCase();
                const storyRank = new Map((storyNames[storyKey] || []).map((name, index) => [name.toLocaleLowerCase('de'), index]));
                const orderedLocations = [...s.locations].sort((a, b) => {
                    const ar = storyRank.has(String(a.name).toLocaleLowerCase('de')) ? storyRank.get(String(a.name).toLocaleLowerCase('de')) : 10000;
                    const br = storyRank.has(String(b.name).toLocaleLowerCase('de')) ? storyRank.get(String(b.name).toLocaleLowerCase('de')) : 10000;
                    return ar - br;
                });
                sectionsHtml += '<h3 style="margin: 40px 0 15px 0; border-bottom: 2px solid #444; padding-bottom: 5px; color: inherit; font-size: 18px;"> Orte & Routen in ' + safe(r.name) + '</h3>';
                sectionsHtml += '<div class="places-tabs-container" style="display: flex; flex-direction: column; gap: 15px; width: 100%;">';
                
                orderedLocations.forEach(loc => {
                    sectionsHtml += '<details class="place-tab" style="background: #2a2a2a; border: 1px solid #444; border-radius: 6px; overflow: hidden; display: block !important; margin-bottom: 10px;">';
                    sectionsHtml += '  <summary style="padding: 12px 20px; font-weight: bold; background: #222; cursor: pointer; display: flex; justify-content: space-between; align-items: center; color: var(--accent, #ffcb05);">';
                    sectionsHtml += '    <span>' + safe(loc.name) + '</span>';
                    sectionsHtml += '    <span style="opacity: 0.7;">▼</span>';
                    sectionsHtml += '  </summary>';
                    sectionsHtml += '  <div style="padding: 20px; background: #2f2f2f; display: flex; flex-direction: column; gap: 25px;">';

                    // --- ABSCHNITT 1: DETAILKARTE ---
                    sectionsHtml += '    <div class="place-sub-section" style="border-bottom: 1px solid #444; padding-bottom: 15px;">';
                    sectionsHtml += '      <h4 style="margin: 0 0 10px 0; color: #fff; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">🗺️ Detailkarte</h4>';
                    if (loc.mapImage) {
                        sectionsHtml += '      <img src="' + safe(loc.mapImage) + '" alt="" onerror="this.style.display=\'none\'" style="max-width: 100%; height: auto; border-radius: 4px; border: 1px solid #555;">';
                    } else {
                        sectionsHtml += '      <p style="opacity: 0.6; font-style: italic; margin: 0;">Keine Detailkarte hinterlegt.</p>';
                    }
                    sectionsHtml += '    </div>';
                    // --- ABSCHNITT 2: TRAINERKÄMPFE ---
                    sectionsHtml += '    <div class="place-sub-section" style="border-bottom: 1px solid #444; padding-bottom: 15px;">';
                    sectionsHtml += '      <h4 style="margin: 0 0 10px 0; color: #fff; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">⚔️ Trainerkämpfe</h4>';
                    if (loc.trainers && loc.trainers.length > 0) {
                        loc.trainers.forEach(trainer => {
                            if (trainer && trainer.starterVariants) return; // Gary wird ausschließlich im Reiter „Rivale“ angezeigt.
                            const variantTeam = trainer.starterVariants && (trainer.starterVariants[selectedStarterId] || trainer.starterVariants[selectedStarterId.replace(/^0+/, '')]);
                            const team = Array.isArray(variantTeam) ? variantTeam : (Array.isArray(trainer.team) ? trainer.team : (Array.isArray(trainer.pokemon) ? trainer.pokemon : []));
                            if (trainer.starterVariants) {
                                const idByName = name => {
                                    const normalized = String(name || '').trim().toLocaleLowerCase('de');
                                    const found = Object.entries(db).find(([, value]) => String(value?.name || '').trim().toLocaleLowerCase('de') === normalized);
                                    return found ? String(found[0]).padStart(3, '0') : '';
                                };
                                const trainerSprite = trainer.sprite || trainer.image || 'images/kanto/Gary.png';
                                sectionsHtml += `<section class="gym-leader-card" style="width:100%;background:transparent;margin:0 0 28px;">`;
                                sectionsHtml += `<h3 style="margin:0 0 14px;border-bottom:2px solid #444;padding-bottom:7px;">${safe(trainer.name || 'Rivale Gary')}</h3>`;
                                sectionsHtml += '<table style="width:100%;border-collapse:collapse;background:transparent;"><tr style="background:transparent;">';
                                sectionsHtml += `<td style="width:18%;vertical-align:middle;text-align:center;padding:8px;border:0;background:transparent;"><img src="${safe(trainerSprite)}" alt="Gary" style="width:100%;max-width:150px;height:auto;object-fit:contain;image-rendering:pixelated;" onerror="this.style.visibility='hidden';"></td>`;
                                sectionsHtml += '<td style="width:27%;vertical-align:top;padding:8px;border:0;background:transparent;">';
                                team.forEach(poke => {
                                    const pid = String(poke.id || poke.dex || idByName(poke.name || poke.pokemon)).trim().padStart(3,'0');
                                    const info = db[pid] || {};
                                    const pname = poke.name || poke.pokemon || info.name || 'Pokémon';
                                    const types = info.typeIcons || (Array.isArray(info.types) ? info.types.map(t => `types/${String(t).toLowerCase().replace('ä','ae')}.png`) : []);
                                    sectionsHtml += `<div style="height:85px;margin-bottom:15px;display:flex;align-items:center;gap:12px;"><img src="sprites/${pid}.gif" alt="${safe(pname)}" style="width:65px;height:65px;object-fit:contain;" onerror="this.style.visibility='hidden';"><div><strong>${safe(pname)}</strong><div style="display:flex;gap:4px;margin-top:6px;">${types.map(path => `<img src="${safe(path)}" alt="Typ" style="height:18px;width:auto;" onerror="this.style.display='none';">`).join('')}</div></div></div>`;
                                });
                                sectionsHtml += '</td><td style="width:30%;vertical-align:top;padding:8px;border:0;background:transparent;">';
                                team.forEach(poke => {
                                    const pid = String(poke.id || poke.dex || idByName(poke.name || poke.pokemon)).trim().padStart(3,'0');
                                    const level = Number(poke.level || 0);
                                    const learnset = window.PokemonAttacken && window.PokemonAttacken[pid] || [];
                                    let moves = Array.isArray(poke.moves) ? poke.moves : [];
                                    if (!moves.length && learnset.length && level) {
                                        moves = learnset.filter(m => {
                                            const match = String(m.level || '').match(/\d+/);
                                            return String(m.level || '').toLowerCase() === 'start' || (match && Number(match[0]) <= level);
                                        }).filter(m => !/^tm/i.test(String(m.level || ''))).slice(-4).map(m => m.name);
                                    }
                                    sectionsHtml += `<div style="height:85px;margin-bottom:15px;display:flex;flex-direction:column;justify-content:center;"><strong style="font-size:13px;">Lv. ${safe(poke.level ?? '—')}</strong><div style="font-size:12px;opacity:.85;">${safe(moves.join(', ') || 'Attacken nicht hinterlegt')}</div></div>`;
                                });
                                sectionsHtml += '</td><td style="width:25%;vertical-align:top;padding:8px;border:0;background:transparent;">';
                                team.forEach(poke => {
                                    const pid = String(poke.id || poke.dex || idByName(poke.name || poke.pokemon)).trim().padStart(3,'0');
                                    const info = db[pid] || {};
                                    const ability = poke.ability || info.ability || (Array.isArray(info.abilities) ? info.abilities.join(', ') : '') || '—';
                                    sectionsHtml += `<div style="height:85px;margin-bottom:15px;display:flex;align-items:center;font-size:13px;"><em>${safe(ability)}</em></div>`;
                                });
                                sectionsHtml += '</td></tr></table></section>';
                            } else {
                                const teamText = team.map(p => typeof p === 'string' ? p : `${p.name || p.pokemon || 'Pokémon'}${p.level ? ' (Lv. ' + p.level + ')' : ''}`).join(', ');
                                sectionsHtml += `<div style='margin:6px 0;'><strong>${safe(trainer.name || 'Trainer')}:</strong> ${safe(teamText || 'Team nicht eingetragen')}</div>`;
                            }
                        });
                    } else {
                        sectionsHtml += '      <p style="opacity: 0.6; font-style: italic; margin: 0;">In diesem Gebiet gibt es keine Trainerkämpfe.</p>';
                    }
                    sectionsHtml += '    </div>';

                    // --- ABSCHNITT 3: WILDE POKEMON (KLASSISCHE TAGESZEITEN) ---
                    sectionsHtml += '    <div class="place-sub-section">';
                    sectionsHtml += '      <h4 style="margin: 0 0 15px 0; color: #fff; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">🐾 Wilde Pokémon</h4>';
                    if (loc.wildPokemon && loc.wildPokemon.length > 0) {
                        
                        const isComplexFormat = typeof loc.wildPokemon === 'object' && typeof loc.wildPokemon[0] === 'object';

                        if (isComplexFormat) {
                            sectionsHtml += '<div class="wild-season-filter" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0 8px;padding:10px 12px;border:1px solid #444;border-radius:8px;background:#222;"><label style="font-weight:bold;color:var(--accent, #ffcb05)" for="wild-season-' + safe(String(loc.name).replace(/[^a-z0-9]/gi, '-')) + '">Jahreszeit:</label><select class="wild-season-select" id="wild-season-' + safe(String(loc.name).replace(/[^a-z0-9]/gi, '-')) + '" style="padding:7px 10px;border-radius:6px;border:1px solid #555;background:#333;color:#fff;font:inherit"><option value="Frühling">Frühling</option><option value="Sommer">Sommer</option><option value="Herbst">Herbst</option><option value="Winter">Winter</option></select><span style="font-size:12px;opacity:.75">Die Wahrscheinlichkeit gilt nur, wenn das Pokémon in der gewählten Jahreszeit vorkommt.</span></div>';
                            sectionsHtml += '<div style="overflow-x: auto; width: 100%; margin-top: 10px;">';
                            sectionsHtml += '  <table class="wild-season-table" style="width: 100%; border-collapse: collapse; text-align: left; background: #222; border: 1px solid #444; font-size: 13px;">';
                            sectionsHtml += '    <thead style="background: #151515; color: var(--accent, #ffcb05); font-weight: bold; border-bottom: 2px solid #444;">';
                            sectionsHtml += '      <tr>';
                            sectionsHtml += '        <th style="padding: 10px; border: 1px solid #444;">Pokémon</th>';
                            sectionsHtml += '        <th style="padding: 10px; border: 1px solid #444;">Habitat</th>';
                            sectionsHtml += '        <th style="padding: 10px; border: 1px solid #444;">Level</th>';
                            sectionsHtml += '        <th style="padding: 10px; border: 1px solid #444; text-align: center;">Begegnungsart</th>';
                            sectionsHtml += '        <th style="padding: 10px; border: 1px solid #444; text-align: center;">Morgen / Tag / Nacht</th>';
                            sectionsHtml += '        <th style="padding: 10px; border: 1px solid #444;">Getragenes Item</th>';
                            sectionsHtml += '        <th style="padding: 10px; border: 1px solid #444;">Attacken</th>';
                            sectionsHtml += '      </tr>';
                            sectionsHtml += '    </thead>';
                            sectionsHtml += '    <tbody>';

                            loc.wildPokemon.forEach(poke => {
                                const cleanId = String(poke.id).trim().padStart(3, '0');
                                const rates = poke.rates || { morning: '--', day: '--', night: '--' };
                                const seasons = Array.isArray(poke.seasons) && poke.seasons.length ? poke.seasons : ['Frühling','Sommer','Herbst','Winter'];
                                const seasonalRate = poke.rate || '--';

                                sectionsHtml += '      <tr class="wild-season-row" data-seasons="' + safe(seasons.join('|')) + '" data-rate="' + safe(seasonalRate) + '" style="border-bottom: 1px solid #444;">';
                                sectionsHtml += '        <td style="padding: 10px; border: 1px solid #444; font-weight: bold; min-width: 120px; vertical-align: middle;">';
                                sectionsHtml += '          <button class="region-pokemon-link" data-pokemon="' + cleanId + '" style="background: transparent; border: none; padding: 0; color: inherit; cursor: pointer; display: inline-flex; align-items: center; gap: 8px;">';
                                sectionsHtml += '            <img src="sprites/' + cleanId + '.gif" style="width: 40px; height: 40px; object-fit: contain;" onerror="this.style.visibility=\'hidden\'">';
                                sectionsHtml += '            <span>' + safe(poke.name) + '</span>';
                                sectionsHtml += '          </button>';
                                sectionsHtml += '        </td>';
                                sectionsHtml += '        <td style="padding: 10px; border: 1px solid #444; opacity: 0.9; vertical-align: middle;">' + safe(poke.habitat) + '</td>';
                                sectionsHtml += '        <td style="padding: 10px; border: 1px solid #444; font-family: monospace; vertical-align: middle;">Lv. ' + safe(poke.levelRange) + '</td>';
                                
                                sectionsHtml += '        <td class="wild-season-rate" style="padding: 10px; border: 1px solid #444; text-align: center; font-weight: bold; vertical-align: middle;">' + safe(seasonalRate) + '</td>';
                                // Renders die klassischen Tageszeiten nebeneinander mit Symbolen
                                sectionsHtml += '        <td style="padding: 10px; border: 1px solid #444; text-align: center; font-weight: bold; min-width: 165px; vertical-align: middle;">';
                                sectionsHtml += '          <span style="color: #ff9f43; margin-right: 4px;" title="Morgen">🌅 ' + safe(rates.morning || '--') + '</span> | ';
                                sectionsHtml += '          <span style="color: #00d2d3; margin-right: 4px;" title="Tag">☀️ ' + safe(rates.day || '--') + '</span> | ';
                                sectionsHtml += '          <span style="color: #5f27cd;" title="Nacht">🌙 ' + safe(rates.night || '--') + '</span>';
                                sectionsHtml += '        </td>';

                                sectionsHtml += '        <td style="padding: 10px; border: 1px solid #444; color: #1dd1a1; font-style: italic; vertical-align: middle;">' + safe(poke.heldItem) + '</td>';
                                sectionsHtml += '        <td style="padding: 10px; border: 1px solid #444; opacity: 0.8; font-size: 11px; max-width: 200px; vertical-align: middle;">' + safe(poke.moves.join(', ')) + '</td>';
                                sectionsHtml += '      </tr>';
                            });

                            sectionsHtml += '    </tbody>';
                            sectionsHtml += '  </table>';
                            sectionsHtml += '</div>';

                            // HINTERLEGTER HINWEIS FÜR LOCKDUFT (HORDEN)
                            sectionsHtml += '      <div style="background: #1e272e; border-left: 4px solid var(--accent, #ffcb05); padding: 12px 16px; border-radius: 4px; margin-top: 15px; font-size: 12px; color: #dcdde1; display: flex; align-items: center; gap: 10px;">';
                            sectionsHtml += '        <span>💡</span>';
                            sectionsHtml += '        <span><strong>Hinweis zu Horden:</strong> Die Wahrscheinlichkeiten und Zusammensetzungen von Massenbegegnungen via <strong>Lockduft (Sweet Scent)</strong> müssen direkt In-Game geprüft werden, da diese saisonal variieren können.</span>';
                            sectionsHtml += '      </div>';

                        } else {
                            // Fallback für alte, einfache ID-Nummern-Listen (z. B. Alabastia oder andere Routen)
                            sectionsHtml += '      <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px;">';
                            loc.wildPokemon.forEach(id => {
                                const cleanId = String(id).trim().padStart(3, '0');
                                const globalInfo = db[cleanId] || {};
                                const pName = globalInfo.name || 'ID ' + cleanId;
                                
                                sectionsHtml += '        <div class="region-pokemon-link" data-pokemon="' + cleanId + '" style="display: flex; align-items: center; gap: 8px; background: #222; padding: 6px 12px; border-radius: 4px; border: 1px solid #444; cursor: pointer;">';
                                sectionsHtml += '          <img src="sprites/' + cleanId + '.gif" style="width: 32px; height: 32px; object-fit: contain;" onerror="this.style.visibility=\'hidden\'">';
                                sectionsHtml += '          <span style="font-size: 13px; font-weight: bold;">' + safe(pName) + '</span>';
                                sectionsHtml += '        </div>';
                            });
                            sectionsHtml += '      </div>';
                        }
                    } else {
                        sectionsHtml += '      <p style="opacity: 0.6; font-style: italic; margin: 0;">Hier können keine wilden Pokémon gefangen werden.</p>';
                    }
                    sectionsHtml += '    </div>';

                    sectionsHtml += '  </div>';
                    sectionsHtml += '</details>';
                });
                
                sectionsHtml += '</div>';
            }
            // ---- SPEZIAL-GENERIERUNG FÜR ARENALEITER & ORDEN ----
            if (s.key === 'gyms' && s.gymData) {
                
                // 1. Die Übersichtstabelle (3 Zeilen x 8 Spalten)
                sectionsHtml += '<div style="overflow-x: auto; margin-bottom: 40px; width: 100%;">';
                sectionsHtml += '  <table style="width: 100%; border-collapse: collapse; text-align: center; min-width: 750px; background: #2a2a2a; color: #ffffff; border: 1px solid #444;">';
                
                // Zeile 1: Bilder und Namen des Arenaleiters
                sectionsHtml += '    <tr>';
                s.gymData.forEach(gym => {
                    sectionsHtml += `      <td style="padding: 16px 12px; border: 1px solid #444; background: #222222; vertical-align: middle;">`;
                    sectionsHtml += `        <img src="${safe(gym.leaderGif)}" alt="${safe(gym.name)}" style="height: 85px; object-fit: contain; display: block; margin: 0 auto 8px auto; image-rendering: pixelated; image-rendering: -moz-crisp-edges; image-rendering: crisp-edges;" onerror="this.style.visibility='hidden';">`;
                    sectionsHtml += `        <div style="font-size: 14px; font-weight: bold; letter-spacing: 0.5px;">${safe(gym.name)}</div>`;
                    sectionsHtml += `      </td>`;
                });
                sectionsHtml += '    </tr>';
                
                // Zeile 2: Gifs der Orden
                sectionsHtml += '    <tr>';
                s.gymData.forEach(gym => {
                    sectionsHtml += `      <td style="padding: 12px; border: 1px solid #444; background: #2a2a2a; vertical-align: middle;">`;
                    sectionsHtml += `        <img src="${safe(gym.badgeGif)}" alt="Orden" style="height: 45px; object-fit: contain; display: block; margin: 0 auto;" onerror="this.style.visibility='hidden';">`;
                    sectionsHtml += `      </td>`;
                });
                sectionsHtml += '    </tr>';
                
                // Zeile 3: LevelCap
                sectionsHtml += '    <tr>';
                s.gymData.forEach(gym => {
                    sectionsHtml += `      <td style="padding: 10px; border: 1px solid #444; font-size: 13px; color: var(--accent, #ffcb05); font-weight: bold; background: #222222; vertical-align: middle;">${safe(gym.levelCap)}</td>`;
                });
                sectionsHtml += '    </tr>';
                
                sectionsHtml += '  </table>';
                sectionsHtml += '</div>';
                // 2. Detailansichten pro Arenaleiter (Spaltenstruktur)
                sectionsHtml += '<div style="display: flex; flex-direction: column; gap: 40px; width: 100%;">';
                s.gymData.forEach(gym => {
                    sectionsHtml += `<div class="gym-leader-card" style="width: 100%; background: transparent;">`;
                    sectionsHtml += `  <h3 style="margin-bottom: 15px; border-bottom: 2px solid #444; padding-bottom: 5px; color: inherit;">Arena von ${safe(gym.name)}</h3>`;
                    sectionsHtml += `  <table style="width: 100%; border-collapse: collapse; border: none; background: transparent;">`;
                    sectionsHtml += '    <tr style="border: none; background: transparent;">';
                    
                    // Zelle 1: Bild des Leiters (Links)
                    sectionsHtml += '      <td style="width: 18%; vertical-align: middle; padding: 10px; border: none; text-align: center; background: transparent;">';
                    sectionsHtml += `        <img src="${safe(gym.leaderGif)}" alt="${safe(gym.name)}" style="width: 100%; max-width: 150px; height: auto; object-fit: contain; image-rendering: pixelated; image-rendering: -moz-crisp-edges; image-rendering: crisp-edges;" onerror="this.style.visibility='hidden';">`;
                    sectionsHtml += '      </td>';

                    // Zelle 2: GIF des Ordens
                    sectionsHtml += '      <td style="width: 12%; vertical-align: middle; padding: 10px; border: none; text-align: center; background: transparent;">';
                    sectionsHtml += `        <img src="${safe(gym.badgeGif)}" alt="Orden Detail" style="width: 100%; max-width: 70px; height: auto; object-fit: contain;" onerror="this.style.visibility='hidden';">`;
                    sectionsHtml += '      </td>';

                    // Zelle 3: Team des Pokémon (Zieht Typen vollautomatisch)
                    sectionsHtml += '      <td style="width: 22%; vertical-align: top; padding: 10px; border: none; background: transparent;">';
                    gym.team.forEach(poke => {
                        const cleanId = String(poke.id).trim().padStart(3, '0');
                        const globalInfo = db[cleanId] || {};
                        let iconsToRender = globalInfo.typeIcons || [];
                        
                        if (iconsToRender.length === 0 && globalInfo.types) {
                            iconsToRender = globalInfo.types.map(t => `types/${String(t).toLowerCase().replace('ä', 'ae')}.png`);
                        }
                        if (iconsToRender.length === 0 && poke.types) {
                            iconsToRender = poke.types.map(t => `types/${String(t).toLowerCase()}.png`);
                        }

                        sectionsHtml += '        <div style="display: flex; align-items: center; gap: 12px; height: 85px; margin-bottom: 15px;">';
                        sectionsHtml += `          <img src="sprites/${cleanId}.gif" style="width: 65px; height: 65px; object-fit: contain;" onerror="this.style.visibility='hidden'">`;
                        sectionsHtml += '          <div style="display: flex; flex-direction: column; gap: 6px; justify-content: center;">';
                        sectionsHtml += `            <span><strong>${safe(poke.name)}</strong></span>`;
                        
                        if (iconsToRender.length > 0) {
                            sectionsHtml += '            <div style="display: flex; gap: 4px; align-items: center;">';
                            iconsToRender.forEach(iconPath => {
                                sectionsHtml += `              <img src="${safe(iconPath)}" alt="Typ" style="height: 18px; width: auto; object-fit: contain;" onerror="this.style.display='none';">`;
                            });
                            sectionsHtml += '            </div>';
                        }
                        sectionsHtml += '          </div>';
                        sectionsHtml += '        </div>';
                    });
                    sectionsHtml += '      </td>';

                    // Zelle 4: Level & Attacken
                    sectionsHtml += '      <td style="width: 26%; vertical-align: top; padding: 10px; border: none; background: transparent;">';
                    gym.team.forEach(poke => {
                        sectionsHtml += '        <div style="height: 85px; margin-bottom: 15px; display: flex; flex-direction: column; justify-content: center;">';
                        sectionsHtml += `          <div style="font-size: 13px;"><strong>Lv. ${safe(poke.level)}</strong></div>`;
                        sectionsHtml += `          <div style="font-size: 12px; opacity: 0.8;">${poke.moves.join(', ')}</div>`;
                        sectionsHtml += '        </div>';
                    });
                    sectionsHtml += '      </td>';

                    // Zelle 5: Fähigkeit der Pokémon
                    sectionsHtml += '      <td style="width: 22%; vertical-align: top; padding: 10px; border: none; background: transparent;">';
                    gym.team.forEach(poke => {
                        sectionsHtml += '        <div style="height: 85px; margin-bottom: 15px; display: flex; align-items: center; font-size: 13px;">';
                        sectionsHtml += `          <span><em>${safe(poke.ability)}</em></span>`;
                        sectionsHtml += '        </div>';
                    });
                    sectionsHtml += '      </td>';

                    sectionsHtml += '    </tr>';
                    sectionsHtml += '  </table>';
                    sectionsHtml += '</div>';
                });
                sectionsHtml += '</div>';
            }
            // Rivalen-Abschnitt: Garys Kämpfe liegen in Kanto unter Karte & wichtige Orte > locations > trainers.
            if (String(s.key || '').toLowerCase() === 'rival') {
                const rival = s.rivalData || s;
                const mapSection = (Array.isArray(r.sections) ? r.sections : []).find(section => String(section.key || '').toLowerCase() === 'map');
                const locationBattles = (mapSection && Array.isArray(mapSection.locations) ? mapSection.locations : [])
                    .flatMap(location => (Array.isArray(location.trainers) ? location.trainers : [])
                        .filter(trainer => trainer && trainer.starterVariants)
                        .map(trainer => ({ ...trainer, locationName: location.name || '' })));
                const rivalTrainers = locationBattles.length ? locationBattles : (Array.isArray(rival.trainers) ? rival.trainers : (Array.isArray(s.trainers) ? s.trainers : []));
                if (rivalTrainers.length) {
                    const selectedId = String(selectedStarterId || '001').padStart(3, '0');
                    // Starterauswahl identisch zum Container „Starter-Pokémon“ darstellen.
                    // Die vorhandenen .region-starter-select-Buttons werden unten zentral verdrahtet
                    // und lösen nach Auswahl einen vollständigen Neuaufbau der Region aus.
                    sectionsHtml += `<div class="region-starter-overview" style="margin:18px 0 22px;padding:14px;border:1px solid #555;border-radius:8px;background:#222;">
                        <h3 style="margin:0 0 8px;color:var(--accent, #ffcb05);">Starter für Garys Teams auswählen</h3>
                        <p style="margin:0 0 12px;">Aktuell ausgewählt: <strong>${safe(selectedStarterName)}</strong></p>
                        <div class="region-starter-choice-list" style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
                        ${(r.starters || []).map(id => {
                            const cleanId = String(id).trim().padStart(3, '0');
                            const info = db[cleanId] || {};
                            const name = info.name || ({'001':'Bisasam','004':'Glumanda','007':'Schiggy'})[cleanId] || 'Pokémon';
                            const active = cleanId === selectedId;
                            return `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px;border:1px solid ${active ? 'var(--accent, #ffcb05)' : '#555'};border-radius:8px;min-width:120px;">
                                <img src="sprites/${cleanId}.gif" alt="${safe(name)}" onerror="this.style.visibility='hidden'" style="width:56px;height:56px;object-fit:contain;">
                                <strong>${safe(name)}</strong>
                                <button type="button" class="region-starter-select" data-starter-select="${cleanId}" aria-pressed="${active ? 'true' : 'false'}" style="cursor:pointer;padding:6px 10px;border-radius:5px;border:1px solid #777;background:${active ? 'var(--accent, #ffcb05)' : '#333'};color:${active ? '#222' : '#fff'};">${active ? 'Ausgewählt ✓' : 'Auswählen'}</button>
                            </div>`;
                        }).join('')}
                        </div>
                    </div>`;
                    const idByName = name => {
                        const normalized = String(name || '').trim().toLocaleLowerCase('de');
                        const found = Object.entries(db).find(([, value]) => String(value?.name || '').trim().toLocaleLowerCase('de') === normalized);
                        return found ? String(found[0]).padStart(3, '0') : '';
                    };
                    sectionsHtml += '<div class="rival-trainers" style="display:flex;flex-direction:column;gap:28px;">';
                    rivalTrainers.forEach((trainer, index) => {
                        const variants = trainer.starterVariants || {};
                        const team = Array.isArray(variants[selectedId]) ? variants[selectedId] : (Array.isArray(variants[selectedId.replace(/^0+/, '')]) ? variants[selectedId.replace(/^0+/, '')] : (Array.isArray(trainer.team) ? trainer.team : (Array.isArray(trainer.pokemon) ? trainer.pokemon : [])));
                        sectionsHtml += `<section class="gym-leader-card" style="width:100%;background:transparent;margin:0;"><h3 style="margin:0 0 14px;border-bottom:2px solid #444;padding-bottom:7px;">${safe(trainer.name || `Rivale Gary – Kampf ${index + 1}`)}${trainer.locationName ? ` <span style="font-size:13px;opacity:.75;font-weight:normal;">(${safe(trainer.locationName)})</span>` : ''}</h3>`;
                        sectionsHtml += '<table style="width:100%;border-collapse:collapse;background:transparent;"><tr style="background:transparent;">';
                        sectionsHtml += `<td style="width:18%;vertical-align:middle;text-align:center;padding:8px;border:0;background:transparent;"><img src="${safe(trainer.sprite || trainer.image || 'images/kanto/Gary.png')}" alt="Gary" style="width:100%;max-width:150px;height:auto;object-fit:contain;image-rendering:pixelated;" onerror="this.style.visibility='hidden';"></td>`;
                        sectionsHtml += '<td style="width:27%;vertical-align:top;padding:8px;border:0;background:transparent;">';
                        team.forEach(poke => {
                            const pid = String(poke.id || poke.dex || idByName(poke.name || poke.pokemon) || '').trim().padStart(3,'0');
                            const info = db[pid] || {};
                            const pname = poke.name || poke.pokemon || info.name || 'Pokémon';
                            const typeIcons = info.typeIcons || (Array.isArray(info.types) ? info.types.map(t => `types/${String(t).toLowerCase().replace('ä','ae')}.png`) : (Array.isArray(poke.types) ? poke.types.map(t => `types/${String(t).toLowerCase().replace('ä','ae')}.png`) : []));
                            sectionsHtml += `<div style="height:85px;margin-bottom:15px;display:flex;align-items:center;gap:12px;"><img src="sprites/${pid}.gif" alt="${safe(pname)}" style="width:65px;height:65px;object-fit:contain;" onerror="this.style.visibility='hidden';"><div><strong>${safe(pname)}</strong><div style="display:flex;gap:4px;margin-top:6px;">${typeIcons.map(path => `<img src="${safe(path)}" alt="Typ" style="height:18px;width:auto;" onerror="this.style.display='none';">`).join('')}</div></div></div>`;
                        });
                        sectionsHtml += '</td><td style="width:30%;vertical-align:top;padding:8px;border:0;background:transparent;">';
                        team.forEach(poke => {
                            const pid = String(poke.id || poke.dex || idByName(poke.name || poke.pokemon) || '').trim().padStart(3,'0');
                            const level = Number(poke.level || 0);
                            const learnset = window.PokemonAttacken && window.PokemonAttacken[pid] || [];
                            let moves = Array.isArray(poke.moves) ? poke.moves : [];
                            if (!moves.length && learnset.length && level) moves = learnset.filter(m => { const match = String(m.level || '').match(/\d+/); return String(m.level || '').toLowerCase() === 'start' || (match && Number(match[0]) <= level); }).filter(m => !/^tm/i.test(String(m.level || ''))).slice(-4).map(m => m.name);
                            sectionsHtml += `<div style="height:85px;margin-bottom:15px;display:flex;flex-direction:column;justify-content:center;"><strong style="font-size:13px;">Lv. ${safe(poke.level ?? '—')}</strong><div style="font-size:12px;opacity:.85;">${safe(moves.join(', ') || 'Attacken nicht hinterlegt')}</div></div>`;
                        });
                        sectionsHtml += '</td><td style="width:25%;vertical-align:top;padding:8px;border:0;background:transparent;">';
                        team.forEach(poke => {
                            const pid = String(poke.id || poke.dex || idByName(poke.name || poke.pokemon) || '').trim().padStart(3,'0');
                            const info = db[pid] || {};
                            const ability = poke.ability || info.ability || (Array.isArray(info.abilities) ? info.abilities.join(', ') : '') || '—';
                            sectionsHtml += `<div style="height:85px;margin-bottom:15px;display:flex;align-items:center;font-size:13px;"><em>${safe(ability)}</em></div>`;
                        });
                        sectionsHtml += '</td></tr></table></section>';
                    });
                    sectionsHtml += '</div>';
                } else {
                    sectionsHtml += '<p style="opacity:.75;">Für Gary sind noch keine Rivalenkämpfe hinterlegt.</p>';
                }
            }

            // Top IV: Darstellung wie bei den Arenaleitern, ohne Orden und ohne zusätzliche Übersicht.
            if (s.key === 'top-iv-champion') {
                const topTrainers = s.topIvTrainers || s.championTrainers || s.trainers || [];
                // Kompakte tabellarische Trainerübersicht mit Bild, Namen und Typen.
                // Sie steht zusätzlich oberhalb der ausführlichen Team-Ansichten.
                if (topTrainers.length) {
                    sectionsHtml += '<div class="top-iv-champion-overview" style="width:100%;overflow-x:auto;margin:0 0 36px 0;">';
                    sectionsHtml += '<table style="width:100%;min-width:640px;table-layout:fixed;border-collapse:collapse;text-align:center;background:transparent;color:inherit;border:1px solid #444;"><tbody><tr>';
                    topTrainers.forEach((trainer, index) => {
                        const trainerName = trainer.name || `Trainer ${index + 1}`;
                        const trainerImage = trainer.leaderGif || trainer.image || trainer.img || '';
                        const trainerTypes = Array.isArray(trainer.types) ? trainer.types : (trainer.type ? [trainer.type] : []);
                        const trainerTypeIcons = Array.isArray(trainer.typeSprites) && trainer.typeSprites.length
                            ? trainer.typeSprites
                            : trainerTypes.map(type => `types/${String(type)}.png`);
                        sectionsHtml += '<td style="padding:14px 8px;border:1px solid #444;vertical-align:middle;background:rgba(0,0,0,.08);">';
                        if (trainerImage) sectionsHtml += `<img src="${safe(trainerImage)}" alt="${safe(trainerName)}" style="display:block;width:100%;max-width:105px;height:112px;object-fit:contain;image-rendering:pixelated;margin:0 auto 8px;" onerror="this.style.visibility='hidden';">`;
                        sectionsHtml += `<div style="font-weight:bold;margin-bottom:7px;">${safe(trainerName)}</div>`;
                        if (trainerTypeIcons.length) {
                            sectionsHtml += '<div style="display:flex;justify-content:center;align-items:center;gap:4px;flex-wrap:wrap;">';
                            trainerTypeIcons.forEach((icon, typeIndex) => {
                                const typeName = trainerTypes[typeIndex] || 'Typ';
                                sectionsHtml += `<img src="${safe(icon)}" alt="${safe(typeName)}" title="${safe(typeName)}" style="height:20px;width:auto;" onerror="this.style.display='none';">`;
                            });
                            sectionsHtml += '</div>';
                        } else if (trainerTypes.length) {
                            sectionsHtml += `<div style="font-size:12px;">${safe(trainerTypes.join(' / '))}</div>`;
                        }
                        sectionsHtml += '</td>';
                    });
                    sectionsHtml += '</tr></tbody></table></div>';
                }

                sectionsHtml += '<div class="top-iv-champion-details" style="display:flex;flex-direction:column;gap:40px;width:100%;">';
                topTrainers.forEach((trainer, index) => {
                    const team = Array.isArray(trainer.team) ? trainer.team : (Array.isArray(trainer.pokemon) ? trainer.pokemon : []);
                    sectionsHtml += `<section class="gym-leader-card champion-trainer-card" style="width:100%;background:transparent;">`;
                    sectionsHtml += `<h3 style="margin-bottom:15px;border-bottom:2px solid #444;padding-bottom:5px;color:inherit;">${safe(trainer.name || `Trainer ${index + 1}`)}</h3>`;
                    sectionsHtml += '<table style="width:100%;border-collapse:collapse;border:0;background:transparent;table-layout:fixed;"><tr style="border:0;background:transparent;">';

                    // Trainerbild links – bewusst ohne Orden-Spalte.
                    sectionsHtml += '<td style="width:18%;vertical-align:middle;padding:10px;border:0;text-align:center;background:transparent;">';
                    if (trainer.leaderGif || trainer.image || trainer.img) {
                        sectionsHtml += `<img src="${safe(trainer.leaderGif || trainer.image || trainer.img)}" alt="${safe(trainer.name || `Trainer ${index + 1}`)}" style="width:100%;max-width:150px;height:auto;object-fit:contain;image-rendering:pixelated;image-rendering:-moz-crisp-edges;image-rendering:crisp-edges;" onerror="this.style.visibility='hidden';">`;
                    }
                    sectionsHtml += '</td>';

                    // Pokémon-Sprites, Namen und deutsche Typen.
                    sectionsHtml += '<td style="width:30%;vertical-align:top;padding:10px;border:0;background:transparent;">';
                    team.forEach(poke => {
                        const cleanId = String(poke.id || poke.dex || '').trim().padStart(3, '0');
                        const globalInfo = db[cleanId] || {};
                        const sprite = poke.sprite || (cleanId !== '000' ? `sprites/${cleanId}.gif` : '');
                        let icons = Array.isArray(poke.typeSprites) ? poke.typeSprites : (globalInfo.typeIcons || []);
                        if (!icons.length && globalInfo.types) icons = globalInfo.types.map(t => `types/${String(t).toLowerCase().replace('ä','ae')}.png`);
                        if (!icons.length && poke.types) icons = poke.types.map(t => `types/${String(t)}.png`);
                        sectionsHtml += '<div style="height:85px;margin-bottom:15px;display:flex;align-items:center;gap:12px;">';
                        if (sprite) sectionsHtml += `<img src="${safe(sprite)}" alt="${safe(poke.name || 'Pokémon')}" style="width:65px;height:65px;object-fit:contain;flex-shrink:0;" onerror="this.style.visibility='hidden';">`;
                        sectionsHtml += '<div style="display:flex;flex-direction:column;gap:6px;justify-content:center;min-width:0;">';
                        sectionsHtml += `<strong>${safe(poke.name || globalInfo.name || 'Pokémon')}</strong>`;
                        if (icons.length) {
                            sectionsHtml += '<div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap;">';
                            icons.forEach(icon => { sectionsHtml += `<img src="${safe(icon)}" alt="Typ" style="height:18px;width:auto;" onerror="this.style.display='none';">`; });
                            sectionsHtml += '</div>';
                        }
                        sectionsHtml += '</div></div>';
                    });
                    sectionsHtml += '</td>';

                    // Level und Attacken in einer eigenen Spalte.
                    sectionsHtml += '<td style="width:27%;vertical-align:top;padding:8px;border:0;background:transparent;">';
                    team.forEach(poke => {
                        const pid = String(poke.id || poke.dex || '').trim().padStart(3, '0');
                        const level = Number(poke.level || 0);
                        const learnset = window.PokemonAttacken && window.PokemonAttacken[pid] || [];
                        let moves = Array.isArray(poke.moves) ? poke.moves : [];
                        if (!moves.length && learnset.length && level) moves = learnset.filter(m => {
                            const match = String(m.level || '').match(/\d+/);
                            return String(m.level || '').toLowerCase() === 'start' || (match && Number(match[0]) <= level);
                        }).filter(m => !/^tm/i.test(String(m.level || ''))).slice(-4).map(m => m.name);
                        sectionsHtml += `<div style="height:85px;margin-bottom:15px;display:flex;flex-direction:column;justify-content:center;"><strong style="font-size:12px;">Lv. ${safe(poke.level ?? '—')}</strong><div style="font-size:11px;opacity:.85;">${safe(moves.join(', ') || 'Attacken nicht hinterlegt')}</div></div>`;
                    });
                    sectionsHtml += '</td>';

                    // Fähigkeit rechts, wie in der Arenaleiter-Ansicht.
                    sectionsHtml += '<td style="width:25%;vertical-align:top;padding:8px;border:0;background:transparent;">';
                    team.forEach(poke => {
                        const pid = String(poke.id || poke.dex || '').trim().padStart(3, '0');
                        const info = db[pid] || {};
                        const ability = poke.ability || info.ability || (Array.isArray(info.abilities) ? info.abilities.join(', ') : '') || '—';
                        sectionsHtml += `<div style="height:85px;margin-bottom:15px;display:flex;align-items:center;font-size:11px;"><em>${safe(ability)}</em></div>`;
                    });
                    sectionsHtml += '</td></tr></table></section>';
                });
                sectionsHtml += '</div>';
            }

            // Starter einfügen
            if (s.key === 'starter' || s.key === 'starters') {
                sectionsHtml += `<div class="region-starter-overview" style="margin:18px 0;padding:14px;border:1px solid #555;border-radius:8px;background:#222;">
                    <h3 style="margin:0 0 8px;color:var(--accent, #ffcb05);">Dein ausgewählter Starter</h3>
                    <p style="margin:0 0 12px;">Aktuell ausgewählt: <strong id="region-selected-starter-name">${safe(selectedStarterName)}</strong></p>
                    <div class="region-starter-choice-list" style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
                    ${(r.starters || []).map(id => {
                        const cleanId = String(id).trim().padStart(3, '0');
                        const info = db[cleanId] || {};
                        const name = info.name || ({'001':'Bisasam','004':'Glumanda','007':'Schiggy','152':'Endivie','155':'Feurigel','158':'Karnimani','252':'Geckarbor','255':'Flemmli','258':'Hydropi','387':'Chelast','390':'Panflam','393':'Plinfa','495':'Serpifeu','498':'Floink','501':'Ottaro'})[cleanId] || 'Pokémon';
                        const active = cleanId === selectedStarterId;
                        return `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px;border:1px solid ${active ? 'var(--accent, #ffcb05)' : '#555'};border-radius:8px;min-width:120px;">
                            <img src="sprites/${cleanId}.gif" alt="${safe(name)}" onerror="this.style.visibility='hidden'" style="width:56px;height:56px;object-fit:contain;">
                            <strong>${safe(name)}</strong>
                            <button type="button" class="region-starter-select" data-starter-select="${cleanId}" style="cursor:pointer;padding:6px 10px;border-radius:5px;border:1px solid #777;background:${active ? 'var(--accent, #ffcb05)' : '#333'};color:${active ? '#222' : '#fff'};">${active ? 'Ausgewählt ✓' : 'Auswählen'}</button>
                        </div>`;
                    }).join('')}
                    </div>
                </div>
                `;
            }

            // Map-Hinweis einfügen
            if (s.key === 'map' && !s.locations) {
                sectionsHtml += `<div class="image-hint">Lege eine eigene Karte unter <code>images/${safe(key)}/karte.jpg</code> ab und trage den Pfad in <code>modules/${safe(key)}.js</code> ein.</div>`;
            }

            sectionsHtml += '  </div>';
            sectionsHtml += '</details>';
        }

        // Gesamtes HTML der Region rendern
        root.innerHTML = `
            <div class="eyebrow">Regionen · PokeMMO</div>

            <h1 class="page-title">${safe(r.name)}</h1>

            <p class="page-intro">${safe(r.intro)}</p>

            <div class="region-banner">
                <div>
                    <span class="region-kicker">REGIONS-GUIDE</span>
                    <h2>${safe(r.name)} erkunden</h2>
                    <p>Hier findest du alle notwendigen Informationen zu deinem ausgewählten Gebiet. Dein aktuell ausgewählter Starter ist <strong>${safe(selectedStarterName)}</strong>. Du kannst ihn im Abschnitt „Starter-Pokémon“ ändern; deine Auswahl wird für diese Region gespeichert.</p>
                </div>

                <div class="region-emblem">
                    ${safe(r.symbol || '◈')}
                </div>
            </div>

            <div class="region-accordion-list">
                ${sectionsHtml}
            </div>

            <div class="notice">
                Bearbeite nur <code>modules/${safe(key)}.js</code>, um Inhalte dieser Region zu ändern.
                Bilder können im Ordner <code>images/${safe(key)}/</code> abgelegt werden.
            </div>
        `;

        // Jahreszeitenauswahl: saisonale Wahrscheinlichkeit der wilden Pokémon anzeigen
        root.querySelectorAll('.wild-season-filter').forEach(filter => {
            const select = filter.querySelector('.wild-season-select');
            const table = filter.nextElementSibling && filter.nextElementSibling.querySelector('.wild-season-table');
            if (!select || !table) return;
            const updateSeasonRates = () => {
                const season = select.value;
                table.querySelectorAll('.wild-season-row').forEach(row => {
                    const seasons = (row.dataset.seasons || '').split('|').filter(Boolean);
                    const available = seasons.includes(season);
                    const rateCell = row.querySelector('.wild-season-rate');
                    // Pokémon, die in der ausgewählten Jahreszeit nicht vorkommen, vollständig ausblenden.
                    row.hidden = !available;
                    if (rateCell) rateCell.textContent = row.dataset.rate || '--';
                    row.style.opacity = '1';
                    row.title = available ? 'In ' + season + ' verfügbar' : '';
                });
            };
            select.addEventListener('change', updateSeasonRates);
            updateSeasonRates();
        });

        // Starter-Auswahl regionsübergreifend speichern und aktuelle Ansicht neu aufbauen
        root.querySelectorAll('.region-starter-select').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const id = String(btn.dataset.starterSelect || '').trim().padStart(3, '0');
                if (!id) return;
                const accordion = btn.closest('details.region-accordion');
                const accordionTitle = (accordion?.querySelector('summary')?.textContent || '').trim();
                // Sofort öffnen markieren, bevor render() den DOM-Inhalt ersetzt.
                try { localStorage.setItem('pokemmoSelectedStarter:' + lowerKey, id); localStorage.setItem('pokemmoSelectedStarter', id); } catch (_) {}
                window.selectedStarterPokemon = id;
                render(root, key, onOpenPokemon, accordionTitle || 'Rivale');
            });
        });

        // Klick-Events für alle Pokédex-Links (Buttons und Listenelemente) registrieren
        root.querySelectorAll('.region-pokemon, .region-pokemon-link').forEach(btn =>
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (onOpenPokemon && btn.dataset.pokemon) {
                    onOpenPokemon(btn.dataset.pokemon);
                }
            })
        );
    }

    // Gemeinsame Fundortdaten für die Pokédex-Detailansicht bereitstellen.
    window.getPokemonFundorteFromRegions = function(pokemonId) {
        const targetId = String(pokemonId || '').trim().padStart(3, '0');
        const allRegions = window.RegionData || {};
        const rows = [];
        Object.values(allRegions).forEach(region => {
            (region.sections || []).forEach(section => {
                if (!Array.isArray(section.locations)) return;
                section.locations.forEach(location => {
                    (location.wildPokemon || []).forEach(poke => {
                        if (!poke || typeof poke !== 'object') return;
                        const id = String(poke.id || '').trim().padStart(3, '0');
                        if (id !== targetId) return;
                        const rates = poke.rates || {};
                        rows.push({
                            region: region.name || 'Unbekannt',
                            route: location.name || '—',
                            pokemon: poke.name || (window.pokedexDaten && window.pokedexDaten[id] && window.pokedexDaten[id].name) || 'Pokémon',
                            habitat: poke.habitat || '—',
                            levelRange: poke.levelRange || '—',
                            morning: rates.morning || '--',
                            day: rates.day || '--',
                            night: rates.night || '--',
                            rate: poke.rate || '--',
                            seasons: Array.isArray(poke.seasons) && poke.seasons.length ? poke.seasons : ['Frühling','Sommer','Herbst','Winter'],
                            heldItem: poke.heldItem || '—',
                            moves: Array.isArray(poke.moves) ? poke.moves.join(', ') : '—'
                        });
                    });
                });
            });
        });
        return rows;
    };

    window.RegionModule = { render };

})();
