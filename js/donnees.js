'use strict';
// ===================== EMPIRE IMMO : LES DONNÉES =====================
const VERSION = 1, ANNEE = 2027, MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
// ce qui s'achète. p : prix en bon état dans une ville moyenne, l : loyer de tout l'ensemble, n : logements
const TYP = {
  stu: {n: 'Studio', p: 46000, l: 370, k: 1, d: 'Tout est dans la même pièce, y compris toi'},
  app: {n: 'Appartement', p: 112000, l: 690, k: 1, d: 'Un couloir. Un vrai couloir'},
  loc: {n: 'Local commercial', p: 96000, l: 760, k: 1, com: 1, d: 'Un rideau de fer, et une odeur d’ancien pressing'},
  mai: {n: 'Maison', p: 182000, l: 940, k: 1, d: 'Un jardin, un garage, un voisin qui tond le dimanche'},
  pim: {n: 'Petit immeuble', p: 345000, l: 2300, k: 4, d: 'Quatre portes, quatre vies, une seule chaudière'},
  imm: {n: 'Immeuble', p: 760000, l: 4800, k: 8, d: 'Huit boîtes aux lettres, dont une qui ne ferme pas'},
  bel: {n: 'Bel immeuble', p: 2050000, l: 11200, k: 12, d: 'De la pierre, des moulures, un concierge qui sait tout'},
  res: {n: 'Résidence', p: 2400000, l: 13200, k: 12, neuf: 1, d: 'Sortie de terre avec ton nom dessus'},
  tou: {n: 'Tour', p: 10800000, l: 58000, k: 20, neuf: 1, d: 'On la voit de l’autoroute. C’était le but'}
};
const VILL = [
  {k: 'q', n: 'Le quartier', p: 1, r: 1, d: 'Six rues, vingt-quatre adresses, et tout le monde au balcon'},
  {k: 'val', n: 'Valence', p: 1.18, r: 1.12, a: 0, d: 'Le Sud commence ici, c’est écrit sur le panneau'},
  {k: 'gre', n: 'Grenoble', p: 1.5, r: 1.32, a: 14, d: 'Des montagnes au bout de chaque rue'},
  {k: 'lyo', n: 'Lyon', p: 2.7, r: 2.05, a: 30, d: 'On visite à onze dans un couloir'},
  {k: 'mar', n: 'Marseille', p: 1.9, r: 1.75, a: 42, d: 'Vue mer, si on se penche bien'},
  {k: 'par', n: 'Paris', p: 6.2, r: 3.9, a: 62, d: 'Neuf mètres carrés, et une liste d’attente'}
];
const RUES = ['Rue des Lilas', 'Rue du Four', 'Impasse du Chat', 'Rue de la Gare', 'Quai des Tanneurs', 'Avenue du Parc'], RUED = ['Il n’y a plus un seul lilas', 'La boulangerie est au bout, l’odeur est partout', 'Le chat existe. Il a un droit de passage', 'Le train de 5 h 12 réveille tout le monde, sauf ceux qui y sont nés', 'La rivière, les péniches, les moustiques', 'Des arbres, des grilles, des gens qui disent bonsoir'];
const RUEP = [0.86, 0.94, 0.9, 1, 1.16, 1.34], PLAN = [['stu', 'app', 'mai', 'pim'], ['loc', 'app', 'pim', 'app'], ['mai', 'stu', 'app', 'mai'], ['pim', 'loc', 'imm', 'app'], ['imm', 'mai', 'loc', 'pim'], ['bel', 'imm', 'mai', 'bel']];
const HAB = ['Madame Ferrero', 'Monsieur Baptiste', 'Les sœurs Arnoux', 'Un notaire à la retraite', 'Madame Oumar', 'Le coiffeur Dédé', 'La famille Tran', 'Monsieur Lopez', 'Une dame que personne ne voit', 'Le docteur Simian', 'Les Kowalski', 'Monsieur Gaston', 'Une paroisse', 'Le club de pétanque', 'Madame Rossi', 'Un oncle d’Amérique', 'Les frères Benali', 'Mademoiselle Pons', 'Monsieur Hubert', 'Un ancien boxeur', 'La veuve Charrier', 'Un collectionneur d’horloges', 'Les Dupré', 'Madame la juge'];
const COULF = {creme: ['Crème', '#f3e2c0'], rose: ['Rose de Toulouse', '#e9a58f'], ocre: ['Ocre', '#e5b45a'], ciel: ['Bleu ciel', '#a9d2e8'], vert: ['Vert d’eau', '#a9cfb4'], blanc: ['Blanc', '#f4f4f0'], brique: ['Brique', '#b4573f'], gris: ['Gris béton', '#b3b9c2'], lilas: ['Lilas', '#c4b1dc'], jaune: ['Jaune citron', '#f3d65a']};
const METL = ['Infirmière|Infirmier', 'Étudiante en droit|Étudiant en droit', 'Cuisinière|Cuisinier', 'Chauffeuse de bus|Chauffeur de bus', 'Professeure de piano|Professeur de piano', 'Retraitée des trains|Retraité des trains', 'Caissière|Caissier', 'Éboueuse|Éboueur', 'Comptable|Comptable', 'Magicienne|Magicien', 'Livreuse de nuit|Livreur de nuit', 'Dentiste|Dentiste', 'Intérimaire|Intérimaire', 'Vétérinaire|Vétérinaire', 'Bibliothécaire|Bibliothécaire', 'Influenceuse, dit-elle|Influenceur, dit-il', 'Maçonne|Maçon', 'Au chômage, mais motivée|Au chômage, mais motivé'];
const COML = ['Un barbier', 'Une épicerie de nuit', 'Un fleuriste', 'Un réparateur de téléphones', 'Une librairie', 'Un kebab', 'Une voyante', 'Un toiletteur pour chiens', 'Un cours de danse', 'Une onglerie', 'Un vendeur de matelas en faillite depuis 2009'];
// ce que le dossier dit, ce qu'il tait : [phrase, fiabilité, calme, soin]
const DOSS = [['Dossier parfait. Trop parfait', -26, 0, 0], ['Garant en béton, sourire fermé', 18, 6, 2], ['A apporté un gâteau à la visite', 4, 8, 14], ['Joue de la batterie, « mais doucement »', 6, -30, 0], ['Vient avec six plantes et un chat', 8, 10, 10], ['Change de travail chaque printemps', -14, 4, 0], ['Était en retard, et s’est excusé trois fois', 2, 6, 6], ['A demandé si les murs étaient épais', 4, -18, -2], ['Paie en avance depuis onze ans', 26, 10, 4], ['Répare tout, même ce qui marche', 4, -4, 22], ['A trois enfants et de très bonnes chaussures', 8, -10, -4], ['Dit bonjour à la boîte aux lettres', 6, 12, 6], ['N’a pas de fiche de paie, mais une bonne poignée de main', -10, 6, 8], ['Collectionne les klaxons', 6, -22, 4]];
const TRAV = {
  pei: {n: 'Rafraîchir', d: 'Peinture, joints, une ampoule neuve', c: 0.035, e: 16, m: 1, mx: 62},
  ren: {n: 'Rénover', d: 'Cuisine, salle de bains, électricité', c: 0.13, e: 40, m: 2, mx: 88},
  lou: {n: 'Tout refaire', d: 'On garde les murs. On hésite pour les murs', c: 0.27, e: 80, m: 4, mx: 100},
  iso: {n: 'Isoler', d: 'Le chauffage baisse, le loyer monte, les voisins se taisent', c: 0.09, e: 8, m: 2, mx: 100, u: 'iso'},
  bal: {n: 'Ajouter des balcons', d: 'Quatre plantes, une chaise, et tout le quartier à ses pieds', c: 0.11, e: 4, m: 2, mx: 100, u: 'bal'}
};
const AGN = [{n: 'Un bureau au-dessus du kebab', p: 16000, r: 420, st: 1, ca: 5200, d: 'Ça sent l’oignon. Les clients repartent avec faim'}, {n: 'Une vitrine', p: 78000, r: 1900, st: 3, ca: 21000, d: 'Des photos sous spot, un ficus, une clochette'}, {n: 'Un réseau', p: 520000, r: 9500, st: 7, ca: 112000, d: 'Onze agences, la même moquette partout'}, {n: 'Un nom national', p: 4200000, r: 60000, st: 14, ca: 690000, d: 'On dit ton nom à la place du mot « maison »'}];
const PROM = [
  {k: 'pav', n: 'Trois pavillons', c: 420000, v: 640000, m: 5, a: 0, d: 'Trois jardins, trois barbecues, une seule haie'}, {k: 'res', n: 'Une résidence', c: 1650000, v: 2700000, m: 8, a: 22, bi: 'res', d: 'Douze logements, et un local à vélos sans vélos'},
  {k: 'tou', n: 'Une tour', c: 7200000, v: 12600000, m: 13, a: 45, bi: 'tou', d: 'Vingt étages. Le maire a déjà le vertige'}, {k: 'qua', n: 'Un quartier entier', c: 46000000, v: 88000000, m: 22, a: 70, d: 'Une école, un parc, quatre cents fenêtres. Des gens y naîtront'}
];
const ROLE = {ger: ['Gérance', 'Gérant|Gérante', 'Trouve les locataires et court après les loyers'], cht: ['Chantier', 'Chef de chantier|Cheffe de chantier', 'Travaux moins chers, et plus vite'], ven: ['Vente', 'Agent|Agente', 'Fait tourner l’agence'], jur: ['Juridique', 'Juriste|Juriste', 'Moins de soupçons, de meilleurs procès']};
const TRAI = {bos: ['Bosse comme quatre', 'Et mange comme six'], loy: ['Loyal jusqu’à l’os', 'Ne parlera jamais'], gue: ['Grande gueule', 'Tout le quartier est au courant'], rad: ['Radin', 'Compte même les vis'], cha: ['Charmeur', 'Vendrait une cave avec vue'], ner: ['À cran', 'Une porte claque, et ça repart'], dis: ['Discret', 'On oublie parfois sa présence']};
const DIF = [{n: 'Tranquille', d: 'Des locataires qui paient, un requin qui digère', c: 0.86, r: 0.55, l: 0.7, i: 0.6}, {n: 'Normal', d: 'La vraie pierre, avec ses vraies fuites', c: 1, r: 1, l: 1, i: 1}, {n: 'Sans pitié', d: 'Des taux qui grimpent, des toits qui tombent, un requin à jeun', c: 1.16, r: 1.55, l: 1.45, i: 1.5}];
const DEP = {
  agent: {n: 'Agent immo débutant', f: 'Agente immo débutante', d: 'Un costume trop grand, un scooter trop petit, dix visites par semaine.', b: '1 900 €, un salaire et des commissions', age: 21, cash: 1900},
  ouv: {n: 'Ouvrier du bâtiment', f: 'Ouvrière du bâtiment', d: 'Tu sais monter un mur. Bientôt, il sera à toi.', b: '3 400 €, un salaire, et des travaux presque gratuits', age: 23, cash: 3400},
  her: {n: 'Héritier de l’immeuble', f: 'Héritière de l’immeuble', d: 'Le daron est parti. Il laisse quatre étages, des dettes, et une tante qui compte les fourchettes.', b: 'Un immeuble en ruine, 58 000 € de dettes', age: 27, cash: 1200},
  sou: {n: 'Sous-loueur débrouillard', f: 'Sous-loueuse débrouillarde', d: 'Ton studio est loué à trois personnes. Aucune ne connaît les deux autres.', b: '1 100 €, un studio qui n’est pas à toi, et du culot', age: 20, cash: 1100}
};
const GRAD = {agent: [['Stagiaire', 'Stagiaire', 1250, 0], ['Négociateur', 'Négociatrice', 1500, 24], ['Négociateur confirmé', 'Négociatrice confirmée', 1900, 40], ['Directeur d’agence', 'Directrice d’agence', 3100, 58]], ouv: [['Manœuvre', 'Manœuvre', 1480, 0], ['Compagnon', 'Compagnonne', 1850, 26], ['Chef d’équipe', 'Cheffe d’équipe', 2350, 42], ['Conducteur de travaux', 'Conductrice de travaux', 3300, 60]]}, EMPL = {agent: 'chez Duvernet Immobilier', ouv: 'chez Bâti Dauphiné'};
const ACH = [['p1', 'Premières clés', 'Acheter ton premier bien'], ['loy', 'Le premier du mois', 'Encaisser un premier loyer'], ['fl', 'Belle culbute', 'Gagner 20 000 € sur une revente'], ['d5', 'Cinq adresses', 'Posséder cinq biens'], ['d15', 'Le facteur te connaît', 'Posséder quinze biens'], ['full', 'Complet', 'Dix locataires en même temps'], ['ag', 'Une enseigne', 'Ouvrir ton agence'], ['ag3', 'Un nom national', 'Mener l’agence tout en haut'], ['ch', 'Première pierre', 'Finir un chantier'], ['tour', 'Skyline', 'Construire une tour'], ['quar', 'Bâtisseur', 'Construire un quartier entier'], ['rue', 'La rue est à toi', 'Posséder une rue entière'], ['r3', 'Trois rues', 'Posséder trois rues entières'], ['req', 'Requin à la nage', 'Venir à bout de Morvan'], ['m1', 'Premier million', 'Un million de patrimoine'], ['m10', 'Dix millions', 'Dix millions de patrimoine'], ['m100', 'Cent millions', 'Cent millions de patrimoine'], ['net', 'Sans dette', 'Cinq biens, et plus un euro à la banque'], ['prop', 'Mains propres', 'Un million sans aucune magouille'], ['fer', 'Madame Ferrero', 'Aller au bout de son histoire'], ['fam', 'La paix des familles', 'Réconcilier tout le monde'], ['par', 'Paris', 'Acheter à Paris'], ['taule', 'Neuf mètres carrés', 'Goûter à un logement de l’État'], ['mari', 'À deux', 'Te marier']];
// ce que le négociateur peut dire : [phrase, qualité, chance, effet, oui, non]
const ARGU = [
  ['Parler de la toiture', 'imm', 0.6, 0.06, 'Vous êtes montés ensemble. Il est redescendu sans rien dire. Le prix aussi est descendu.', '« Elle a tenu cent ans. » Elle a craqué juste après, mais il était déjà fâché.'], ['Sortir trois devis', 'imm', 0.64, 0.06, 'Trois devis, trois couleurs. Le rouge a fait très mal.', 'L’un des devis venait de ton cousin. C’était écrit dessus.'],
  ['Te taire', 'cha', 0.54, 0.05, 'Onze secondes. À la douzième, quelqu’un a dit un chiffre plus petit. Ce n’était pas toi.', 'Onze secondes. À la douzième, tu as dit « donc ».'], ['Raconter ce que tu veux en faire', 'cha', 0.6, 0.05, 'Des volets repeints, une famille, une lampe le soir. Il a baissé « pour voir ça ».', '« Un parking ? » Tu n’avais jamais dit parking.'],
  ['Proposer de payer vite', 'fin', 0.62, 0.05, 'Un virement, une date, pas une question. Les gens fatigués adorent ça.', '« Vite, ou bien ? » Tu as dû expliquer les deux.'], ['Montrer les ventes de la rue', 'fin', 0.66, 0.05, 'Les chiffres du notaire, au surligneur. On ne discute pas avec un surligneur.', 'La plus chère, c’était la sienne.'],
  ['Faire semblant de partir', 'cha', 0.48, 0.08, 'La main sur la poignée. « Attendez. » Le plus beau mot du métier.', 'La main sur la poignée. La poignée est restée dans ta main.'], ['Parler de sa mère', 'cha', 0.5, 0.06, 'La sienne faisait des confitures. Vous avez parlé d’abricots. Le prix a fondu.', 'Il ne fallait pas parler de sa mère.'], ['Compter les prises électriques', 'imm', 0.56, 0.05, 'Deux, pour six pièces. Il ne les avait jamais comptées.', 'Tu en as touché une. Tu t’es assis.']
];
