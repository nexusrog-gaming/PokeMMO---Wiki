// Fundorte werden direkt aus den regionalen Kartendaten gelesen. Dadurch erscheinen
// automatisch alle Einträge aus „Karte & wichtige Orte“ -> „Wilde Pokémon“.
window.PokemonFundorte = window.PokemonFundorte || {};

window.getPokemonFundorteFromRegions = function(pokemonId) {
  const wanted = String(pokemonId).padStart(3, '0');
  const regionOrder = [
    ['kanto', 'Kanto'], ['johto', 'Johto'], ['hoenn', 'Hoenn'],
    ['sinnoh', 'Sinnoh'], ['einall', 'Einall']
  ];
  const result = [];
  for (const [key, regionName] of regionOrder) {
    const region = (window.RegionData || {})[key];
    if (!region) continue;
    const sections = region.sections || [];
    // Nur Orte aus „Karte & wichtige Orte“, in ihrer ursprünglichen Reihenfolge.
    for (const section of sections) {
      if (section.key !== 'map' && section.title !== 'Karte & wichtige Orte') continue;
      for (const location of (section.locations || [])) {
        const wild = location.wildPokemon || [];
        for (const entry of wild) {
          const item = typeof entry === 'string' ? { id: entry } : entry;
          if (!item || String(item.id || '').padStart(3, '0') !== wanted) continue;
          const rates = item.rates || {};
          result.push({
            region: regionName,
            route: location.name || 'Unbekannter Ort',
            pokemon: item.name || ((window.pokedexDaten || {})[wanted] || {}).name || wanted,
            habitat: item.habitat || '—',
            levelRange: item.levelRange || '—',
            morning: rates.morning || '—',
            day: rates.day || '—',
            night: rates.night || '—',
            heldItem: item.heldItem || '—',
            moves: Array.isArray(item.moves) ? item.moves.join(', ') : (item.moves || '—')
          });
        }
      }
    }
  }
  return result;
};
