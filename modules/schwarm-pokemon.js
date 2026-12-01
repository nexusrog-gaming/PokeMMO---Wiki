/* Schwarm-Pokémon: deutschsprachige Übersicht bekannter Schwarm-Orte.
   Die Orts-/Pokémon-Kombinationen basieren auf der verlinkten PokeMMO-Wiki-Liste.
   Die Liste ist laut Quelle nicht vollständig und ist keine Live-Meldung. */
(function () {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[ch]));
  const norm = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9♀♂]/g,'');
  const eingebetteteSchwarmDaten = {"Kanto":[{"location":"Route 1","pokemon":["Pikachu","Bidoof"]},{"location":"Route 2","pokemon":["Beedrill","Butterfree","Kricketot","Zangoose","Zigzagoon"]},{"location":"Route 3","pokemon":["Baltoy","Charmander","Gulpin"]},{"location":"Route 4","pokemon":["Buizel"]},{"location":"Route 5","pokemon":["Plusle","Minun","Shinx"]},{"location":"Route 6","pokemon":["Linoone"]},{"location":"Route 7","pokemon":["Porygon"]},{"location":"Route 8","pokemon":["Ninetales","Arcanine"]},{"location":"Route 9","pokemon":["Mawile","Sableye"]},{"location":"Route 10","pokemon":["Plusle","Minun","Bibarel","Loudred"]},{"location":"Route 11","pokemon":["Luxio","Snorlax","Riolu"]},{"location":"Route 12","pokemon":["Relicanth","Lumineon"]},{"location":"Route 13","pokemon":["Chansey","Floatzel"]},{"location":"Route 14","pokemon":["Scyther","Pinsir"]},{"location":"Route 15","pokemon":["Chansey","Tauros"]},{"location":"Route 16","pokemon":["Snorlax","Swalot"]},{"location":"Route 17","pokemon":["Minun","Plusle"]},{"location":"Route 18","pokemon":["Minun","Plusle","Bonsly"]},{"location":"Route 19","pokemon":["Dratini","Starmie","Clamperl"]},{"location":"Route 20","pokemon":["Clamperl","Cloyster","Wailmer"]},{"location":"Route 21","pokemon":["Victreebel","Vileplume","Starmie","Wailmer"]},{"location":"Route 22","pokemon":["Zigzagoon","Bidoof","Whismur"]},{"location":"Route 23","pokemon":["Exeggutor","Nidoqueen","Nidoking"]},{"location":"Route 24","pokemon":["Squirtle","Buneary"]},{"location":"Route 25","pokemon":["Buneary"]},{"location":"Vertania-Wald","pokemon":["Budew","Kricketot","Bulbasaur"]},{"location":"Mondberg","pokemon":["Cleffa","Clefable","Chingling"]},{"location":"Orania City","pokemon":["Wingull"]},{"location":"Digda-Höhle","pokemon":["Bronzor","Makuhita"]},{"location":"Felstunnel","pokemon":["Sableye","Kangaskhan","Mawile","Bibarel"]},{"location":"Pokémon-Turm","pokemon":["Gengar","Shuppet","Misdreavus","Duskull"]},{"location":"Safari-Zone","pokemon":["Nidoking","Nidoqueen"]},{"location":"Kraftwerk","pokemon":["Magnezone","Electivire","Luxray"]},{"location":"Seeschauminseln","pokemon":["Bronzor","Snorunt","Seel"]},{"location":"Pokémon-Haus","pokemon":["Ninetales","Arcanine","Magmortar"]},{"location":"Siegesstraße","pokemon":["Hitmontop","Absol","Hariyama","Dragonite"]},{"location":"Azuria-Höhle","pokemon":["Wigglytuff","Raichu"]},{"location":"Schatzstrand","pokemon":["Pelipper","Gabite"]},{"location":"Glutstraße","pokemon":["Torkoal","Numel"]},{"location":"Glutberg","pokemon":["Charmeleon","Torkoal","Camerupt"]},{"location":"Kap Brink","pokemon":["Wartortle"]},{"location":"Bindebrücke","pokemon":["Roselia","Kirlia"]},{"location":"Beerenforst","pokemon":["Carnivine","Ivysaur","Spoink"]},{"location":"Eiskaskadenhöhle","pokemon":["Spheal"]},{"location":"Wasserlabyrinth","pokemon":["Dragonite","Kingdra"]},{"location":"Erholungsort","pokemon":["Pelipper","Feebas"]},{"location":"Verlorene Höhle","pokemon":["Mismagius","Absol","Honchkrow"]},{"location":"Fünf-Insel-Wiese","pokemon":["Togepi","Jigglypuff","Lopunny"]},{"location":"Gedenksäule","pokemon":["Dusknoir"]},{"location":"Ruinen-Tal","pokemon":["Yanmega","Grumpig","Xatu","Jolteon"]},{"location":"Wasserweg","pokemon":["Slowking","Carnivine","Politoed"]},{"location":"Musterbuschwald","pokemon":["Scyther","Pinsir","Beautifly"]},{"location":"Verirrte Insel","pokemon":["Dragonite"]},{"location":"Grüner Pfad","pokemon":["Gorebyss","Huntail"]},{"location":"Schlucht-Eingang","pokemon":["Tyranitar","Absol"]},{"location":"Sevault-Schlucht","pokemon":["Steelix","Absol","Claydol"]},{"location":"Tanoby-Ruinen","pokemon":["Relicanth","Aerodactyl","Omastar"]},{"location":"Trainer-Turm","pokemon":["Mantyke"]}],"Hoenn":[{"location":"Route 101","pokemon":["Starly"]},{"location":"Route 102","pokemon":["Meowth","Shinx"]},{"location":"Route 103","pokemon":["Zorua","Shellos"]},{"location":"Route 104","pokemon":["Petilil","Cottonee","Chatot","Mudkip"]},{"location":"Route 105","pokemon":["Qwilfish","Seadra"]},{"location":"Route 106","pokemon":["Remoraid","Octillery","Staryu","Krabby"]},{"location":"Route 107","pokemon":["Qwilfish"]},{"location":"Route 108","pokemon":["Gyarados","Dratini"]},{"location":"Route 109","pokemon":["Wailmer","Staryu"]},{"location":"Route 110","pokemon":["Shellos","Chatot"]},{"location":"Route 111","pokemon":["Gible","Kricketot","Krokorok"]},{"location":"Route 112","pokemon":["Tyrogue","Ponyta"]},{"location":"Route 113","pokemon":["Magby","Growlithe"]},{"location":"Route 114","pokemon":["Misdreavus","Skorupi","Gligar","Combusken"]},{"location":"Route 115","pokemon":["Clefairy","Staravia","Jigglypuff"]},{"location":"Route 116","pokemon":["Torchic","Delcatty"]},{"location":"Route 117","pokemon":["Deerling","Roserade"]},{"location":"Route 118","pokemon":["Raichu","Aipom"]},{"location":"Route 119","pokemon":["Vileplume","Carnivine"]},{"location":"Route 120","pokemon":["Carnivine","Wooper","Grovyle"]},{"location":"Route 121","pokemon":["Bellossom","Aipom","Hypno"]},{"location":"Route 122","pokemon":["Gastly","Misdreavus"]},{"location":"Route 123","pokemon":["Bellossom"]},{"location":"Route 124","pokemon":["Cloyster","Starmie"]},{"location":"Route 125","pokemon":["Lapras","Seel"]},{"location":"Route 126","pokemon":["Finneon","Dragonair","Gorebyss"]},{"location":"Route 127","pokemon":["Wailord","Huntail"]},{"location":"Route 128","pokemon":["Qwilfish","Lumineon"]},{"location":"Route 129","pokemon":["Finneon"]},{"location":"Route 130","pokemon":["Altaria","Hoppip"]},{"location":"Route 131","pokemon":["Dratini","Altaria"]},{"location":"Route 132","pokemon":["Kingdra","Skorupi","Gyarados"]},{"location":"Route 133","pokemon":["Hoppip","Gyarados"]},{"location":"Route 134","pokemon":["Kingdra"]},{"location":"Petalburg-Wald","pokemon":["Spinarak","Petilil","Cottonee","Treecko"]},{"location":"Granithöhle","pokemon":["Onix"]},{"location":"Fahrradweg-Tunnel","pokemon":["Mime Jr.","Jigglypuff"]},{"location":"Feuriger Pfad","pokemon":["Tyrogue","Diglett"]},{"location":"Steilpass","pokemon":["Combusken"]},{"location":"Wüstenturm","pokemon":["Gible"]},{"location":"Magma-Versteck","pokemon":["Camerupt"]},{"location":"Aqua-Versteck","pokemon":["Sharpedo"]},{"location":"Meteorfälle","pokemon":["Salamence","Steelix","Bagon","Clefairy","Beldum","Metagross"]},{"location":"Neu Malvenfroh","pokemon":["Elekid","Rotom","Porygon","Pikachu"]},{"location":"Versiegelte Kammer","pokemon":["Crobat"]},{"location":"Safari-Zone","pokemon":["Buneary","Pidgeotto","Kakuna"]},{"location":"Xeneroville","pokemon":["Feebas"]},{"location":"Pyroberg","pokemon":["Bronzor","Bronzong","Cubone","Munna","Musharna","Growlithe","Arcanine","Gastly","Chingling"]},{"location":"Küstenhöhle","pokemon":["Dewgong","Delibird"]},{"location":"Unterwasser","pokemon":["Octillery","Corsola"]},{"location":"Tiefseehöhle","pokemon":["Crobat"]},{"location":"Himmelturm","pokemon":["Flygon","Pidgeot","Staraptor"]},{"location":"Top Vier-Insel","pokemon":["Altaria"]},{"location":"Siegesstraße","pokemon":["Hitmonlee","Hitmonchan"]},{"location":"Kampfzone","pokemon":["Mantyke"]},{"location":"Künstlerhöhle","pokemon":["Smeargle"]},{"location":"Wüstenunterführung","pokemon":["Dugtrio","Loudred","Exploud","Gabite"]},{"location":"Verlassenes Schiff","pokemon":["Marshtomp","Quagsire","Spiritomb","Golduck"]}],"Sinnoh":[{"location":"Route 201","pokemon":["Nidoran♀","Nidoran♂","Growlithe","Doduo"]},{"location":"Route 202","pokemon":["Sentret","Zigzagoon"]},{"location":"Route 203","pokemon":["Seedot"]},{"location":"Route 204","pokemon":["Lotad","Sunkern","Piplup","Pineco"]},{"location":"Route 205","pokemon":["Elekid","Turtwig"]},{"location":"Route 206","pokemon":["Stantler","Larvitar","Baltoy"]},{"location":"Route 207","pokemon":["Chimchar","Phanpy","Larvitar"]},{"location":"Route 208","pokemon":["Smeargle","Pidgeotto","Gyarados","Dunsparce","Zangoose"]},{"location":"Route 209","pokemon":["Vulpix","Snubbull","Cubone"]},{"location":"Route 210","pokemon":["Bagon","Miltank","Dratini","Zangoose","Kecleon","Tauros"]},{"location":"Route 211","pokemon":["Teddiursa","Monferno","Tyrogue"]},{"location":"Route 212","pokemon":["Grotle","Ekans","Lombre","Smeargle","Grimer"]},{"location":"Route 213","pokemon":["Swellow","Krabby"]},{"location":"Route 214","pokemon":["Mightyena","Hypno","Vulpix","Houndoom"]},{"location":"Route 215","pokemon":["Gliscor","Drowzee","Hypno"]},{"location":"Route 216","pokemon":["Ursaring","Delibird"]},{"location":"Route 217","pokemon":["Ursaring","Froslass"]},{"location":"Route 218","pokemon":["Ditto","Voltorb"]},{"location":"Route 219","pokemon":["Mantyke","Krabby"]},{"location":"Route 220","pokemon":["Mantine"]},{"location":"Route 221","pokemon":["Primeape","Bonsly","Farfetch'd"]},{"location":"Route 222","pokemon":["Skitty","Kingler","Flaaffy"]},{"location":"Route 223","pokemon":["Lapras"]},{"location":"Route 224","pokemon":["Shuckle","Xatu"]},{"location":"Route 225","pokemon":["Makuhita"]},{"location":"Route 226","pokemon":["Primeape","Kingler"]},{"location":"Route 227","pokemon":["Spinda"]},{"location":"Route 228","pokemon":["Sandslash","Dunsparce","Vibrava"]},{"location":"Route 229","pokemon":["Venomoth","Forretress"]},{"location":"Route 230","pokemon":["Victreebel","Vileplume","Togekiss"]},{"location":"See der Wahrheit","pokemon":["Wobbuffet","Surskit"]},{"location":"Erzelingen-Mine","pokemon":["Diglett","Sandshrew","Aron"]},{"location":"Wahrheitsgrotte","pokemon":["Krokorok"]},{"location":"Blumenparadies","pokemon":["Cherubi","Combee","Munchlax"]},{"location":"Windkraftwerk","pokemon":["Electrike","Mareep"]},{"location":"Ewigwald","pokemon":["Beedrill","Nuzleaf","Butterfree","Petilil","Cottonee","Nincada"]},{"location":"Alte Villa","pokemon":["Raticate","Spinarak"]},{"location":"Irrwald","pokemon":["Sandshrew"]},{"location":"Kraterberg","pokemon":["Cleffa","Clefable","Chingling","Delibird","Milotic","Metang","Exploud"]},{"location":"See der Stärke","pokemon":["Nidorina","Nidorino"]},{"location":"See der Kühnheit","pokemon":["Solrock","Lickilicky"]},{"location":"Weideburg","pokemon":["Chinchou"]},{"location":"Großmoor","pokemon":["Arbok","Exeggcute","Kangaskhan","Shroomish","Kecleon","Croagunk","Gulpin","Skorupi"]},{"location":"Trophäengarten","pokemon":["Roserade","Raichu"]},{"location":"Eiseninsel","pokemon":["Beldum","Skarmory","Mawile","Lairon"]},{"location":"Feuriohütte","pokemon":["Skiploom","Aron"]},{"location":"See der Kühnheit-Ufer","pokemon":["Prinplup","Mamoswine"]},{"location":"See der Stärke-Ufer","pokemon":["Smoochum","Lunatone"]},{"location":"Speersäule","pokemon":["Metagross"]},{"location":"Sendeturmquelle","pokemon":["Deerling","Dusknoir","Lunatone"]},{"location":"Siegesstraße","pokemon":["Garchomp","Dragonite","Rhydon","Gabite"]},{"location":"Umkehrhöhle","pokemon":["Dusknoir"]},{"location":"Kahlberg","pokemon":["Magmortar","Torkoal"]},{"location":"Tempel von Blizzach","pokemon":["Weavile"]}],"Einall":[{"location":"Route 1","pokemon":["Farfetch'd","Dunsparce"]},{"location":"Route 2","pokemon":["Lickitung","Wynaut"]},{"location":"Route 3","pokemon":["Yanma","Illumise","Volbeat","Psyduck","Buizel"]},{"location":"Route 4","pokemon":["Sandshrew","Minccino","Skorupi","Hippopotas"]},{"location":"Route 5","pokemon":["Mareep","Natu","Smeargle"]},{"location":"Route 6","pokemon":["Loudred","Plusle","Minun","Marill"]},{"location":"Route 7","pokemon":["Furret","Zangoose","Seviper"]},{"location":"Route 8","pokemon":["Quagsire","Croagunk"]},{"location":"Route 9","pokemon":["Muk","Houndour","Swalot","Mightyena"]},{"location":"Route 10","pokemon":["Tyrogue","Riolu"]},{"location":"Route 11","pokemon":["Parasect","Masquerain","Breloom"]},{"location":"Route 12","pokemon":["Pinsir","Dunsparce"]},{"location":"Route 13","pokemon":["Banette","Tangrowth","Drapion"]},{"location":"Route 14","pokemon":["Yanmega","Dragonite"]},{"location":"Route 15","pokemon":["Mankey"]},{"location":"Route 16","pokemon":["Pineco","Sunkern"]},{"location":"Route 18","pokemon":["Tropius","Exeggcute","Carnivine"]},{"location":"Traumbrache","pokemon":["Rotom","Golbat","Mareep","Wigglytuff","Jigglypuff","Musharna"]},{"location":"Quellhöhle","pokemon":["Plusle","Zubat","Psyduck"]},{"location":"Wald von Nevaio","pokemon":["Slakoth","Vigoroth","Croagunk","Paras","Shroomish","Carnivine"]},{"location":"Wüstenresort","pokemon":["Numel","Sandshrew","Trapinch","Skarmory","Skorupi"]},{"location":"Wüstenruine","pokemon":["Flygon","Tyranitar","Drapion"]},{"location":"Verlorener Wald","pokemon":["Pinsir","Combee","Heracross"]},{"location":"Kühlcontainer","pokemon":["Sneasel","Wingull","Buizel"]},{"location":"Mistralton-Höhle","pokemon":["Riolu","Aron"]},{"location":"Elektrolithhöhle","pokemon":["Magnemite","Nosepass"]},{"location":"Turm des Himmels","pokemon":["Chimecho","Shuppet"]},{"location":"Wendelberg","pokemon":["Larvitar"]},{"location":"Moor von Nevaio","pokemon":["Croagunk"]},{"location":"Drachenstiege","pokemon":["Riolu","Dragonair","Shelgon","Altaria","Vibrava"]},{"location":"Siegesstraße","pokemon":["Skarmory","Aggron","Sandslash","Steelix","Altaria"]},{"location":"Höhle der Prüfung","pokemon":["Tyranitar","Aggron","Lickilicky","Lucario"]},{"location":"Dorfbrücke","pokemon":["Eevee","Dunsparce","Seviper"]},{"location":"Riesengrotte","pokemon":["Tangrowth","Crobat","Metagross","Bronzong","Weavile","Clefable","Mamoswine"]},{"location":"P2-Labor","pokemon":["Weezing"]},{"location":"Ondula-Bucht","pokemon":["Lapras","Kingdra"]},{"location":"Schrein der Ernte","pokemon":["Slowpoke","Growlithe"]}],"Johto":[{"location":"Route 29","pokemon":["Shinx"]},{"location":"Route 31","pokemon":["Chikorita","Ledian"]},{"location":"Route 34","pokemon":["Riolu"]},{"location":"Route 36","pokemon":["Vigoroth"]},{"location":"Route 37","pokemon":["Zorua"]},{"location":"Route 38","pokemon":["Plusle"]},{"location":"Route 40","pokemon":["Wailmer (im Wasser)"]},{"location":"Route 41","pokemon":["Sharpedo (im Wasser)"]},{"location":"Route 42","pokemon":["Floatzel"]},{"location":"Route 43","pokemon":["Kirlia"]},{"location":"Route 44","pokemon":["Masquerain"]},{"location":"Route 45","pokemon":["Typhlosion"]},{"location":"Route 47","pokemon":["Pelipper (im Wasser)"]},{"location":"Route 48","pokemon":["Meganium"]},{"location":"Route 27","pokemon":["Medicham"]},{"location":"Route 26","pokemon":["Medicham"]},{"location":"Route 28","pokemon":["Absol"]},{"location":"Dunkelhöhle","pokemon":["Sableye"]},{"location":"Union-Höhle","pokemon":["Shellos (Westliches Meer)"]},{"location":"Flegmon-Brunnen","pokemon":["Barboach"]},{"location":"Ruinen von Alph","pokemon":["Baltoy"]},{"location":"Ilex-Wald","pokemon":["Roselia"]},{"location":"Turmruine","pokemon":["Houndoom"]},{"location":"Glockenpfad","pokemon":["Chimecho"]},{"location":"Klippenhöhle","pokemon":["Lairon"]},{"location":"See des Zorns","pokemon":["Lotad (im Wasser)","Feebas (im Wasser)"]},{"location":"Drachenhöhle","pokemon":["Shelgon"]},{"location":"Tohjo-Fälle","pokemon":["Feraligatr"]},{"location":"Silberberg-Höhle","pokemon":["Froslass"]}]};
  const regions = [
    {key:'Kanto',label:'Kanto'}, {key:'Johto',label:'Johto'}, {key:'Hoenn',label:'Hoenn'},
    {key:'Sinnoh',label:'Sinnoh'}, {key:'Einall',label:'Einall'}
  ];
  const getDex = () => window.pokedexDaten || window.pokedexData || window.pokemonData || (typeof pokedexDaten !== 'undefined' ? pokedexDaten : {});
  const lookupPokemon = name => {
    const dex = getDex();
    const pairs = Object.entries(dex);
    const wanted = norm(name);
    let found = pairs.find(([id,p]) => [p?.name,p?.nameEn,p?.englishName,p?.english_name,p?.nameEnglish,p?.en].some(n => norm(n) === wanted));
    if (!found) {
      const alias = EN_TO_DE[norm(name)];
      if (alias) found = pairs.find(([id,p]) => norm(p?.name) === norm(alias));
    }
    if (!found) return null;
    const [id,p] = found;
    return {id:String(id).padStart(3,'0'),name:p?.name || name};
  };
  const EN_TO_DE = {
    'pikachu':'Pikachu','bidoof':'Bidiza','beedrill':'Bibor','butterfree':'Smettbo','kricketot':'Zirpurze','zangoose':'Sengo','zigzagoon':'Fiffyen',
    'baltoy':'Puppance','charmander':'Glumanda','gulpin':'Schluppuck','buizel':'Bamelin','plusle':'Plusle','minun':'Minun','shinx':'Sheinux',
    'linoone':'Geradaks','porygon':'Porygon','ninetales':'Vulnona','arcanine':'Arkani','mawile':'Flunkifer','sableye':'Zobiris','bibarel':'Bidifas',
    'loudred':'Krakeelo','luxio':'Luxio','snorlax':'Relaxo','riolu':'Riolu','relicanth':'Relicanth','lumineon':'Lumineon','chansey':'Chaneira',
    'floatzel':'Bojelin','scyther':'Sichlor','pinsir':'Pinsir','tauros':'Tauros','swalot':'Schlukwech','bonsly':'Mobai','dratini':'Dratini',
    'starmie':'Starmie','clamperl':'Perlu','cloyster':'Austos','wailmer':'Wailmer','victreebel':'Sarzenia','vileplume':'Giflor','whismur':'Flurmel',
    'exeggutor':'Kokowei','nidoqueen':'Nidoqueen','nidoking':'Nidoking','squirtle':'Schiggy','buneary':'Haspiror','budew':'Knospi',
    'bulbasaur':'Bisasam','cleffa':'Pii','clefable':'Pixi','chingling':'Klingplim','wingull':'Wingull','bronzor':'Bronzel','makuhita':'Makuhita',
    'kangaskhan':'Kangama','gengar':'Gengar','shuppet':'Schalellos','misdreavus':'Traunfugil','duskull':'拘','magnezone':'Magnezone',
    'electivire':'Elevoltek','luxray':'Luxtra','snorunt':'Schneppke','seel':'Jurob','magmortar':'Magbrant','hitmontop':'Kapoera','absol':'Absol',
    'hariyama':'Hariyama','dragonite':'Dragoran','wigglytuff':'Knuddeluff','raichu':'Raichu','pelipper':'Schwalboss','gabite':'Knarksel',
    'torkoal':'Qurtel','numel':'Camaub','charmeleon':'Glutexo','camerupt':'Camerupt','wartortle':'Schillok','roselia':'Roselia','kirlia':'Kirlia',
    'carnivine':'Venuflibis','ivysaur':'Bisaknosp','spoink':'Spoink','spheal':'Seemops','kingdra':'Seedraking','feebas':'Barschwa',
    'mismagius':'Traunmagil','honchkrow':'Kramshef','togepi':'Togepi','jigglypuff':'Pummeluff','lopunny':'Schlapor','dusknoir':'Zwirrfinst',
    'yanmega':'Yanmega','grumpig':'Groink','xatu':'Xatu','jolteon':'Blitza','slowking':'Laschoking','politoed':'Quaxo','beautifly':'Schönschuppe',
    'gorebyss':'Saganabyss','huntail':'Aalabyss','tyranitar':'Despotar','steelix':'Stahlos','claydol':'Lepumentas','aerodactyl':'Aerodactyl',
    'omastar':'Amoroso','mantyke':'Mantirps','starly':'Staralili','meowth':'Mauzi','zorua':'Zorua','shellos':'Schalellos','petilil':'Lilminip',
    'cottonee':'Waumboll','chatot':'Plaudagei','mudkip':'Hydropi','qwilfish':'Baldorfish','seadra':'Seemon','remoraid':'Remoraid',
    'octillery':'Octillery','staryu':'Sterndu','krabby':'Krabby','gyarados':'Garados','gible':'Kaumalat','kricketot':'Zirpurze',
    'krokorok':'Rokkaiman','tyrogue':'Rabauz','ponyta':'Ponita','magby':'Magby','growlithe':'Fukano','skorupi':'Pionskora','gligar':'Skorgla',
    'combusken':'Jungglut','clefairy':'Piepi','staravia':'Staravia','torchic':'Flemmli','delcatty':'Enekoro','deerling':'Sesokitz',
    'roserade':'Roserade','aipom':'Griffel','wooper':'Felino','grovyle':'Reptain','bellossom':'Blubella','hypno':'Hypno','gastly':'Nebulak',
    'lapras':'Lapras','finneon':'Finneon','dragonair':'Dragonir','wailord':'Wailord','altaria':'Altaria','hoppip':'Hoppspross',
    'spinarak':'Webarak','treecko':'Geckarbor','onix':'Onix','mimejr':'Pantimimi','diglett':'Digda','mirage tower':'Wüstenturm',
    'sharpedo':'Tohaido','salamence':'Brutalanda','bagon':'Kindwurm','beldum':'Tanhel','metagross':'Metagross','elekid':'Elekid',
    'rotom':'Rotom','crobat':'Iksbat','pidgeotto':'Tauboga','kakuna':'Kokuna','munna':'Somniam','musharna':'Somnivora',
    'dewgong':'Jugong','delibird':'Botogel','corsola':'Corasonn','flygon':'Libelldra','pidgeot':'Tauboss','staraptor':'Staraptor',
    'hitmonlee':'Kicklee','hitmonchan':'Nockchan','smeargle':'Farbeagle','dugtrio':'Digdri','exploud':'Krawumms','marshtomp':'Moorabbel',
    'quagsire':'Morlord','spiritomb':'Kryppuk','golduck':'Entoron','nidoranf':'Nidoran♀','nidoranm':'Nidoran♂','doduo':'Dodu',
    'sentret':'Wiesor','seedot':'Samurzel','lotad':'Loturzel','sunkern':'Sonnkern','piplup':'Plinfa','pineco':'Tannza',
    'turtwig':'Chelast','stantler':'Damhirplex','larvitar':'Larvitar','chimchar':'Panflam','phanpy':'Phanpy','dunsparce':'Dummisel',
    'vulpix':'Vulpix','snubbull':'Snubbull','cubone':'Tragosso','bagon':'Kindwurm','miltank':'Miltank','kecleon':'Kecleon',
    'teddiursa':'Teddiursa','monferno':'Panpyro','grotle':'Chelcarain','ekans':'Rettan','lombre':'Lombrero','grimer':'Sleima',
    'swellow':'Schwalboss','mightyena':'Magnayen','gliscor':'Skorgro','drowzee':'Traumato','ursaring':'Ursaring','froslass':'Frosdedje',
    'ditto':'Ditto','voltorb':'Voltobal','mantine':'Mantax','primeape':'Rasaff','farfetchd':'Porenta','skitty':'Eneco',
    'kingler':'Kingler','flaaffy':'Waaty','shuckle':'Pottrott','vibrava':'Vibrava','venomoth':'Omot','forretress':'Panzaeron',
    'togekiss':'Togekiss','wobbuffet':'Woingenau','surskit':'Gehweiher','aron':'Stollunior','cherubi':'Kikugi','combee':'Wadribie',
    'munchlax':'Mampfaxo','electrike':'Frizelbliz','mareep':'Voltilamm','nuzleaf':'Blanas','nincada':'Nincada','raticate':'Rattikarl',
    'sandshrew':'Sandan','milotic':'Milotic','metang':'Metang','nidorina':'Nidorina','nidorino':'Nidorino','chinchou':'Lampi',
    'arbok':'Arbok','exeggcute':'Owei','shroomish':'Knilz','croagunk':'Glibunkel','gulpin':'Schluppuck','roselia':'Roselia',
    'skarmory':'Panzaeron','lairon':'Stollrak','skiploom':'Hubelupf','prinplup':'Pliprin','mamoswine':'Mamutel','smoochum':'Kussilla',
    'lunatone':'Lunastein','garchomp':'Knakrack','rhydon':'Rizeros','weavile':'Snibunna','lickitung':'Schlurp','wynaut':'Isso',
    'yanma':'Yanma','illumise':'Illumise','volbeat':'Volbeat','psyduck':'Enton','minccino':'Picochilla','hippopotas':'Hippopotas',
    'natu':'Natu','marill':'Marill','furret':'Wiesenior','seviper':'Vipitis','muk':'Sleimok','houndour':'Hunduster',
    'parasect':'Parasek','masquerain':'Maskeregen','breloom':'Kapilz','banette':'Banette','tangrowth':'Tangoloss','drapion':'Piondragi',
    'mankey':'Menki','tropius':'Tropius','dreamyard':'Traumbrache','zubat':'Zubat','paras':'Paras','hippopotas':'Hippopotas',
    'trapinch':'Knacklion','pidgeotto':'Tauboga','heracross':'Skaraborn','sneasel':'Sniebel','arons':'Stollunior','magnemite':'Magnetilo',
    'nosepass':'Nasgnet','chimecho':'Palimpalim','mistraltoncave':'Mistralton-Höhle','weezing':'Smogmog','eevee':'Evoli',
    'slowpoke':'Flegmon','chikorita':'Endivie','ledian':'Ledian','typhlosion':'Tornupto','meganium':'Meganie','medicham':'Meditalis',
    'barboach':'Schmerbe','baltoy':'Puppance','roselia':'Roselia','houndoom':'Hundemon','lairon':'Stollrak','shelgon':'Draschel',
    'feraligatr':'Impergator','froslass':'Frosdedje'
  };
  const localName = name => lookupPokemon(name)?.name || EN_TO_DE[norm(name)] || name;
  const sprite = name => {
    const match = lookupPokemon(name);
    return match ? `<img class="swarm-sprite" src="sprites/${esc(match.id)}.gif" alt="" loading="lazy" onerror="this.style.display='none'">` : '';
  };
  window.PokedexInfoPages = window.PokedexInfoPages || {};
  window.PokedexInfoPages['schwarm-pokemon'] = {
    render(container) {
      const rawData = window.SchwarmPokemonDaten || eingebetteteSchwarmDaten;
      const sourceData = {
        Kanto: rawData.Kanto || [],
        Johto: rawData.Johto || [],
        Hoenn: rawData.Hoenn || [],
        Sinnoh: rawData.Sinnoh || [],
        Einall: rawData.Einall || rawData.Unova || []
      };
      container.innerHTML = `
        <div class="eyebrow">Pokédex · Begegnungen</div>
        <h1 class="page-title">Schwarm-Pokémon</h1>
        <p class="page-intro">Bekannte Orte und Pokémon-Arten, die laut Wiki bei Schwärmen auftreten können. Die Übersicht ist keine Live-Anzeige. Die Laufzeit wird je nach Quelle mit ungefähr 20 bis 30 Minuten angegeben.</p>
        <style>
          .swarm-hero{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(230px,.75fr);gap:16px;margin:18px 0}
          .swarm-panel{background:var(--panel);border:1px solid var(--border);border-radius:16px;padding:19px;min-width:0}
          .swarm-panel h2{font-size:18px;margin:0 0 8px}
          .swarm-panel p{margin:0;color:var(--muted);font-size:13px}
          .swarm-notice{border-left:3px solid var(--accent);background:rgba(var(--accent-rgb),.09);padding:12px 14px;border-radius:0 10px 10px 0;margin-top:13px;font-size:13px;color:var(--text)}
          .swarm-filter{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:20px 0 12px;padding:14px;background:var(--panel);border:1px solid var(--border);border-radius:14px}
          .swarm-filter label{font-size:13px;color:var(--muted);font-weight:800}
          .swarm-filter select,.swarm-filter input{background:var(--panel2);border:1px solid var(--border);border-radius:9px;padding:9px 11px;color:var(--text);font:inherit}
          .swarm-filter select{min-width:160px}
          .swarm-filter input{flex:1;min-width:180px}
          .swarm-count{color:var(--muted);font-size:12px;margin-left:auto}
          .swarm-table-wrap{overflow:auto;border:1px solid var(--border);border-radius:14px;background:var(--panel)}
          .swarm-table{width:100%;border-collapse:collapse;min-width:490px;font-size:13px}
          .swarm-table th{position:sticky;top:0;text-align:left;padding:12px 14px;background:var(--panel2);color:var(--text);font-size:12px;text-transform:uppercase;letter-spacing:.06em;border-bottom:1px solid var(--border)}
          .swarm-table td{padding:10px 14px;border-bottom:1px solid var(--border);vertical-align:middle}
          .swarm-table tr:last-child td{border-bottom:0}
          .swarm-table tbody tr:hover{background:rgba(var(--accent-rgb),.045)}
          .swarm-location{font-weight:800;white-space:nowrap}
          .swarm-pokemon-list{display:flex;flex-wrap:wrap;gap:7px}
          .swarm-pokemon{display:inline-flex;align-items:center;gap:5px;padding:4px 7px;border:1px solid var(--border);border-radius:9px;background:var(--panel2);white-space:nowrap}
          .swarm-sprite{width:36px;height:32px;object-fit:contain;image-rendering:auto}
          .swarm-source{font-size:12px;color:var(--muted);margin-top:12px}
          .swarm-extra-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:16px 0 20px}
          .swarm-extra-card{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:17px;min-width:0}
          .swarm-extra-card h3{font-size:15px;margin:0 0 8px}
          .swarm-extra-card p,.swarm-extra-card li{font-size:13px;line-height:1.55;color:var(--muted)}
          .swarm-extra-card p{margin:0}
          .swarm-extra-card ul,.swarm-extra-card ol{margin:7px 0 0;padding-left:19px}
          .swarm-extra-card li+li{margin-top:4px}
          .swarm-tag{display:inline-block;padding:3px 7px;border-radius:7px;background:var(--panel2);border:1px solid var(--border);font-size:11px;color:var(--text);margin:0 4px 4px 0}
          .swarm-empty{padding:22px;text-align:center;color:var(--muted)}
          @media(max-width:720px){.swarm-hero,.swarm-extra-grid{grid-template-columns:1fr}.swarm-count{width:100%;margin-left:0}.swarm-table{font-size:12px}.swarm-table th,.swarm-table td{padding:9px}}
        </style>
        <div class="swarm-hero">
          <section class="swarm-panel">
            <h2>Was sind Schwarm-Pokémon?</h2>
            <p>Bei einem Schwarm tauchen an einem bestimmten Ort mehrere Pokémon in der Oberwelt auf. Laut Wiki sind es vier sichtbare Pokémon pro Schwarm; ein Schwarm dauert ungefähr 20 Minuten. Sprich ein Pokémon direkt an, um eine Begegnung auszulösen.</p>
            <div class="swarm-notice"><strong>Wichtig:</strong> Die hier aufgeführten Kombinationen sind bekannte Beispiele aus der Wiki-Liste und laut Quelle nicht vollständig. Aktuelle Schwärme und ihre Orte können sich ändern.</div>
          </section>
          <section class="swarm-panel">
            <h2>Wie finde ich aktive Schwärme?</h2>
            <p>Prüfe die Fernseher im Spiel (außer in Einall) und die Weltkarte. Dort können aktive Schwärme mit Pokémon-Art und Ort gemeldet werden. In Einall wird laut Wiki zwar ein Banner angezeigt, aber kein Pokémon-Symbol direkt auf der Route.</p>
            <div class="swarm-notice"><strong>📣 Sofortmeldung auf unserem Discord:</strong> Unsere Schwarm-Benachrichtigungen werden über <strong>Alphapedia</strong> per Discord-Webhook veröffentlicht. Sobald Alphapedia einen Schwarm meldet und die Schwarm-Benachrichtigung für unseren Server aktiviert ist, erscheint die Meldung automatisch im Discord-Kanal. Du musst dafür nicht selbst die Website aktualisieren. Die Nachricht kann Pokémon, Region, Ort und weitere von Alphapedia gelieferte Angaben enthalten. <a href="https://alpha.pokemmotools.org/" target="_blank" rel="noopener noreferrer" style="color:var(--accent)">Alphapedia öffnen</a> · <a href="https://alpha.pokemmotools.org/help" target="_blank" rel="noopener noreferrer" style="color:var(--accent)">Hilfe</a>.</div>
          </section>
        </div>
        <div class="swarm-extra-grid">
          <section class="swarm-extra-card">
            <h3>🔎 Schritt für Schritt: Schwarm finden</h3>
            <ol>
              <li>Untersuche Fernseher in Häusern, um die Schwarm-Nachricht zu lesen. Diese Methode gilt laut Wiki nicht für Einall.</li>
              <li>Öffne die Weltkarte und suche nach dem Schwarm-Banner mit Pokémon-Art und Ort.</li>
              <li>Reise zum gemeldeten Ort und halte Ausschau nach den Pokémon, die sichtbar in der Oberwelt herumlaufen.</li>
              <li>Sprich das gewünschte Pokémon direkt an. Dadurch startet eine normale wilde Begegnung.</li>
            </ol>
          </section>
          <section class="swarm-extra-card">
            <h3>🎯 Was bringt ein Schwarm?</h3>
            <p>Schwärme können Pokémon zugänglich machen, die in der Region sonst selten oder normalerweise nicht verfügbar sind. Sie sind daher besonders interessant, wenn du gezielt Pokémon für deinen Pokédex suchst.</p>
            <div style="margin-top:10px"><span class="swarm-tag">Zusätzliche Begegnungsmöglichkeit</span><span class="swarm-tag">Regionale Besonderheiten</span><span class="swarm-tag">Seltene Arten</span></div>
          </section>
          <section class="swarm-extra-card">
            <h3>⚠️ Was ein Schwarm nicht garantiert</h3>
            <ul>
              <li><strong>Keine erhöhte Shiny-Chance:</strong> Laut Wiki steigert ein Schwarm die Chance auf ein schillerndes Pokémon nicht.</li>
              <li><strong>Keine besseren IVs:</strong> Schwarm-Pokémon haben dadurch keine verbesserten Individualwerte.</li>
              <li><strong>Keine versteckte Fähigkeit:</strong> Der Schwarm verleiht keine zusätzliche Chance auf eine versteckte Fähigkeit.</li>
              <li><strong>Keine vollständige Liste:</strong> Die bekannten Orte und Arten sind nur eine Sammlung bisher dokumentierter Kombinationen.</li>
            </ul>
          </section>
          <section class="swarm-extra-card">
            <h3>⏱️ Dauer und Begegnungen</h3>
            <p>Die Quellen nennen unterschiedliche ungefähre Laufzeiten: Das Shoutwiki spricht von rund 20 Minuten, die Fandom-Wiki von etwa 30 Minuten. Plane deshalb damit, dass ein Schwarm nur kurz aktiv ist, und prüfe die aktuelle Meldung im Spiel.</p>
            <p style="margin-top:8px">Laut Shoutwiki sind vier Pokémon gleichzeitig am Schwarm-Ort sichtbar. Nachdem du eines davon bekämpft, gefangen oder fliehen gelassen hast, kannst du dasselbe sichtbare Exemplar nicht erneut ansprechen, auch wenn sein Sprite noch zu sehen ist.</p>
          </section>
          <section class="swarm-extra-card">
            <h3>❓ Häufige Fragen</h3>
            <ul>
              <li><strong>Ist die Tabelle live?</strong> Nein. Sie enthält bekannte Fundort-/Arten-Kombinationen, keine aktuelle Schwarm-Meldung.</li>
              <li><strong>Warum finde ich einen Eintrag nicht?</strong> Die Liste kann unvollständig oder veraltet sein. Entscheidend ist die Meldung im Spiel.</li>
              <li><strong>Wie funktioniert Einall?</strong> Laut Wiki zeigt die Karte ein Banner, aber kein Pokémon-Symbol direkt auf der Route; Fernseher melden Schwärme dort nicht wie in den anderen Regionen.</li>
              <li><strong>Kann ich nach einer Art suchen?</strong> Ja. Wähle die Region und gib den deutschen oder englischen Namen ins Suchfeld ein.</li>
            </ul>
          </section>
          <section class="swarm-extra-card">
            <h3>📚 Quellen und Einordnung</h3>
            <p>Die Ortsliste und die grundlegenden Spielmechaniken wurden aus dem PokeMMO-Wiki übertragen. Für die Dauer gibt es abweichende Angaben in einer zweiten Wiki-Quelle. Ältere Forenbeiträge dokumentieren ebenfalls Schwärme, können aber überholte Mechaniken beschreiben.</p>
            <p style="margin-top:8px"><a href="https://pokemmo.shoutwiki.com/wiki/Mass_Outbreak?usetheme=dark" target="_blank" rel="noopener noreferrer" style="color:var(--accent)">PokeMMO Wiki – Schwärme</a> · <a href="https://pokemmo.fandom.com/wiki/Mass_Outbreak" target="_blank" rel="noopener noreferrer" style="color:var(--accent)">PokeMMO Fandom – Mass Outbreak</a> · <a href="https://forums.pokemmo.com/index.php?/topic/51560-pokemmo-guide-implemented-pokemon-locations-held-items/" target="_blank" rel="noopener noreferrer" style="color:var(--accent)">PokeMMO-Forum – ältere Fundort-Dokumentation</a></p>
          </section>
        </div>
        <section class="swarm-panel">
          <div class="section-head" style="margin:0 0 12px">
            <div><h2 style="margin:0">Bekannte Schwarm-Orte</h2><p style="margin:4px 0 0;color:var(--muted);font-size:12px">Wähle eine Region, um nur deren Tabelle anzuzeigen.</p></div>
          </div>
          <div class="swarm-filter">
            <label for="swarm-region">Region</label>
            <select id="swarm-region">${regions.map(r=>`<option value="${esc(r.key)}">${esc(r.label)}</option>`).join('')}</select>
            <input id="swarm-search" type="search" placeholder="Ort oder Pokémon suchen …" aria-label="Schwarm-Orte durchsuchen">
            <span class="swarm-count" id="swarm-count"></span>
          </div>
          <div id="swarm-table-host"></div>
          <p class="swarm-source">Hauptquelle: <a href="https://pokemmo.shoutwiki.com/wiki/Mass_Outbreak?usetheme=dark" target="_blank" rel="noopener noreferrer" style="color:var(--accent)">PokeMMO Wiki – Mass Outbreak</a>. Ortsnamen wurden für diese Seite ins Deutsche übertragen; Pokémon-Namen werden nach Möglichkeit aus den lokalen Pokédex-Daten übernommen.</p>
        </section>
        <div class="footer"><button type="button" class="back-button" id="back-to-pokedex">← Zurück zum Pokédex</button></div>`;
      const regionSelect = container.querySelector('#swarm-region');
      const search = container.querySelector('#swarm-search');
      const host = container.querySelector('#swarm-table-host');
      const count = container.querySelector('#swarm-count');
      function paint() {
        const region = regionSelect.value;
        const q = norm(search.value);
        const rows = (sourceData[region] || []).filter(row => !q || norm(row.location).includes(q) || row.pokemon.some(p => norm(p).includes(q) || norm(localName(p)).includes(q)));
        count.textContent = `${rows.length} Orte`;
        if (!rows.length) {
          host.innerHTML = '<div class="swarm-empty">Keine passenden Einträge in dieser Region gefunden.</div>';
          return;
        }
        host.innerHTML = `<div class="swarm-table-wrap"><table class="swarm-table"><thead><tr><th>Ort / Route</th><th>Mögliche Schwarm-Pokémon</th></tr></thead><tbody>${rows.map(row => `<tr><td class="swarm-location">${esc(row.location)}</td><td><div class="swarm-pokemon-list">${row.pokemon.map(name => `<span class="swarm-pokemon">${sprite(name)}<span>${esc(localName(name))}</span></span>`).join('')}</div></td></tr>`).join('')}</tbody></table></div>`;
      }
      regionSelect.addEventListener('change', paint);
      search.addEventListener('input', paint);
      container.querySelector('#back-to-pokedex')?.addEventListener('click', () => {
        if (typeof window.showWikiPage === 'function') window.showWikiPage('pokedex');
        else document.querySelector('[data-page="pokedex"]')?.click();
      });
      paint();
    }
  };
})();