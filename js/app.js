const themes={
 red:{accent:'#ef4444',rgb:'239,68,68'},
 blue:{accent:'#38bdf8',rgb:'56,189,248'},
 purple:{accent:'#a78bfa',rgb:'167,139,250'},
 yellow:{accent:'#facc15',rgb:'250,204,21'}
};
// Farbwechsel und Speichern werden zentral im Handler weiter unten erledigt.
function setActiveNav(page){
 document.querySelectorAll('.nav-link').forEach(button=>button.classList.toggle('active',button.dataset.page===page));
}
function showPage(page){
 setActiveNav(page);
 const specialPokedexPages={
  'schwarm-pokemon':{title:'Schwarm-Pokémon',key:'swarm',description:'Pokémon, die als Schwarm auftreten.'},
  'alpha-pokemon':{title:'Alpha-Pokémon',key:'alpha',description:'Besondere Alpha-Pokémon und ihre Fundorte.'},
  'pheno-pokemon':{title:'Pheno-Pokémon',key:'pheno',description:'Pokémon aus Phänomenen und besonderen Begegnungen.'},
  'shiny-pokemon':{title:'Shiny-Pokémon',key:'shiny',description:'Übersicht besonderer Shiny-Pokémon.'}
 };
 if(page==='pokedex'||page==='nationaldex'){
  window.PokedexModule.render(document.getElementById('content'),{onOpenPokemon:id=>showPokemon(id,page)});
 }else if(specialPokedexPages[page]){
  const module = window.PokedexInfoPages && window.PokedexInfoPages[page];
  if(module) module.render(document.getElementById('content'));
  else window.PokedexModule.renderCategory(document.getElementById('content'),specialPokedexPages[page],{onOpenPokemon:id=>showPokemon(id,page)});
 }else if(page==='itemdex'){
  window.ItemdexModule.render(document.getElementById('content'));
 }else if(page==='beerendex'){
  window.BeerendexModule.render(document.getElementById('content'));
 }else if(page==='geld-verdienen'){
  window.GuideModules.geldVerdienen.render(document.getElementById('content'));
 }else if(page==='boss-fights'){
  window.GuideModules.bossFights.render(document.getElementById('content'));
 }else if(page==='arena-rerun'){
  window.GuideModules.arenaRerun.render(document.getElementById('content'));
 }else if(page==='normale-raids'){
  window.GuideModules.normaleRaids.render(document.getElementById('content'));
 }else if(page==='event-raids'){
  window.GuideModules.eventRaids.render(document.getElementById('content'));
 }else if(page==='teambuilder'){
  window.TeamBuilderModule.render(document.getElementById('content'));
 }else if(page==='roaming-calendar'){
  window.RoamingCalendarModule.render(document.getElementById('content'));
 }else{
  window.WikiPages.render(document.getElementById('content'),page);
 }
}
window.showWikiPage = showPage;
function showPokemon(id,returnPage='pokedex'){
 setActiveNav('pokedex');
 window.PokedexModule.renderDetail(document.getElementById('content'),id,()=>showPage(returnPage),nextId=>showPokemon(nextId,returnPage));
}
window.openPokemonFromRegion=(id,region)=>showPokemon(id,region);
document.querySelectorAll('.nav-link, .nav-group-toggle').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.groupToggle){const target=document.getElementById(button.dataset.groupToggle);const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));target.classList.toggle('collapsed',!open);return;}if(button.dataset.toggle){const target=document.getElementById(button.dataset.toggle);const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));target.classList.toggle('collapsed',!open);return;}if(button.dataset.page)showPage(button.dataset.page);}));
showPage('erklaerung');

document.addEventListener("DOMContentLoaded", async () => {
    const swatches = document.querySelectorAll(".theme-swatch");

    function applyTheme(theme) {
        const palette = themes[theme] || themes.red;
        document.documentElement.dataset.theme = theme in themes ? theme : "red";
        document.documentElement.style.setProperty('--accent', palette.accent);
        document.documentElement.style.setProperty('--accent-rgb', palette.rgb);
        swatches.forEach(swatch => {
            const isActive = swatch.dataset.theme === theme;
            swatch.setAttribute("aria-pressed", String(isActive));
            swatch.classList.toggle("active", isActive);
        });
    }

    // In Electron wird die Farbe aus config.json geladen; im Browser gilt Rot als Standard.
    let activeTheme = (typeof savedThemeConfig !== "undefined") ? savedThemeConfig : "red";
    if (window.electronAPI?.getThemeColor) {
        try {
            const saved = await window.electronAPI.getThemeColor();
            if (saved && themes[saved]) activeTheme = saved;
        } catch (err) {
            console.warn("Gespeicherte Designfarbe konnte nicht geladen werden:", err);
        }
    }
    applyTheme(activeTheme);

    swatches.forEach(swatch => {
        swatch.addEventListener("click", () => {
            const selectedTheme = swatch.dataset.theme;
            if (!themes[selectedTheme]) return;
            applyTheme(selectedTheme); // Sofort sichtbar ändern
            if (window.electronAPI?.saveThemeColor) {
                window.electronAPI.saveThemeColor(selectedTheme); // Ohne Datei-Dialog speichern
            }
        });
    });
});
