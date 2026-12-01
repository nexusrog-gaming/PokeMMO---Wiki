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
const guideScriptMap={
 'geld-verdienen':['geldVerdienen','modules/geld-verdienen.js'],
 'boss-fights':['bossFights','modules/boss-fights.js'],
 'arena-rerun':['arenaRerun','modules/arena-rerun.js'],
 'normale-raids':['normaleRaids','modules/normale-raids.js'],
 'event-raids':['eventRaids','modules/event-raids.js']
};
function loadScriptOnce(src){
 return new Promise((resolve,reject)=>{
  const existing=[...document.scripts].find(s=>s.dataset.wikiModule===src);
  if(existing){if(existing.dataset.loaded==='true'){resolve();return;}existing.addEventListener('load',resolve,{once:true});existing.addEventListener('error',()=>reject(new Error('Modul konnte nicht geladen werden: '+src)),{once:true});return;}
  const script=document.createElement('script');script.src=new URL(src,document.baseURI).href;script.dataset.wikiModule=src;
  script.onload=()=>{script.dataset.loaded='true';resolve();};script.onerror=()=>reject(new Error('Modul konnte nicht geladen werden: '+src));document.body.appendChild(script);
 });
}
async function renderGuide(page){
 const entry=guideScriptMap[page];
 if(!entry) return false;
 const [key,src]=entry; const root=document.getElementById('content');
 try{
  if(!window.GuideModules||!window.GuideModules[key]||typeof window.GuideModules[key].render!=='function') await loadScriptOnce(src);
  const guide=window.GuideModules&&window.GuideModules[key];
  if(!guide||typeof guide.render!=='function') throw new Error('Das Guide-Modul wurde geladen, stellt aber keine render-Funktion bereit.');
  guide.render(root); return true;
 }catch(error){
  console.error('Guide konnte nicht geöffnet werden:',page,error);
  root.innerHTML='<div class="eyebrow">Guides</div><h1 class="page-title">Seite konnte nicht geladen werden</h1><p class="page-intro">Der Inhalt konnte nicht geladen werden. Bitte lade die Seite neu.</p><section class="notice">'+String(error.message||error)+'</section>';
  return true;
 }
}
async function showPage(page){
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
 }else if(guideScriptMap[page]){
  await renderGuide(page);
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
document.querySelectorAll('.nav-link, .nav-group-toggle').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.groupToggle){const target=document.getElementById(button.dataset.groupToggle);const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));target.classList.toggle('collapsed',!open);return;}if(button.dataset.toggle){const target=document.getElementById(button.dataset.toggle);const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));target.classList.toggle('collapsed',!open);return;}if(button.dataset.page)showPage(button.dataset.page).catch(error=>{console.error(error);document.getElementById('content').innerHTML='<section class="notice">Diese Seite konnte nicht geöffnet werden. Bitte lade das Wiki neu.</section>';});}));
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
