/* Données du jeu : missions, activités, compteurs, trophées. Sources : GTA Bites, Timesaver, Push Square (décembre 2026). */
const CH=[
{t:'Comme au paradis',c:'#ffffff',ctx:'Lucia est en prison après le Prologue : vous jouez Jason dans les Leonida Keys, au service du contrebandier Brian Heder.',m:['Prologue','Gone Fishing','Gear Up','Just a Scratch','Lab Fees','Unwanted Attention','Pipework','Hey Arnold!','Island Dreams','Feng Shui','Coming Home','Buck Me','Clean Up After Donnie','Down to Earth','Clear Skies','Day Release','Swamped','Don Gone','Recalibration','Tourist Trap','Home Sweet Home','Discharge Time']},
{t:'Paradis perdu',c:'#ffc53d',ctx:'L\'histoire part à Port Gellhorn. Chapitre court qui débloque deux systèmes importants.',m:['What\'s in the Bag?','Ambulance Chaser','Just Moved In','Girls\' Trip','Moses','Daily Driver','Slam Dunk','Breakfast Run','Coffee Break','Afternoon Delight','Checking Out']},
{t:'Filles, fric et drogue',c:'#ffe7a8',ctx:'Arrivée à Vice City, en route vers le premier grand braquage du jeu.',m:['Welcome to Vice City','Dealer\'s Choice','Meet the Heders','Dubious Provenance','Mami Knows Best','South Leonida Real Estate','Tyrone','Here, Kitty Kitty','Car Service','Top Billing','Boobie Time','First Impressions','Caught Slipping','Crosstown Traffic','Credit Check','Steal the Zorrusso for Randy','Sinfrontera National Bank','Security Expert','Ride or Die','Company Property','The Missing Link','Safe Word','Cooties','Bricked Up','Hidden Charges','The Cartel Heist']},
{t:'Vice City, baby',c:'#3a0f22',ctx:'Le plus long passage à Vice City, qui mène au second braquage.',m:['Ocean Beach','Another Life','Company Cars','Lawyer Up','Party Hard','Heavy Lifting','Photo/Shoot','Making Gainz','Watch It','Cash Injections','Amateur Hour','Dirty Work','Too Much Baggage','Adventures in Babysitting','Fresh Evidence','Power Play','Child\'s Play','Headliners','Close Surveillance','Delivery Method','Team Building','Fully Catered','VCIA Takedown','Sunset','Starting From Zero']},
{t:'Au sommet du monde',c:'#7a1a3a',ctx:'Chapitre final, court : les deux dernières missions décident de votre fin.',m:['Bird in the Hand','Taking Liberties','VC Baby','Doggie Bag','Operation Savage Glory','Protective Custody','The End of the Road']}
];
const NOTE={
'Prologue':'Jouée avec Lucia : on découvre son passé et comment elle s\'est retrouvée en prison.',
'Gone Fishing':'Première mission de Jason dans les Leonida Keys.',
'Unwanted Attention':'Jason va voir Cal Hampton, qui aide aux opérations de contrebande de Brian. Il faut voler la Phoenix, une étape où beaucoup de joueurs bloquent.',
'Pipework':'En collectant les loyers pour Brian, Jason arrive chez Mandy. La mission se termine sur un choix.',
'Island Dreams':'Débloque les plongées au trésor de Kenton dans les Keys.',
'Coming Home':'Lucia appelle Jason : elle va sortir. Il va la chercher à la prison, puis ils fêtent leurs retrouvailles au Rusty Anchor, où une bagarre éclate avant l\'arrivée de la police. Accepter ou refuser de danser compte pour votre relation. Lucia devient jouable. Conseil : réparez la maison de Jason avant.',
'Tourist Trap':'Point de non-retour du chapitre 1.',
'What\'s in the Bag?':'Arrivée à Port Gellhorn.',
'Moses':'Ouvre la vente de voitures volées à Moses, de 1 000 à 3 000 $ par voiture.',
'Coffee Break':'À partir d\'ici, vous passez librement de Jason à Lucia (maintenir Droite sur la croix directionnelle) et donnez des ordres à votre partenaire.',
'Checking Out':'Point de non-retour du chapitre 2. Ensuite, l\'étape de préparation du départ pour Vice City demande 15 000 $ : volez des voitures pour Moses si besoin.',
'First Impressions':'Première rencontre avec Raul.',
'Steal the Zorrusso for Randy':'Présente Randy et ouvre sa liste de voitures haut de gamme, payées 30 000 à 35 000 $ chacune si elles sont livrées intactes.',
'Sinfrontera National Bank':'Le braquage vu dans la bande-annonce 2 : Lucia tient les guichetiers en joue, Jason gère les otages. Une étape vers « Le braquage du cartel ».',
'The Cartel Heist':'Grand braquage final du chapitre 3, préparé par plusieurs missions (« Expert en sécurité », « Le chaînon manquant », « Le mot de sécurité »…). Longue préparation avec des choix de planification.',
'VCIA Takedown':'Braquage du chapitre 4, avec ses propres missions de préparation et des choix de planification.',
'Sunset':'Point de non-retour du chapitre 4.',
'Protective Custody':'Les choix commencent ici. Votre fin dépend de cette mission et de la finale, de la relation Jason-Lucia, de l\'épargne familiale et de votre profil criminel. Faites une sauvegarde manuelle avant : le jeu ne permet pas de rejouer une mission.',
'The End of the Road':'La finale. Après le générique, le jeu vous replace juste avant, pour voir d\'autres fins sans recommencer.'
};
const FR={"Gone Fishing": "Partie de pêche", "Gear Up": "Équipement", "Just a Scratch": "Une simple égratignure", "Lab Fees": "Frais de labo", "Unwanted Attention": "Attention indésirable", "Pipework": "Plomberie", "Hey Arnold!": "Hé, Arnold !", "Island Dreams": "Rêves d'îles", "Feng Shui": "Feng shui", "Coming Home": "Retour à la maison", "Clean Up After Donnie": "Réparer les dégâts de Donnie", "Down to Earth": "Retour sur terre", "Clear Skies": "Ciel dégagé", "Day Release": "Permission de sortie", "Swamped": "Embourbés", "Don Gone": "Don n'est plus", "Recalibration": "Recalibrage", "Tourist Trap": "Attrape-touristes", "Home Sweet Home": "Douce maison", "Discharge Time": "L'heure de la sortie", "What's in the Bag?": "Qu'y a-t-il dans le sac ?", "Ambulance Chaser": "Chasseur d'ambulances", "Just Moved In": "Fraîchement emménagés", "Girls' Trip": "Virée entre filles", "Daily Driver": "Voiture de tous les jours", "Slam Dunk": "Smash", "Breakfast Run": "Course du petit-déj", "Coffee Break": "Pause café", "Afternoon Delight": "Plaisirs de l'après-midi", "Checking Out": "Départ", "Welcome to Vice City": "Bienvenue à Vice City", "Dealer's Choice": "Au choix du dealer", "Meet the Heders": "Les Heder", "Dubious Provenance": "Provenance douteuse", "Mami Knows Best": "Maman a toujours raison", "South Leonida Real Estate": "Immobilier du sud de Leonida", "Here, Kitty Kitty": "Minou, minou", "Car Service": "Service de voiture", "Top Billing": "En haut de l'affiche", "Boobie Time": "L'heure de Boobie", "First Impressions": "Premières impressions", "Caught Slipping": "Pris au dépourvu", "Crosstown Traffic": "Embouteillages", "Credit Check": "Vérification de crédit", "Steal the Zorrusso for Randy": "Voler la Zorrusso pour Randy", "Sinfrontera National Bank": "Banque nationale Sinfrontera", "Security Expert": "Expert en sécurité", "Ride or Die": "À la vie, à la mort", "Company Property": "Propriété de l'entreprise", "The Missing Link": "Le chaînon manquant", "Safe Word": "Le mot de sécurité", "Cooties": "Microbes", "Bricked Up": "Emmurés", "Hidden Charges": "Frais cachés", "The Cartel Heist": "Le braquage du cartel", "Another Life": "Une autre vie", "Company Cars": "Voitures de fonction", "Lawyer Up": "Prendre un avocat", "Party Hard": "Faire la fête", "Heavy Lifting": "Gros œuvre", "Photo/Shoot": "Photo/Fusillade", "Making Gainz": "Prise de masse", "Watch It": "Attention", "Cash Injections": "Injections de liquide", "Amateur Hour": "Travail d'amateur", "Dirty Work": "Sale boulot", "Too Much Baggage": "Trop de bagages", "Adventures in Babysitting": "Aventures de baby-sitting", "Fresh Evidence": "Nouvelles preuves", "Power Play": "Jeu de pouvoir", "Child's Play": "Jeu d'enfant", "Headliners": "Têtes d'affiche", "Close Surveillance": "Surveillance rapprochée", "Delivery Method": "Mode de livraison", "Team Building": "Esprit d'équipe", "Fully Catered": "Traiteur compris", "VCIA Takedown": "Démantèlement de la VCIA", "Sunset": "Coucher de soleil", "Starting From Zero": "Repartir de zéro", "Bird in the Hand": "Un tiens vaut mieux que deux tu l'auras", "Taking Liberties": "Prendre des libertés", "Doggie Bag": "Les restes", "Operation Savage Glory": "Opération Gloire sauvage", "Protective Custody": "Sous protection", "The End of the Road": "Le bout de la route", "Get Shirley's Rum": "Rapporter le rhum de Shirley", "Steal the Scooter": "Voler le scooter", "Meditate with Lucia": "Méditer avec Lucia", "Ring the Bell!": "Sonne la cloche !", "Pick Up Groceries": "Faire les courses", "Buy Flowers": "Acheter des fleurs", "Buy Lucia a Necklace": "Offrir un collier à Lucia", "Get The Chop": "Récupérer The Chop", "Get Lucia's Clothes": "Récupérer les vêtements de Lucia", "Find the Lost Drugs": "Retrouver la drogue perdue", "Pick Up a Gun": "Récupérer une arme", "Hit Avery Pawn": "Braquer Avery Pawn", "Hit Kingpin Bowling": "Braquer le Kingpin Bowling", "Missing Person": "Personne disparue", "Get Your Wheels": "Trouver des roues", "Pick Up Shayna": "Aller chercher Shayna", "Bad Driver!": "Mauvais conducteur !", "This is a Free Call From...": "Appel gratuit de la part de…", "Attend Eddie Acosta's Party": "Aller à la fête d'Eddie Acosta", "That's Where the Money Is": "C'est là qu'est l'argent", "Search for the Skunk Ape": "À la recherche du Skunk Ape", "Search for Tree Effigies": "Chercher les effigies dans les arbres", "Help Kirk Find Mr. Mangrove": "Aider Kirk à trouver M. Mangrove", "Treasure dives": "Plongées au trésor", "Catch a Bigger Fish": "Attraper un plus gros poisson", "Check Out McKittrick Farm": "Visiter la ferme McKittrick", "Collect Chemicals for Kyle": "Récupérer des produits chimiques pour Kyle", "Buddy?": "Buddy ?", "Twist Wrist, Smash, Grab": "Gaz, casse, butin", "Mall Rats": "Rats de centre commercial", "The Impaler": "L'Empaleur", "Hometown Heroes": "Héros du coin", "Veteran Hunted": "Vétéran traqué", "Bret's Hunting Decks": "Les cartes de chasse de Bret", "Steal Vehicles for Moses": "Voler des véhicules pour Moses", "Join a Street Race": "Participer à une course de rue", "Bumper to Bumper": "Pare-chocs contre pare-chocs", "Race Against Yago": "Course contre Yago", "Brother to Brother": "De frère à frère", "Climbing the Cellerichain": "Gravir la Cellerichain", "Pay the Cellerica Fee": "Payer la cotisation Cellerica", "Peach!": "Pêche !", "Read the Label": "Lire l'étiquette", "Puff Puff Pass": "Tire et fais tourner", "Yasmani's Jewelry Jobs": "Bijouteries pour Yasmani", "Yasmani's ATM Jobs": "Distributeurs pour Yasmani", "Yasmani's Payday Loans Jobs": "Prêts sur salaire pour Yasmani", "Tail the Security Van": "Filer le fourgon blindé", "Randy's Wish List": "La liste de Randy", "Take Out Kitty Litter": "Sortir la litière", "Spin On This": "Fais tourner ça", "The Last Mile: Passing the Torch": "Le dernier kilomètre : passage de témoin", "The Last Mile: Backseat Pilot": "Le dernier kilomètre : pilote en place arrière", "Pete's Deliveries": "Les livraisons de Pete"};
const T=n=>FR[n]||n;
const PNR={'Tourist Trap':0,'Checking Out':1,'The Cartel Heist':2,'Sunset':3};
const STORY=[];CH.forEach((c,ci)=>c.m.forEach(n=>STORY.push({id:'s'+STORY.length,n,ci})));
const START=CH.map((c,i)=>CH.slice(0,i).reduce((s,x)=>s+x.m.length,0));
const O=(ch,n,miss,note)=>({ch,n,miss:!!miss,note:note||''});
const OPT=[
O(0,'Get Shirley\'s Rum',1,'Une course de rhum pour la voisine Shirley, qui mène à environ 2 400 $ cachés derrière Three Sheets Liquor.'),O(0,'Steal the Scooter',1,'Autre service pour Shirley.'),O(0,'Meditate with Lucia',1),O(0,'Ring the Bell!',1),
O(0,'Pick Up Groceries'),O(0,'Buy Flowers'),O(0,'Buy Lucia a Necklace'),O(0,'Get The Chop'),O(0,'Get Lucia\'s Clothes'),O(0,'Find the Lost Drugs'),
O(1,'Pick Up a Gun'),O(1,'Hit Avery Pawn'),O(1,'Hit Kingpin Bowling'),O(1,'Missing Person',0,'Trois touristes ont disparu à Port Gellhorn : retrouvez leurs corps. Deux fins possibles avec Alvan West.'),
O(2,'Get Your Wheels'),O(2,'Pick Up Shayna',1),
O(3,'Bad Driver!'),O(3,'This is a Free Call From...'),O(3,'Attend Eddie Acosta\'s Party'),O(3,'That\'s Where the Money Is')
].map((o,i)=>({id:'o'+i,...o}));
const SF=[
{who:'Kirk',ch:0,note:'Un chasseur de Skunk Ape : trouvez Bigfoot au fil de trois missions, avec un choix final, tirer ou épargner.',m:['Search for the Skunk Ape','Search for Tree Effigies','Help Kirk Find Mr. Mangrove']},
{who:'Kenton',ch:0,note:'Plongées au trésor dans les Keys, ouvertes après « Rêves d\'îles ».',m:['Treasure dives']},
{who:'Cal',ch:0,note:'Un défi de pêche avec Cal.',m:['Catch a Bigger Fish']},
{who:'Kyle',ch:1,note:'',m:['Check Out McKittrick Farm','Collect Chemicals for Kyle','Buddy?']},
{who:'Billy',ch:1,note:'« Thrillbillies » vous emmène au Thrillbilly Mud Club.',m:['Thrillbillies','Twist Wrist, Smash, Grab','Mall Rats','The Impaler','Hometown Heroes']},
{who:'Bret Vogel',ch:1,only:'Jason uniquement',note:'',m:['Veteran Hunted','Bret\'s Hunting Decks']},
{who:'Moses',ch:1,note:'Volez des voitures sur commande pour Moses.',m:['Steal Vehicles for Moses']},
{who:'Yago',ch:2,note:'Yago vous fait entrer dans le milieu des courses de rue. « Course contre Yago » est manquable.',m:['Join a Street Race','Bumper to Bumper','Race Against Yago','Brother to Brother']},
{who:'Andy',ch:2,only:'Lucia uniquement',note:'',m:['Climbing the Cellerichain','Pay the Cellerica Fee','Peach!','Read the Label','Puff Puff Pass']},
{who:'Yasmani',ch:2,note:'Braquages de bijouteries, de distributeurs et d\'officines de prêts.',m:['Yasmani\'s Jewelry Jobs','Yasmani\'s ATM Jobs','Yasmani\'s Payday Loans Jobs','Tail the Security Van']},
{who:'Randy',ch:2,note:'Des voitures haut de gamme à livrer intactes, 30 000 à 35 000 $ chacune.',m:['Randy\'s Wish List']},
{who:'Tyrone',ch:2,note:'',m:['Take Out Kitty Litter','Spin On This']},
{who:'Pilot Pete',ch:3,note:'Livraisons en avion depuis les aérodromes de Leonida.',m:['The Last Mile: Passing the Torch','The Last Mile: Backseat Pilot','Pete\'s Deliveries']}
].map((s,i)=>({id:'f'+i,...s}));
const A=(n,w,note)=>({n,w,note});
const ACT=[
A('Pêche','Sports','Ouverte dès le chapitre 1.'),A('Chasse','Sports','Au parc national du mont Kalaga : cerfs, alligators, sangliers, oiseaux.'),A('Musculation','Sports','Les salles publiques demandent un abonnement. S\'entraîner ensemble rapproche Jason et Lucia.'),A('Basket','Sports','Sur les terrains de rue.'),A('Mini-golf','Sports','Le seul golf du jeu.'),A('Tennis','Sports','Terrains à Vice City.'),
A('Kayak','Plein air','Canaux, Keys et côte.'),A('Plongée','Plein air','Récifs, épaves et grottes, avec jauge d\'oxygène.'),A('Jet-ski','Plein air','À deux sur les baies et canaux.'),A('Hydroglisseur','Plein air','Dans les marais de Grassrivers.'),A('Parachute et saut BASE','Plein air','Depuis les tours de Downtown.'),A('Journée à la plage','Plein air','Rapproche Jason et Lucia.'),
A('Courses de rue','Courses','Courses de nuit d\'un point à un autre.'),A('Courses sur circuit','Courses','Deux tours sur un circuit urbain.'),A('Moto-cross et quad','Courses','Sur les pistes du mont Kalaga.'),A('Mud bogging','Courses','À Ambrosia et dans la campagne.'),A('Rassemblements auto','Courses','Sur les parkings du front de mer.'),
A('Combats en cage','Combats','Combats clandestins dans des entrepôts.'),A('Combats de rue','Combats','À mains nues devant la foule.'),A('Catch dans le jardin','Combats','Sur un ring de fortune.'),A('Stand de tir','Combats','Parcours chronométré avec cibles.'),
A('Braquages de magasins','Crime','Les caissiers peuvent riposter.'),A('Braquages de bijouteries','Crime','Choisissez un masque avant.'),A('Vol de voitures','Crime','Crochetage ou vitre cassée, revente aux receleurs.'),
A('Livraisons aériennes','Exploration','Avec Pilot Pete, au chapitre 4.'),A('Jeux vidéo et bornes d\'arcade','Sorties','Console à la maison, bornes en ville.'),A('Billard','Sorties','Dans les bars de Leonida.'),A('Boîtes de nuit','Sorties','Clubs huppés de Vice City.'),A('Clubs de strip-tease','Sorties','Jack of Hearts, Delights Cabaret.'),A('Réseaux sociaux et lives','Sorties','Sur votre téléphone : regarder et suivre, sans publier.')
].map((a,i)=>({id:'a'+i,...a}));
const CNT=[
{id:'c0',n:'Véhicules scannés',max:200,of:277,note:'200 sur 277 suffisent pour le 100 %. Le trophée Whip It Good tombe à 100.'},
{id:'c2',n:'Animaux étudiés',max:100,of:255,note:'100 sur 255 suffisent pour le 100 %.'},
{id:'c4',n:'Méditations',max:15,of:18,note:'15 sur 18 pour le 100 %, toutes pour le trophée. 8 spots comptent pour Jason et pour Lucia.'},
{id:'c6',n:'Défis',max:70,of:80,note:'70 sur 80 pour le 100 %, 50 pour le trophée One Last Thing.'},
{id:'c7',n:'Cascades',max:300,of:397,note:'300 sur 397 pour le 100 %, 250 pour Cunning Stunts.'},
{id:'c8',n:'Braquages de commerces',max:50,of:91,note:'50 sur 91 pour le 100 %.'},
{id:'c3',n:'Opérations illégales des gangs',max:39,note:'Toutes requises. Une par gang (9) pour Pest Control.'},
{id:'c9',n:'Chambres fortes de banque',max:8,note:'Toutes requises. 5 pour Maximum Withdrawal.'},
{id:'c10',n:'Braquages de banque',max:22,note:'Tous requis.'},
{id:'c11',n:'Officines de prêts sur salaire',max:7,note:'Toutes requises.'},
{id:'c12',n:'Découvertes sous-marines',max:33,note:'Toutes requises.'},
{id:'c13',n:'Médailles d\'or au stand de tir',max:42,note:'Toutes requises, et pour The Shootist.'},
{id:'c14',n:'Contre-la-montre de drones',max:42,note:'Tous requis.'},
{id:'c15',n:'Cibles de chasse de Bret',max:15,note:'Toutes requises.'},
{id:'c5',n:'Voitures de la liste de Randy',max:22,note:'Liste ouverte au chapitre 3.'}];
/* g : p platine, o or, a argent, b bronze. x : points Xbox. h : caché. m : mission liée, f : personnage lié. */
const TR=[
{n:'Vice Got a Price!',g:'p',x:0,d:'Débloquer tous les autres trophées ou succès.',tip:'Description du jeu : « Félicitations ! Vous êtes une légende de Leonida. » Sur Xbox, succès mythique à 0 G.'},
{n:'A Long Road',g:'o',x:100,d:'Atteindre 100 % de complétion.',tip:'La liste s\'affiche après l\'histoire, dans Progression > Statistiques > 100 %. Tout ce que vous avez fait avant compte déjà. Suivez-la dans l\'onglet Compteurs.'},
{n:'Cunning Stunts',g:'a',x:40,d:'Réaliser 250 cascades.',tip:'Sauts, passages sous les ponts, vols en lame de couteau, sauts BASE. Passer sous les ponts en avion va le plus vite.'},
{n:'The Shootist',g:'a',x:40,d:'Médaille d\'or à tous les défis du stand de tir.',tip:'42 médailles d\'or. Le stand augmente aussi votre Focus, utile pour Gunslinger.'},
{n:'Maximum Withdrawal',g:'a',x:40,d:'Braquer 5 chambres fortes de banque et s\'échapper.',tip:'Les chambres fortes s\'ouvrent avec la mission optionnelle « C\'est là qu\'est l\'argent » (chapitre 4). Suivez un fourgon jusqu\'à sa banque. Venez avec votre partenaire : le butin est trop lourd pour une personne.'},
{n:'Strangers & Freaks',g:'a',x:30,d:'Terminer 8 séries de missions d\'inconnus à travers Leonida.',tip:'Les séries d\'Andy, Billy et Tyrone ont leur propre trophée et ne comptent pas dans les 8.'},
{n:'Don\'t Touch My Deck',g:'a',x:30,d:'Compléter 3 séries de cartes à collectionner.'},
{n:'You WAiNKer!',g:'a',x:30,d:'Utiliser WAiNK à 100 endroits.'},
{n:'Master of None',g:'b',x:20,d:'Essayer chaque type d\'activité une fois.',tip:'Cochez-les au fur et à mesure dans l\'onglet Activités.'},
{n:'Earn Cash, Not Kudos',g:'b',x:20,d:'Gagner 20 courses différentes.'},
{n:'Hot Together',g:'b',x:20,d:'Semer un avis de recherche 4 étoiles avec votre partenaire.',tip:'Il faut sortir de la zone rouge, pas seulement de la zone de recherche. Les chambres fortes donnent toujours 4 étoiles.'},
{n:'Retail Therapy',g:'b',x:20,d:'Braquer 3 magasins d\'affilée avec votre partenaire sans perdre votre avis de recherche.',tip:'Si les étoiles disparaissent, la série est cassée. Le trophée peut mettre 30 secondes à tomber.'},
{n:'Whip It Good',g:'b',x:20,d:'Découvrir 100 véhicules.'},
{n:'The Goodtime State',g:'b',x:20,d:'Explorer tout Leonida.'},
{n:'Pest Control',g:'b',x:20,d:'Braquer une opération illégale de chaque gang.',tip:'9 gangs. Le 100 % demande les 39 opérations.'},
{n:'Dime on the Dollar',g:'b',x:20,d:'Gagner 250 000 $ en blanchissant des billets marqués auprès de vos contacts.',tip:'Total cumulé des braquages de banques et d\'officines de prêts, blanchi chez les receleurs.'},
{n:'Top Fun',g:'b',x:15,d:'Gagner une course de drones Top Fun sur chaque site.'},
{n:'Treat Yo Self',g:'b',x:15,d:'Dépenser 100 000 $ dans les magasins.'},
{n:'Little Boxes',g:'b',x:15,d:'Acheter tous les garages.'},
{n:'On the Spot',g:'b',x:15,d:'Enregistrer 10 véhicules sur l\'appli Scooter Bros.'},
{n:'Baited My Tackle',g:'b',x:10,d:'Battre Cal à un défi de pêche.'},
{n:'Stick Fiddler',g:'b',x:10,d:'Finir un jeu d\'arcade.'},
{n:'Positive Mental Attitude',g:'b',x:10,d:'Méditer à chaque spot de Leonida.',miss:1,tip:'Le seul piège possible : au chapitre 1, un matin après « Retour sur terre », suivez Lucia sur le balcon et acceptez de méditer. Cette méditation disparaît à la fin du chapitre.'},
{n:'Gunslinger',g:'b',x:10,d:'Abattre 5 ennemis en une seule utilisation du Combat Focus.',tip:'Cliquez les deux sticks en visant. Remplissez votre Focus avant et prenez un fusil d\'assaut.'},
{n:'Sneakthief',g:'b',x:10,d:'Braquer une bijouterie sans être repéré.',tip:'Les missions de Yasmani (chapitre 3) donnent le Snap Gun : utilisez-le sur la porte arrière. Le code du coffre est sur une note dans l\'arrière-boutique.'},
{n:'A Classic Blitz Play',g:'b',x:10,d:'Braquer un fourgon blindé et s\'échapper.'},
{n:'One Last Thing',g:'b',x:5,d:'Réussir 50 défis.'},
{n:'Just Like Paradise',g:'b',x:5,h:1,cat:'Histoire',d:'Terminer « Partie de pêche ».',m:'Gone Fishing'},
{n:'Paradise Lost',g:'b',x:20,h:1,cat:'Histoire',d:'Terminer le chapitre 1.',m:'Discharge Time'},
{n:'T**s Ass Drug Money',g:'b',x:20,h:1,cat:'Histoire',d:'Terminer le chapitre 2.',m:'Checking Out'},
{n:'Vice City, Baby!',g:'b',x:20,h:1,cat:'Histoire',d:'Terminer le chapitre 3.',m:'The Cartel Heist'},
{n:'Top Of The World, Ma',g:'b',x:20,h:1,cat:'Histoire',d:'Terminer le chapitre 4.',m:'Starting From Zero'},
{n:'You Gotta Know When to Get Off',g:'o',x:50,h:1,cat:'Histoire',d:'Terminer la mission finale.',m:'The End of the Road'},
{n:'Trust',g:'b',x:10,h:1,cat:'Histoire',d:'Terminer « Course du petit-déj ».',m:'Breakfast Run'},
{n:'Break the Bank',g:'b',x:25,h:1,cat:'Histoire',d:'Terminer « Le braquage du cartel ».',m:'The Cartel Heist'},
{n:'Family Matters',g:'b',x:15,h:1,cat:'Histoire',d:'Terminer « Jeu d\'enfant ».',m:'Child\'s Play'},
{n:'DWNFALL',g:'b',x:15,h:1,cat:'Histoire',d:'Terminer « Têtes d\'affiche ».',m:'Headliners'},
{n:'Hi-Jacked',g:'b',x:25,h:1,cat:'Histoire',d:'Terminer « Démantèlement de la VCIA ».',m:'VCIA Takedown'},
{n:'Snow Storm',g:'b',x:25,h:1,cat:'Histoire',d:'Terminer « Opération Gloire sauvage ».',m:'Operation Savage Glory'},
{n:'Road to Rehabilitation',g:'b',x:15,h:1,cat:'Personnages',d:'Terminer la dernière mission d\'Andy (Lucia uniquement).',f:'Andy'},
{n:'This Was No Boat Accident',g:'b',x:15,h:1,cat:'Personnages',d:'Terminer la dernière mission de Kenton.',f:'Kenton'},
{n:'The Lone Rider',g:'b',x:15,h:1,cat:'Personnages',d:'Terminer la dernière mission de Billy.',f:'Billy'},
{n:'Supply & Demand',g:'b',x:20,h:1,cat:'Personnages',d:'Terminer la dernière mission de Randy.',f:'Randy'},
{n:'Spin On This!',g:'b',x:15,h:1,cat:'Personnages',d:'Terminer la dernière mission de Tyrone (Jason uniquement).',f:'Tyrone'},
{n:'Fair Game',g:'b',x:15,h:1,cat:'Personnages',d:'Chasser un animal unique pour Bret (Jason uniquement).'},
{n:'Catch Me If You Can',g:'b',x:10,h:1,cat:'Secrets',d:'Faire un départ imprévu à l\'aéroport de Vice City.',tip:'Volez un avion de ligne amarré à une passerelle (portes E3 et E4) et volez environ 1 km. Les avions garés sur le tarmac ne comptent pas.'},
{n:'Challenging Tank',g:'b',x:10,h:1,cat:'Secrets',d:'« Il fait un peu chaud dans ces Rhinos. »',tip:'Prenez un char à la base aérienne de Mile Zero.'},
{n:'Let\'s Go Bowling',g:'b',x:5,h:1,cat:'Secrets',d:'« Aller jusqu\'au bout au bowling de Kolt & Associates. »',tip:'Volez les trois objets de valeur au Kingpin Bowling de Port Gellhorn, puis semez la police.'},
{n:'Personal Best',g:'b',x:5,h:1,cat:'Secrets',d:'« Un partenariat qui en impose. »',tip:'Montez la Force au maximum pour Jason et Lucia. Allez à la salle avec votre partenaire : il s\'entraîne avec vous.'},
{n:'Actions Speak Louder',g:'b',x:5,h:1,cat:'Secrets',d:'« Des choix faits, pour le meilleur ou pour le pire. »',tip:'Tombe après 500 actions qui modifient votre profil criminel.'},
{n:'In The Beginning…',g:'b',x:5,h:1,cat:'Secrets',d:'« Savourer un cocktail avec vue sur Ocean Beach. »',tip:'Déclencheur pas encore confirmé par les guides.'},
{n:'Capital Offense',g:'b',x:5,h:1,cat:'Secrets',d:'« Sortir d\'un showroom automobile en cassant tout, à l\'ancienne. »',tip:'Déclencheur pas encore confirmé par les guides.'},
{n:'Bad Luck, I Guess',g:'b',x:5,h:1,cat:'Secrets',d:'« La deuxième fois sera la bonne. »',tip:'Déclencheur pas encore confirmé par les guides.'},
{n:'The Truth Is Out There',g:'b',x:5,h:1,cat:'Secrets',d:'« Mais qu\'est-ce qui vient de se passer ? »',tip:'Déclencheur pas encore confirmé par les guides.'},
{n:'Ten Pin',g:'b',x:5,h:1,cat:'Secrets',d:'« Faire un strike avec une attaque au corps à corps en roulant. »',tip:'Déclencheur pas encore confirmé par les guides.'}
].map((t,i)=>({id:'t'+i,cat:'Jeu',...t}));
/* Carte : plan schématique de Leonida (dessin original, pas la carte du jeu). Les objets sont rangés par zone, pas par coordonnées. */
const REG=[
{id:'lummox',n:'Comté de Lummox',s:'Mont Kalaga, Moreau, Tallaloko',p:'60,110 940,90 930,300 650,300 330,280 60,250',c:[500,190]},
{id:'kelly',n:'Comté de Kelly',s:'Port Gellhorn, Buckskin Swamp',p:'60,250 330,280 330,560 220,560 120,470 60,360',c:[195,400]},
{id:'ambrosia',n:'Ambrosia',s:'Campagne et bikers',p:'330,280 650,300 650,560 330,560',c:[490,425]},
{id:'leonard',n:'Comté de Leonard',s:'Waning Sands, Belville',p:'650,300 930,300 900,620 650,620 650,560',c:[785,455]},
{id:'watson',n:'Watson Bay',s:'Côte du golfe',p:'220,560 420,560 420,760 300,740 250,650',c:[330,650]},
{id:'grass',n:'Grassrivers',s:'Marais, Wetman Bay',p:'420,560 650,560 650,620 690,640 680,880 480,890 420,760',c:[550,725]},
{id:'vice',n:'Vice City',s:'Ocean Beach, Downtown, Capri…',p:'650,620 900,620 890,860 820,900 680,880 690,640',c:[790,750]},
{id:'keys',n:'Leonida Keys',s:'Key Lento',p:'',c:[470,955]}];
const ML={med:{n:'Méditations',c:'#b98cff',cnt:'c4'},gang:{n:'Opérations des gangs',c:'#ff3ea5',cnt:'c3'},vault:{n:'Chambres fortes',c:'#ffc53d',cnt:'c9'},randy:{n:'Liste de Randy',c:'#29e0ff',cnt:'c5'}};
const MI=[];
const mi=(l,r,n,p,o)=>MI.push(Object.assign({id:l[0]+MI.filter(x=>x.l===l).length,l,r,n,p},o||{}));
/* Méditations : 10 lieux, 18 méditations (8 lieux comptent pour Jason et pour Lucia) */
mi('med','keys','Maison de Jason','Balcon de la maison de Jason à Key Lento. Chapitre 1 uniquement : un matin après « Retour sur terre », suivez Lucia sur le balcon.',{tag:'Manquable, pas requise pour le 100 %'});
mi('med','vice','Smooth Sand','Petit banc de sable au large de la côte ouest de Capri (comté de Mariana). Venez en bateau.',{k:2});
mi('med','kelly','Swamp','Ponton en bois près d\'une tour d\'observation, au milieu de Buckskin Swamp.',{k:2});
mi('med','kelly','Worn Stone','Berge de l\'Emerald River, au Camp Moonflower.',{k:2});
mi('med','kelly','Red Rocks','Manifest Canyon, là où la voie ferrée croise l\'autoroute.',{k:2});
mi('med','lummox','Water Wheel','Vieille roue à aubes des ruines de la papeterie Lawton Co., au sud de Moreau.',{k:2});
mi('med','lummox','Jutting Cliff','Falaise près de la tour qui domine la mine, parc national du mont Kalaga.',{k:2});
mi('med','lummox','Waterfall','Au nord-ouest de Tallaloko, au-dessus d\'une cascade, sur une rivière qui coule vers l\'est.',{k:2});
mi('med','leonard','Seaside','Rocher sur la plage, à l\'est de Waning Sands.',{k:2});
mi('med','lummox','Ascent','Cercle de pierres au sommet du mont Kalaga. N\'apparaît qu\'une fois toutes les autres méditations faites.',{tag:'Apparaît en dernier'});
/* Chambres fortes : 8 grandes banques, fin du chapitre 4 */
[['Fleeca','VCIA (aéroport)','100 000 à 150 000 $'],['Fleeca','Tequesta','65 000 à 110 000 $'],['Lombank','Downtown','135 000 à 205 000 $'],['Fleeca','Downtown','100 000 à 150 000 $'],['Lombank','Ocean Beach','135 000 à 205 000 $'],['Fleeca','Ocean Beach','75 000 à 135 000 $'],['Lombank','Ocean Beach (seconde agence)','75 000 à 135 000 $'],['ShoreFront','Ocean Beach','95 000 à 140 000 $']]
 .forEach(([b,a,v])=>mi('vault','vice',b+' '+a.replace(' (aéroport)','').replace(' (seconde agence)',' 2'),a+'. Butin : '+v+'. Coffre, tiroir-caisse et coffre-fort comptent tous les trois.'));
