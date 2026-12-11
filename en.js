/* English version. The language comes from ?lang=en|fr, then the saved choice, then the browser language. */
(function(){
  let q=null,L=null;
  try{q=new URLSearchParams(location.search).get('lang')}catch(e){}
  if(q!=='en'&&q!=='fr')q=null;
  try{if(q)localStorage.setItem('suivi-lang',q);L=q||localStorage.getItem('suivi-lang')}catch(e){L=q}
  if(L!=='en'&&L!=='fr')L=/^fr\b/i.test(navigator.language||'fr')?'fr':'en';
  window.LANG=L;
})();
window.setLang=function(l){try{localStorage.setItem('suivi-lang',l)}catch(e){}const u=new URL(location.href);u.searchParams.delete('lang');location.replace(u.pathname+u.search+u.hash)};

if(window.LANG==='en'){
  document.documentElement.lang='en';
  /* ---------- Game content ---------- */
  const ED=(window.EN_DATA||{});
  const byId=(arr,id)=>arr.find(x=>x.id===id);
  window.ENNOTE={};
  Object.keys(ED).forEach(k=>{
    const v=ED[k],i=k.indexOf('.'),grp=k.slice(0,i),rest=k.slice(i+1);
    if(grp==='NOTE'){window.ENNOTE[rest]=v;if(typeof NOTE!=='undefined')NOTE[rest]=v;return}
    const j=rest.lastIndexOf('.'),id=rest.slice(0,j),f=rest.slice(j+1);
    if(f==='who')return;
    let o=null;
    if(grp==='CH')o=CH[+id];else if(grp==='ML')o=ML[id];
    else o=byId({OPT,SF,ACT,CNT,TR,REG,MI,COL}[grp],id);
    if(!o)return;
    if(grp==='COL'&&/^L\d$/.test(f)){o.links[+f.slice(1)][0]=v;return}
    o[f]=v;
  });
  Object.keys(FR).forEach(k=>delete FR[k]);
  Object.keys(FRM).forEach(k=>delete FRM[k]);
  if(typeof BLAB!=='undefined')BLAB.forEach(l=>{l[0]={'Mont Kalaga':'Mount Kalaga','Aéroport':'Airport','Golfe':'Gulf','Océan':'Ocean'}[l[0]]||l[0]});

  /* ---------- Interface ---------- */
  const X={
"% de l'histoire":"% of the story","Activités":"Activities","Ajouter un repère":"Add a marker","Annexes":"Side","Annuler":"Undo","Annuler la validation":"Undo completion","Appliquer":"Apply",
"Argent":"Silver","Or":"Gold","Platine":"Platinum","Bronze":"Bronze","Astuce, choix fait, objet à récupérer…":"Tip, choice made, item to collect…",
"Aucun repère pour l'instant. Touchez 📍 sur la carte, puis l'endroit exact.":"No markers yet. Tap 📍 on the map, then the exact spot.","Autre":"Other",
"Capture importée : placez vos repères avec 📍":"Screenshot imported: place your markers with 📍","Capture importée pour cette visite seulement (stockage indisponible)":"Screenshot imported for this visit only (storage unavailable)",
"Carte":"Map","Carte à collectionner":"Collectible card","Catégorie":"Category","Catégories":"Categories","Ce qui la décrit le mieux":"What describes it best","Ce qui vous a marqué…":"What stood out to you…",
"Ce repère reste privé.":"This marker stays private.","Chambre forte":"Bank vault","Changer de capture":"Change screenshot","Changer de plateforme":"Change platform","Commencer":"Start",
"Comment avez-vous trouvé cette mission ?":"How did you like this mission?","Compteur":"Counter","Compteurs":"Counters","Confirmé ✓":"Confirmed ✓","Connecté avec votre compte Claude":"Signed in with your Claude account",
"Contour blanc : repère d'un joueur. Contour vert : confirmé.":"White outline: a player's marker. Green outline: confirmed.",
"Difficile":"Hard","Facile":"Easy","Frustrante":"Frustrating","Longue":"Long","Mémorable":"Memorable","Fun":"Fun",
"Découverte sous-marine":"Underwater discovery","Déjà faits":"Already done","Dézoomer":"Zoom out","Zoomer":"Zoom in","Enregistrer":"Save","Enregistré sur cet appareil":"Saved on this device",
"Ex. : sous le pont, côté nord":"E.g. under the bridge, north side","Faite ✓":"Done ✓","Faux repère":"Wrong marker","Fermer":"Close","Filtrer : une seule catégorie à la fois":"Filter: one category at a time",
"Filtrer la carte":"Filter the map","Fond :":"Background:","Histoire":"Story","Histoire (cachés)":"Story (hidden)","Personnages":"Characters","Personnages (cachés)":"Characters (hidden)","Secrets":"Secrets","Jeu":"Game",
"Il est bien là":"It's really there","Importer ma capture de la carte":"Import my map screenshot","Inconnus":"Strangers","Jason uniquement":"Jason only","Lucia uniquement":"Lucia only","Je l'ai trouvé":"I found it",
"Lame de couteau":"Knife flight","Les activités de Leonida. Les essayer toutes une fois débloque le trophée Master of None. Fléchettes, bowling et parc d'attractions ont été coupés du jeu.":"Leonida's activities. Trying each one once unlocks the Master of None trophy. Darts, bowling and the amusement park were cut from the game.",
"Les autres joueurs voient ce repère et son nom (sans votre identité). Ils peuvent le confirmer ou le signaler.":"Other players see this marker and its name (not your identity). They can confirm or report it.",
"Les histoires des personnages étranges de Leonida. Chaque personnage apparaît à son chapitre, et ses missions se dévoilent une par une.":"The stories of Leonida's strange characters. Each character appears in their chapter, and their missions are revealed one by one.",
"Les repères posés sur votre capture ne peuvent pas être partagés : la capture n'est pas la même chez les autres.":"Markers placed on your screenshot can't be shared: other players don't have the same screenshot.",
"Lieu WAiNK":"WAiNK location","Lieu à confirmer":"Location to confirm","Ma capture":"My screenshot","Manquable":"Missable","Marquer obtenu":"Mark as earned","Masquer les trouvés":"Hide found",
"Mentions légales et confidentialité":"Legal notice and privacy","Merci, repère signalé":"Thanks, marker reported","Mes notes":"My notes","Mission en cours":"Current mission","Mission suivante":"Next mission","Mission validée":"Mission completed",
"Missions terminées":"Missions completed","Mode ajout terminé":"Add mode off","Modifier":"Edit","Moins":"Minus","Plus":"Plus","Méditation":"Meditation","Météorite":"Meteorite",
"Nom ou indice (facultatif)":"Name or hint (optional)","Non":"No","Noter la mission":"Rate the mission","Nouveau repère":"New marker","Objectif":"Target","Obtenu ✓":"Earned ✓","Opération de gang":"Gang operation",
"Partager avec les joueurs":"Share with players","Partagé avec les joueurs ✓":"Shared with players ✓","Pas encore publié par les guides":"Not published by guides yet","Pas encore trouvé":"Not found yet",
"Passage sous un pont":"Under-bridge flight","Plan de l'app":"App map","Plan schématique de Leonida. Flèches pour déplacer, plus et moins pour zoomer.":"Schematic map of Leonida. Arrows to move, plus and minus to zoom.",
"Votre carte importée. Flèches pour déplacer, plus et moins pour zoomer.":"Your imported map. Arrows to move, plus and minus to zoom.","Plein écran":"Full screen","Plus tard":"Later",
"Posez vos repères avec 📍":"Place your markers with 📍","Positions non publiées":"Positions not published","Pour les positions exactes, ces cartes de fans (sites externes) :":"For exact positions, these fan maps (external sites):",
"Progression remise à zéro":"Progress reset","Recentrer":"Re-centre","Reprendre ma partie":"Resume my game","Repère ajouté":"Marker added","Repère supprimé":"Marker deleted","Repère enregistré":"Marker saved",
"Repère partagé par un joueur":"Marker shared by a player","Repères des joueurs":"Players' markers","Retirer la capture":"Remove screenshot",
"Retirer la capture de cet appareil ? Les repères placés dessus restent enregistrés.":"Remove the screenshot from this device? Markers placed on it are kept.",
"Rien à trouver ici pour les calques affichés.":"Nothing to find here for the layers shown.","Révéler":"Reveal","Saut":"Jump","Saut BASE":"BASE jump",
"Se cochera tout seul quand vous validerez la mission liée.":"Ticks itself when you complete the linked mission.","Obtenu automatiquement grâce à vos missions validées.":"Earned automatically from your completed missions.",
"Signalé":"Reported","Site de fans externe, avec ses propres publicités. Repérez-y l'emplacement, puis cochez-le ici.":"External fan site, with its own ads. Find the spot there, then tick it here.",
"Somme des sauts, ponts, lames et BASE (plus bas)":"Sum of jumps, bridges, knife flights and BASE (below)","Spoiler":"Spoiler","Succès":"Achievements","Trophées":"Trophies",
"Succès Xbox Series X|S. Ceux liés à une mission se cochent tout seuls quand vous la validez.":"Xbox Series X|S achievements. Those linked to a mission tick themselves when you complete it.",
"Succès caché":"Hidden achievement","Trophée caché":"Hidden trophy","Succès et Gamerscore":"Achievements and Gamerscore","Succès visibles":"Visible achievements","Trophées visibles":"Visible trophies",
"Suivi des succès Xbox activé":"Xbox achievement tracking on","Supprimer":"Delete","Sur le plan de l'app":"On the app map","Sur votre capture":"On your screenshot","Sur quelle console jouez-vous ?":"Which console do you play on?",
"Synchronisé avec votre compte":"Synced with your account","Touchez la carte pour placer le repère":"Tap the map to place the marker","Touchez la carte à l'endroit du repère. Glissez pour vous déplacer.":"Tap the map where the marker goes. Drag to move around.",
"Touchez pour le révéler (spoiler)":"Tap to reveal (spoiler)","Touchez une mission pour lire son résumé. Validez-la, notez-la, et la suivante se dévoile.":"Tap a mission to read its summary. Complete it, rate it, and the next one is revealed.",
"Tout":"All","Tout remettre à zéro":"Reset everything","Trophées : platine, or, argent, bronze":"Trophies: platinum, gold, silver, bronze","Trouvé":"Found","Trouvé ✓":"Found ✓","Un mot (privé)":"A comment (private)",
"Validation annulée":"Completion undone","Valider":"Complete","Voir":"View","Voiture de Randy":"Randy's car","Vos repères":"Your markers","Votre avis":"Your review","Votre repère":"Your marker",
"Zones":"Zones","succès débloqués":"achievements unlocked","À faire":"To do","À obtenir":"To earn","À valider":"To complete","Point de non-retour":"Point of no return","Avant de valider":"Before completing",
"Modifier mon avis":"Edit my review","Retirer mon avis":"Remove my review","Avis retiré":"Review removed","Merci, avis enregistré":"Thanks, review saved","Retirer":"Remove","Retiré":"Removed","Bienvenue":"Welcome",
"Action annulée":"Action undone","Choisissez une image":"Choose an image","Image illisible":"Unreadable image","Calques":"Layers","Mission optionnelle":"Optional mission",
"Partage entre joueurs pas encore disponible sur cette version : vos repères restent sur votre appareil.":"Sharing between players isn't available in this version yet: your markers stay on your device.",
"Histoire terminée. Place aux missions annexes et aux trophées.":"Story complete. On to side missions and trophies.","Pas encore confirmé":"Not confirmed yet","Avis des joueurs :":"Player reviews:","Votre avis :":"Your review:",
"Ma route vers le 100 %":"My road to 100%","Mission terminée":"Mission completed","Missions":"Missions","♥ Soutenir le projet":"♥ Support the project","Scans WAiNK":"WAiNK scans","Menu":"Menu",
"Mentions légales":"Legal notice","Catégories de missions":"Mission categories"
  };
  /* Templates: {n} a number, {s} any text (translated in turn). The English side numbers them {1}, {2}… in order. */
  const TP=[
["Application de fan gratuite, non affiliée à Rockstar Games ni à Take-Two Interactive, ni aux constructeurs de consoles. Grand Theft Auto et GTA sont des marques de Take-Two Interactive. Vos notes et commentaires écrits restent privés ; seules les étoiles et les étiquettes de vos avis alimentent la moyenne des joueurs.","Free fan app, not affiliated with Rockstar Games or Take-Two Interactive, nor with console makers. Grand Theft Auto and GTA are trademarks of Take-Two Interactive. Your notes and written comments stay private; only the stars and tags of your reviews feed the player average."],
["Missions, trophées et objectifs du {n} % : GTA Bites, Timesaver et Push Square (relevés en décembre {n}). Les noms de missions sont traduits par nos soins ; le titre original figure dans chaque fiche. Les noms de trophées restent ceux du jeu.","Missions, trophies and {1}% goals: GTA Bites, Timesaver and Push Square (checked in December {2}). Mission and trophy names are the game's own."],
["Carte interactive : zoomez (molette, pincement ou +/−), faites glisser pour vous déplacer, et posez vos repères avec 📍 (météorites, sauts, ponts…). Le fond est un plan dessiné pour l'app ; vous pouvez le remplacer par votre propre capture de la carte du jeu. Filtrez une seule catégorie, ou touchez une zone pour voir ce qu'il reste à trouver. {n} sur {n} trouvés.","Interactive map: zoom (wheel, pinch or +/−), drag to move around, and place your markers with 📍 (meteorites, jumps, bridges…). The background is a map drawn for the app; you can replace it with your own screenshot of the game map. Filter a single category, or tap a zone to see what's left to find. {1} of {2} found."],
["Ce que demande l'écran {n} % du jeu (trophée A Long Road). Certaines lignes n'exigent qu'une partie du total. Touchez un nom pour corriger l'objectif.","What the game's {1}% screen requires (A Long Road trophy). Some lines only need part of the total. Tap a name to correct the target."],
["Missions facultatives, par chapitre. Elles apparaissent quand vous atteignez leur chapitre. Les manquables disparaissent si l'histoire avance trop, mais ne bloquent ni trophée ni {n} %.","Optional missions, by chapter. They appear when you reach their chapter. Missable ones disappear if the story moves on too far, but they block neither trophies nor {1}%."],
["Indiquez combien de missions principales vous avez déjà terminées ({n} à {n}). Elles seront validées d'un coup ; les suivantes restent cachées.","Enter how many main missions you have already completed ({1} to {2}). They will be completed all at once; the following ones stay hidden."],
["Véhicules et animaux se scannent partout avec l'appli WAiNK : ils n'ont pas d'emplacement fixe. Le {n} % demande {n} véhicules sur {n} et {n} animaux sur {n} ; les animaux sauvages sont surtout au mont Kalaga et dans les Grassrivers.","Vehicles and animals can be scanned anywhere with the WAiNK app: they have no fixed spot. {1}% requires {2} of {3} vehicles and {4} of {5} animals; wild animals are mostly on Mount Kalaga and in the Grassrivers."],
["Débloquées après « Retour sur terre » (chapitre {n}) ou « Pause café » (chapitre {n}). Jason et Lucia doivent chacun méditer.","Unlocked after \"Down to Earth\" (chapter {1}) or \"Coffee Break\" (chapter {2}). Jason and Lucia must each meditate."],
["Une icône jaune apparaît quand vous entrez dans la zone. L'opération ne compte que si vous prenez tous les objets de valeur, coffre compris.","A yellow icon appears when you enter the area. The operation only counts if you take every valuable, safe included."],
["Disponibles en fin de chapitre {n}, après « Démantèlement de la VCIA », avec la mission « C'est là qu'est l'argent ».","Available at the end of chapter {1}, after \"VCIA Takedown\", with the mission \"That's Where the Money Is\"."],
["Liste ouverte au chapitre {n}, après le vol de la Zorrusso.","List opens in chapter {1}, after stealing the Zorrusso."],
["Cela choisit la liste à suivre : trophées PlayStation ou succès Xbox. Vous pourrez changer plus tard dans l'onglet {s}.","This picks the list to track: PlayStation trophies or Xbox achievements. You can change it later in the {1} tab."],
["Ce succès est caché dans le jeu : son nom dévoile une partie de l'histoire. Le révéler ?","This achievement is hidden in the game: its name reveals part of the story. Reveal it?"],
["Ce trophée est caché dans le jeu : son nom dévoile une partie de l'histoire. Le révéler ?","This trophy is hidden in the game: its name reveals part of the story. Reveal it?"],
["Ce succès est caché dans le jeu. Le révéler ?","This achievement is hidden in the game. Reveal it?"],["Ce trophée est caché dans le jeu. Le révéler ?","This trophy is hidden in the game. Reveal it?"],
["{n} repère sur ce fond. Votre capture reste sur cet appareil : elle n'est jamais envoyée ni partagée. Vos repères, eux, sont sauvegardés avec votre progression.","{1} marker on this background. Your screenshot stays on this device: it is never sent or shared. Your markers are saved with your progress."],
["{n} repères sur ce fond. Votre capture reste sur cet appareil : elle n'est jamais envoyée ni partagée. Vos repères, eux, sont sauvegardés avec votre progression.","{1} markers on this background. Your screenshot stays on this device: it is never sent or shared. Your markers are saved with your progress."],
["{s}. Un repère confirmé {n} fois passe en vert ; signalé {n} fois (et plus souvent que confirmé), il disparaît.","{1}. A marker confirmed {2} times turns green; reported {3} times (and more often than confirmed), it disappears."],
["{s} · signalé {n} fois","{1} · reported {2} times"],["Confirmé par {n} joueur","Confirmed by {1} player"],["Confirmé par {n} joueurs","Confirmed by {1} players"],
["« Je l'ai trouvé » ajoute {n} au compteur {s} et confirme le repère.","\"I found it\" adds {1} to the {2} counter and confirms the marker."],
["Cocher « Trouvé » ajoute {n} au compteur {s}.","Ticking \"Found\" adds {1} to the {2} counter."],
["Chapitre {n}, mission {n} sur {n}. {n} mission reste à découvrir.","Chapter {1}, mission {2} of {3}. {4} mission left to discover."],
["Chapitre {n}, mission {n} sur {n}. {n} missions restent à découvrir.","Chapter {1}, mission {2} of {3}. {4} missions left to discover."],
["{s} Les guides consultés ne détaillent pas encore cette mission : notez ce qui vous sert ci-dessous.","{1} The guides we use don't detail this mission yet: note down what helps you below."],
["Chapitre {n} · {s} · mission {n} sur {n}","Chapter {1} · {2} · mission {3} of {4}"],["Chapitre {n} · {s}","Chapter {1} · {2}"],["Chapitre {n}","Chapter {1}"],
["Mission optionnelle · chapitre {n}","Optional mission · chapter {1}"],["Inconnus et détraqués · {s}","Strangers and Freaks · {1}"],["Activité · {s}","Activity · {1}"],
["Apparaît au chapitre {n}.","Appears in chapter {1}."],["Se dévoile à la fin du chapitre {n}.","Revealed at the end of chapter {1}."],
["{n} mission verrouillée.","{1} mission locked."],["{n} missions verrouillées.","{1} missions locked."],["{n} mission verrouillée dans ce chapitre.","{1} mission locked in this chapter."],["{n} missions verrouillées dans ce chapitre.","{1} missions locked in this chapter."],
["{n} mission cachée jusqu'au chapitre {n}.","{1} mission hidden until chapter {2}."],["{n} missions cachées jusqu'au chapitre {n}.","{1} missions hidden until chapter {2}."],
["{n} personnage apparaît à ce chapitre.","{1} character appears in this chapter."],["{n} personnages apparaissent à ce chapitre.","{1} characters appear in this chapter."],
["Partie reprise à la mission {n}","Game resumed at mission {1}"],["Suivi des trophées PS{n} activé","PS{1} trophy tracking on"],["Trophées PS{n}. Ceux liés à une mission se cochent tout seuls quand vous la validez.","PS{1} trophies. Those linked to a mission tick themselves when you complete it."],
["Ouvrir la vraie carte complète (gta{n}map.io) ↗","Open the full real map (gta{1}map.io) ↗"],["Objectifs du {n} %","{1}% goals"],["Ma route vers le {n} %","My road to {1}%"],["Suivi {n} % Leonida","Leonida {1}% Tracker"],
["{s} validée : mission suivante dévoilée","{1} completed: next mission revealed"],["{s} validée","{1} completed"],["Succès débloqué : {s}","Achievement unlocked: {1}"],["Trophée débloqué : {s}","Trophy unlocked: {1}"],
["A débloqué : {s}.","Unlocked: {1}."],["Débloque : {s}.","Unlocks: {1}."],["encore manquables : {s}.","still missable: {1}."],["{s} : obtenu","{1}: earned"],
["Succès caché · {s}","Hidden achievement · {1}"],["Trophée caché · {s}","Hidden trophy · {1}"],["{s} · succès caché","{1} · hidden achievement"],["{s} · succès","{1} · achievement"],["{s} · trophée caché","{1} · hidden trophy"],["{s} · trophée","{1} · trophy"],
["Succès {n} G / {n}","Achievements {1} G / {2}"],["Trophées {n}/{n}","Trophies {1}/{2}"],["Activités {n}/{n}","Activities {1}/{2}"],["Optionnelles {n}/{n}","Optional {1}/{2}"],["Inconnus {n}/{n}","Strangers {1}/{2}"],["Carte {n}/{n}","Map {1}/{2}"],
["sur {n} G","of {1} G"],["{n}/{n} ici","{1}/{2} here"],["{n}/{n} trouvés","{1}/{2} found"],["Note sur {n}","Rating out of {1}"],["{n} sur {n}","{1} of {2}"],["{n} missions","{1} missions"],
["sur {n} avis · souvent {s}","from {1} reviews · often {2}"],["sur {n} avis","from {1} reviews"],["Titre original : {s}","Original title: {1}"],
["Repère d'un joueur : {s}","Player's marker: {1}"],["{s}, trouvé","{1}, found"],["{s}, confirmé","{1}, confirmed"],["· {s}","· {1}"],["{s} : {s}","{1}: {2}"]
  ];
  const NUM='(\\d+(?:[  ]\\d{3})*(?:,\\d+)?)',esc=s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&');
  const RX=TP.map(([fr,en])=>{const kinds=[];const re=esc(fr).replace(/\{([ns])\}/g,(m,k)=>{kinds.push(k);return k==='n'?NUM:'(.+?)'});return [new RegExp('^'+re+'$'),en,kinds]});
  function tr(t){
    if(Object.prototype.hasOwnProperty.call(X,t))return X[t];
    if(/^« .* »$/.test(t))return t.slice(2,-2).split(' », « ').map(x=>'"'+tr(x)+'"').join(', ');
    for(const [re,en,kinds] of RX){const m=t.match(re);if(m)return en.replace(/\{(\d)\}/g,(_,i)=>{const v=m[+i];return kinds[i-1]==='s'?tr(v):v.replace(/[  ]/g,',')})}
    if(t.includes(', ')&&t.split(', ').every(x=>X[x]))return t.split(', ').map(x=>X[x]).join(', ');
    return t;
  }
  window.trEN=tr;
  const one=s=>{const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m[2])return s;const r=tr(m[2]);return r===m[2]?s:m[1]+r+m[3]};
  const SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1};
  function walk(n){
    if(n.nodeType===3){if(!(n.parentNode&&SKIP[n.parentNode.nodeName])){const v=one(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}return}
    if(n.nodeType!==1||SKIP[n.nodeName]&&n.nodeName!=='INPUT'&&n.nodeName!=='TEXTAREA')return;
    for(const a of ['aria-label','placeholder','title']){const v=n.getAttribute&&n.getAttribute(a);if(v){const w=one(v);if(w!==v)n.setAttribute(a,w)}}
    if(n.nodeName==='INPUT'||n.nodeName==='TEXTAREA')return;
    for(const c of n.childNodes)walk(c);
  }
  new MutationObserver(ms=>{for(const m of ms){m.addedNodes.forEach(walk)}}).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',()=>{walk(document.body);document.title=tr(document.title)});
  const cf=window.confirm;window.confirm=m=>cf.call(window,tr(m));
}
/* Language switch in the footer */
document.addEventListener('DOMContentLoaded',()=>{
  const f=document.getElementById('footlinks');if(!f)return;
  const en=window.LANG==='en';
  f.insertAdjacentHTML('beforeend','<button type="button" id="langsw" style="margin-left:12px;min-height:44px" aria-label="'+(en?'Passer en français':'Switch to English')+'">'+(en?'Français':'English')+'</button>');
  document.getElementById('langsw').onclick=()=>window.setLang(en?'fr':'en');
});