/* Opérations illégales : 39 (26 gangs + 13 « autres criminels ») */
const G=(g,r,list)=>list.forEach(x=>{const [n,p]=Array.isArray(x)?x:[x,''];mi('gang',r,n,(p?p+' ':'')+'Gang : '+g+'.',{g})});
G('Kingfishers','grass',[['Fishing Shacks','Cabanes de pêche de Wetman Bay. Le braquage le plus facile pour débuter.'],'Sunrise RV Park','Manatee Motel']);
G('Kolt & Associates','kelly',[['Kingpin Bowling','Port Gellhorn. Volez les trois objets de valeur puis semez la police : trophée Let\'s Go Bowling.'],'June Warehouse',['La Cascara Motel','Motel abandonné, trafic de pilules et culture de cannabis.'],'Brooks Boatworks','Stash House']);
G('M7','vice',[['M7 Compound','Hamlet.']]);
G('M7','lummox',[['Weed Grow','Tout au nord, près de la montagne.']]);
G('La Polilla Negra','watson',['Palmer Fishing Warehouse','Watson Bay Safehouse']);
G('Final Chapter MC','ambrosia',[['Farm Fix Meth Lab','Labo de méthamphétamine dans une exploitation agricole. Sécurité élevée.'],'Biker Hideout','Hog Stars Garage','Irons Building Supply']);
G('San4San','vice',[['Sound4Sound Studio','La Perle. Studio d\'enregistrement qui sert aussi au trafic.'],['La Perle Trap House','La Perle.'],'Illegal Sneaker Trade','JanJak\'s Garage','Parlor Apartments']);
G('PTT Youngin$','vice',[['Southside Trap House','Southside.'],['Kamar Devon Community Center','Southside.']]);
G('Guardia Brothers','vice',[['Saber Shipping Yard','Little Cuba.'],['Casa Guardia','Little Cuba. Vieux bâtiment emblématique du quartier.'],['Saber Shipping Facility','Little Cuba.']]);
G('Autres criminels','keys',[['Exotic Animals Front','Derrière un magasin d\'alcool de Key Lento : un perroquet crie à travers le mur.']]);
G('Autres criminels','vice',[['Ocean Beach Lab','Ocean Beach.']]);
G('Autres criminels','?',['Mill Station Radar Base','Industrial Weed Grow','Slator Towing Inc','Leonida Carrier Warehouse','Cigar Import Front','Chatfield Storage & Logistics','Vespucci Mansion','Gas Station Meth Front','Walker Farm','Backroom Weed Front','Carter Mining Boathouse']);
/* Liste de Randy : 22 voitures (9 repérées, 2 tardives, 11 sans emplacement fixe) */
const RY=(r,n,p,o)=>mi('randy',r,n,p,o);
RY('vice','Granforma Zorrusso','Parking des Hathaway Apartments, Ocean Beach. Voiture de l\'histoire : passez le portail rouge.');
RY('vice','Invetero Coquette D10','Quais à accès restreint de Waxman Island, voiture jaune près d\'un conteneur rouge. Équipe armée : grimpez sur un conteneur au nord-est.');
RY('leonard','Pegassi Vitello','Garage d\'une villa sur Flamingo Pkwy, Waning Sands, à l\'est de Belville. Le garage le plus proche de la maison, à droite.');
RY('vice','Bravado Banshee','Dans Sunrise Premium Autos, Southside (bleue, bande blanche). Sortez par la vitrine : trophée Capital Offense.');
RY('leonard','Ascot Paragon','Garage du domaine Chateau Cellerica, au nord de Belville, à côté d\'un avion. Assommez le jardinier ; forcer la porte déclenche une alarme.');
RY('vice','Piccia Furia','Garage d\'une villa sur Palladia Ln, Peacock Estates. Gardes armés : passez par la haie à gauche.');
RY('vice','Bravado Gauntlet Hellfire','Au fond de la casse M7 Nova Auto Junkyard, Hamlet, à l\'est de Boone Speedway. Le gang M7 attaque à vue : entrez par le nord.');
RY('vice','Pegassi Infernus','7e étage du parking du commissariat de Crosstown, NW 9th St. Prenez l\'ascenseur jaune au sud-ouest.');
RY('lummox','Pegassi Tempesta','Deuxième chalet après les courts de tennis, villa de Tallaloko (est du comté de Lummox). Entrez par le trou du ruisseau dans le mur. Plus simple : événement dépanneuse sur NE 3rd St vers 13 h.');
RY('vice','Declasse \'64 Mamba GT','Villa très gardée à Leaf Links, sur appel de Randy en fin de liste. Le cloneur de clés ne marche pas : Snap Gun sur les portes, clé dans un bol derrière le canapé.',{tag:'Voiture tardive'});
RY('vice','Truffade Thrax','Parking du Dalton Island Club (ferry depuis Waxman Island), gardé. Dernière voiture de Randy : vous ne la gardez pas.',{tag:'Voiture tardive'});
[['Pegassi Toros','Pegassi Residences à Tequesta Retreat en soirée ; parking à étages d\'Ocean Beach ; maisons de Starfish Island ; Paradise Wines, nord du comté de Kelly.'],
 ['Buckingham Windsor Drop','Au fond du showroom Status Auto Imports (le plus fiable) ; devant le Y Hotel ; maisons du nord de Capri ; collines de Tallaloko.'],
 ['Grotti Itali RSX','Maisons des Rialto Islands ; Status Auto Imports ; rassemblement auto de Vice Dock (rare).'],
 ['Ubermacht Cypher','Pas de lieu fiable publié pour l\'instant.'],
 ['Pfister Growler','Marlin Motors, nord de Southside ; allées du nord de Capri ; parking à étages d\'Ocean Beach.'],
 ['Grotti Carbonizzare','Ruelle sous les Aurum Condominiums, Tequesta ; Status Auto Imports ; parking du Capri Country Club.'],
 ['Gallivanter Baller ST-D','Pas de lieu fiable publié pour l\'instant.'],
 ['Ocelot Jugular','Rassemblement auto du parking de la tribune, sud de Gloriana Key ; parking de Forbes Marine, Waning Sands.'],
 ['Benefactor Dubsta','Devant le N1N Club, Downtown ; N-X 94 Vice Car Repair près de l\'aéroport ; maisons de Rialto et Starfish.'],
 ['Pfister Neon','Villa au bord du lac au nord de Belville ; Peacock Estates ; grandes maisons de Capri.'],
 ['Buckingham Jubilee','Belles allées de Belville ; Rialto Islands ; Starfish Island ; Status Auto Imports.']]
 .forEach(([n,p])=>RY('vice',n,'Sans emplacement fixe. À vérifier : '+p+' Astuce : jusqu\'à 10 voitures de la liste stationnent à l\'Ocean View Poolside Bar d\'Ocean Beach ; scannez avec WAiNK pour savoir si Randy la veut.',{tag:'Sans emplacement fixe'}));
/* Noms français des lieux de la carte (le nom du jeu reste affiché en petit) */
const FRM={'Smooth Sand':'Sable lisse','Swamp':'Marais','Worn Stone':'Pierre usée','Red Rocks':'Roches rouges','Water Wheel':'Roue à aubes','Jutting Cliff':'Falaise en saillie','Waterfall':'Cascade','Seaside':'Bord de mer','Ascent':'Ascension',
'Fishing Shacks':'Cabanes de pêche','Sunrise RV Park':'Camping Sunrise','June Warehouse':'Entrepôt June','La Cascara Motel':'Motel La Cascara','Brooks Boatworks':'Chantier naval Brooks','Stash House':'Planque','M7 Compound':'Repaire M7','Weed Grow':'Culture de cannabis','Palmer Fishing Warehouse':'Entrepôt de pêche Palmer','Watson Bay Safehouse':'Planque de Watson Bay','Farm Fix Meth Lab':'Labo de méth Farm Fix','Biker Hideout':'Repaire des bikers','Hog Stars Garage':'Garage Hog Stars','Irons Building Supply':'Matériaux Irons','Sound4Sound Studio':'Studio Sound4Sound','La Perle Trap House':'Planque de La Perle','Illegal Sneaker Trade':'Trafic de baskets','JanJak\'s Garage':'Garage JanJak','Parlor Apartments':'Appartements Parlor','Southside Trap House':'Planque de Southside','Kamar Devon Community Center':'Centre social Kamar Devon','Saber Shipping Yard':'Chantier Saber Shipping','Saber Shipping Facility':'Dépôt Saber Shipping','Exotic Animals Front':'Trafic d\'animaux exotiques','Ocean Beach Lab':'Labo d\'Ocean Beach','Mill Station Radar Base':'Base radar de Mill Station','Industrial Weed Grow':'Culture industrielle de cannabis','Slator Towing Inc':'Dépannage Slator','Leonida Carrier Warehouse':'Entrepôt Leonida Carrier','Cigar Import Front':'Faux importateur de cigares','Chatfield Storage & Logistics':'Entrepôts Chatfield','Vespucci Mansion':'Villa Vespucci','Gas Station Meth Front':'Labo de méth de la station-service','Walker Farm':'Ferme Walker','Backroom Weed Front':'Arrière-boutique à cannabis','Carter Mining Boathouse':'Hangar à bateaux Carter Mining'};
/* Collections sans positions publiées librement : compteurs + où chercher */
CNT.push(
{id:'c16',n:'Sauts de cascade',max:130,note:'130 sauts. Ils comptent dans les 300 cascades du 100 %.'},
{id:'c17',n:'Passages sous les ponts',max:202,note:'202 passages, plus de la moitié des cascades : ce sont eux qui décident si vous atteignez 300.'},
{id:'c18',n:'Vols en lame de couteau',max:40,note:'40 vols : passer entre deux bâtiments avec l\'avion sur la tranche.'},
{id:'c19',n:'Sauts BASE',max:25,note:'25 sauts depuis les tours et les hauteurs.'},
{id:'c20',n:'Météorites',max:78,note:'Total non confirmé : les guides annoncent de 78 à 308 fragments. Corrigez l\'objectif si besoin.'},
{id:'c21',n:'Séries de cartes à collectionner',max:3,note:'3 séries complètes pour le trophée Don\'t Touch My Deck.'},
{id:'c22',n:'Lieux scannés avec WAiNK',max:100,note:'100 lieux pour le trophée You WAiNKer!'},
{id:'c23',n:'Paniers de basket',max:100,note:'Liste du 100 %.'},
{id:'c24',n:'Courses de rue',max:40,note:'Liste du 100 %. 20 victoires différentes pour Earn Cash, Not Kudos.'},
{id:'c25',n:'Défis de course',max:13,note:'Au Thrillbilly Mud Club, au Gellhorn International Raceway et au Boone Speedway.'},
{id:'c26',n:'Adversaires au billard',max:7,note:'Liste du 100 %.'},
{id:'c27',n:'Parcours de mini-golf',max:3,note:'Liste du 100 %.'},
{id:'c28',n:'Jeux vidéo',max:4,note:'Liste du 100 %. Finir un jeu d\'arcade : trophée Stick Fiddler.'});
CNT.find(c=>c.id==='c7').sum=['c16','c17','c18','c19'];
const COL=[
{id:'meteor',n:'Météorites',c:'#7dffb0',cnt:['c20'],hint:'Elles brillent la nuit : cherchez après le coucher du soleil. Beaucoup sont sous l\'eau (la grotte de Selkie Hole en cache 5, il faut l\'équipement de plongée) ou sous des ponts. Elles se revendent chez les prêteurs sur gages. Les guides ne sont pas d\'accord sur le fait qu\'elles comptent pour le 100 %.',links:[['Carte des météorites (tracker.gg)','https://tracker.gg/gta6/map/meteorites'],['Guide Duuro','https://duuro.net/blog/gta-6-meteorite-locations']]},
{id:'stunt',n:'Cascades',c:'#ff9b3d',cnt:['c16','c17','c18','c19'],hint:'397 cascades en tout : 130 sauts, 202 passages sous les ponts, 40 vols en lame de couteau et 25 sauts BASE. Il en faut 300 pour le 100 % et 250 pour Cunning Stunts. Passer sous les ponts en avion fait monter le total le plus vite.'},
{id:'cards',n:'Cartes à collectionner',c:'#ff6b6b',cnt:['c21'],hint:'Il faut compléter 3 séries pour le trophée Don\'t Touch My Deck. Le nombre de cartes par série n\'est pas encore confirmé par les guides que nous suivons.'},
{id:'wainK',n:'Scans WAiNK',c:'#9ad0ff',cnt:['c22','c0','c2'],hint:'Lieux, véhicules et animaux se scannent avec l\'appli WAiNK. Les véhicules et animaux n\'ont pas d\'emplacement fixe ; les animaux sauvages sont surtout au mont Kalaga et dans les Grassrivers.'},
{id:'under',n:'Découvertes sous-marines',c:'#3dd6c6',cnt:['c12'],hint:'33 découvertes, toutes requises pour le 100 %. Prenez l\'équipement de plongée ; les plongées au trésor de Kenton s\'ouvrent après « Rêves d\'îles ».'},
{id:'sport',n:'Activités du 100 %',c:'#e2b8ff',cnt:['c24','c25','c13','c14','c23','c26','c27','c28','c15'],hint:'Les activités que la liste du 100 % compte : courses, défis de course, stand de tir, drones, basket, billard, mini-golf, jeux vidéo et cibles de chasse de Bret.'}];
