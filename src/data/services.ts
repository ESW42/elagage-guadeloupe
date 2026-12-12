import type { ImageMetadata } from 'astro';
import elagage from '../assets/photos/service-elagage-arbre-guadeloupe.jpg';
import cocotier from '../assets/photos/hero-elagage-cocotier-guadeloupe-mobile.jpg';
import abattage from '../assets/photos/service-abattage-demontage-arbre.jpg';
import bucheronnage from '../assets/photos/service-bucheronnage-debitage-bois.jpg';
import debroussaillage from '../assets/photos/service-debroussaillage-terrain.jpg';
import haies from '../assets/photos/service-taille-de-haies.jpg';
import tonte from '../assets/photos/service-tonte-entretien-terrain.jpg';
import dessouchage from '../assets/photos/service-dessouchage-broyage.jpg';
import urgence from '../assets/photos/service-urgence-apres-cyclone.jpg';
import pros from '../assets/photos/service-entretien-espaces-verts-pro.jpg';

export type Service = {
  slug: string;
  name: string;
  short: string;
  family: 'Élagage & bûcheronnage' | 'Paysagisme & entretien' | 'Urgence';
  formValue: string;
  image: ImageMetadata;
  imageAlt: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  body: string[];
  includes: string[];
  when: string[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'elagage-guadeloupe',
    name: 'Élagage d\'arbres',
    short: 'Manguiers, arbres à pain, flamboyants : taille raisonnée, en hauteur, sur corde ou nacelle.',
    family: 'Élagage & bûcheronnage',
    formValue: 'Élagage',
    image: elagage,
    imageAlt: 'Élagueur sur corde taillant un manguier au-dessus d\'une case créole en Guadeloupe',
    title: 'Élagage d\'arbres en Guadeloupe · Devis gratuit en moins de 4 h',
    description: 'Élagage de manguiers, arbres à pain, flamboyants et grands arbres partout en Guadeloupe. Grimpeurs sur corde, nacelle, chantier rendu propre. Devis gratuit.',
    h1: 'Élagage d\'arbres en Guadeloupe',
    lead: 'Un arbre bien élagué vit mieux, résiste mieux au vent et ne menace plus votre toiture. On taille juste ce qu\'il faut, au bon endroit.',
    body: [
      "Sous notre climat, un manguier ou un arbre à pain peut prendre plusieurs mètres en une saison. Les branches finissent par frotter la toiture, encombrer les gouttières, toucher une ligne ou plonger le jardin dans l'ombre. Un élagage raisonné allège la couronne, retire le bois mort et rééquilibre l'arbre sans le mutiler.",
      "Nos grimpeurs travaillent sur corde, avec harnais et tronçonneuse d'élagage, ou depuis une nacelle quand l'accès le permet. Les grosses branches sont descendues en rétention pour protéger ce qu'il y a dessous : toitures, clôtures, véhicules, massifs.",
    ],
    includes: ['Diagnostic de l\'arbre et conseil', 'Taille d\'allègement ou de mise au gabarit', 'Retrait du bois mort et des branches dangereuses', 'Descente des branches en rétention', 'Broyage ou évacuation des déchets verts', 'Nettoyage complet du chantier'],
    when: ['Des branches touchent la toiture ou une ligne', 'L\'arbre fait trop d\'ombre ou bloque la vue', 'Du bois mort apparaît dans la couronne', 'Avant la saison cyclonique (juin à novembre)'],
    faq: [
      { q: 'À quelle fréquence élaguer un manguier ?', a: "Tous les 2 à 3 ans en général, plus souvent s'il est proche d'une maison. Une taille légère et régulière vaut mieux qu'une coupe sévère tous les dix ans." },
      { q: 'L\'élagage abîme-t-il l\'arbre ?', a: "Non, s'il est bien fait : on coupe au bon endroit, sans étêter, pour que l'arbre cicatrise. C'est l'élagage sauvage (étêtage) qui fragilise l'arbre." },
      { q: 'Pouvez-vous élaguer près d\'une ligne électrique ?', a: "Oui, en coordination avec le gestionnaire du réseau quand c'est nécessaire. On vous indique la marche à suivre au moment du devis." },
    ],
  },
  {
    slug: 'elagage-cocotier-guadeloupe',
    name: 'Élagage de cocotiers',
    short: 'Palmes sèches, noix et régimes retirés avant qu\'ils ne tombent sur un toit, une voiture ou une tête.',
    family: 'Élagage & bûcheronnage',
    formValue: 'Cocotier',
    image: cocotier,
    imageAlt: 'Grimpeur élagueur en haut d\'un cocotier coupant des palmes sèches en Guadeloupe',
    title: 'Élagage de cocotiers en Guadeloupe · Palmes et noix retirées',
    description: 'Élagage et nettoyage de cocotiers et palmiers en Guadeloupe : retrait des palmes sèches, noix et régimes, avant la saison cyclonique. Devis gratuit en moins de 4 h.',
    h1: 'Élagage de cocotiers en Guadeloupe',
    lead: 'Une noix de coco peut peser plus d\'un kilo et tomber de 15 mètres. Une palme sèche, s\'arracher au premier coup de vent. On s\'en occupe avant.',
    body: [
      "Le cocotier ne se taille pas comme un arbre : on ne touche jamais au cœur (le bourgeon terminal), sinon il meurt. Le nettoyage consiste à retirer les palmes sèches et pendantes, les noix mûres, les régimes et les bractées, en laissant intactes les palmes vertes qui le nourrissent.",
      "Nos grimpeurs montent avec un équipement adapté aux palmiers, sans griffes qui blesseraient le stipe. Les palmes et les noix sont descendues ou dirigées pour ne rien abîmer : piscine, terrasse, toiture, voiture.",
    ],
    includes: ['Retrait des palmes sèches et pendantes', 'Récolte ou retrait des noix et régimes', 'Nettoyage du stipe', 'Protection des zones sensibles (piscine, toiture)', 'Évacuation ou broyage des palmes', 'Conseil sur la santé du cocotier'],
    when: ['Des palmes sèches pendent le long du tronc', 'Des noix surplombent une terrasse, un parking ou une aire de jeux', 'Avant la saison cyclonique', 'Location saisonnière ou résidence accueillant du public'],
    faq: [
      { q: 'Combien de fois par an nettoyer un cocotier ?', a: "Une à deux fois par an. Dans les lieux fréquentés (résidences, hôtels, aires de jeux), on conseille un passage tous les six mois." },
      { q: 'Faut-il couper les palmes vertes ?', a: "Non. Retirer des palmes vertes affaiblit le cocotier et le rend plus fragile au vent. On ne retire que ce qui est sec, mort ou dangereux." },
      { q: 'Pouvez-vous abattre un cocotier ?', a: "Oui, s'il est malade, mort ou dangereux : il est démonté par tronçons depuis le haut, puis le stipe est débité et évacué." },
    ],
  },
  {
    slug: 'abattage-arbre-guadeloupe',
    name: 'Abattage & démontage',
    short: 'Arbre mort, penché ou dangereux : abattu directement ou démonté morceau par morceau, en sécurité.',
    family: 'Élagage & bûcheronnage',
    formValue: 'Abattage',
    image: abattage,
    imageAlt: 'Démontage d\'un arbre par rétention près d\'une case créole avec périmètre de sécurité',
    title: 'Abattage et démontage d\'arbre en Guadeloupe · Devis gratuit',
    description: 'Abattage d\'arbres dangereux, morts ou gênants en Guadeloupe. Démontage par rétention près des maisons, dessouchage et évacuation. Intervention sécurisée, devis gratuit.',
    h1: 'Abattage et démontage d\'arbres en Guadeloupe',
    lead: 'Quand un arbre devient dangereux, il faut le retirer sans rien casser autour. Abattage direct quand il y a la place, démontage quand il n\'y en a pas.',
    body: [
      "S'il y a assez d'espace, l'arbre est abattu en une fois, dans une direction maîtrisée grâce à l'entaille de direction et à la charnière. Près d'une maison, d'une route ou d'une ligne, on le démonte depuis le haut : chaque section est coupée puis descendue à la corde, avec des poulies de rétention.",
      "Le périmètre est balisé, les accès sont sécurisés et une personne au sol pilote les descentes. Une fois l'arbre au sol, le bois est débité, la souche peut être rognée et le terrain est nettoyé.",
    ],
    includes: ['Évaluation du risque et méthode adaptée', 'Balisage et sécurisation du périmètre', 'Abattage directionnel ou démontage par rétention', 'Débitage du tronc et des branches', 'Dessouchage en option', 'Évacuation et nettoyage'],
    when: ['L\'arbre est mort ou creux', 'Il penche vers une habitation', 'Ses racines soulèvent une dalle ou un mur', 'Il a été fragilisé par un coup de vent'],
    faq: [
      { q: 'Peut-on abattre un arbre très proche d\'une maison ?', a: "Oui, c'est justement le rôle du démontage par rétention : l'arbre est découpé du haut vers le bas et chaque morceau est descendu à la corde." },
      { q: 'Faut-il une autorisation ?', a: "En général non sur un terrain privé, sauf arbre protégé (espace boisé classé, site classé, Parc national). On vérifie avec vous lors du devis." },
      { q: 'Que faites-vous du bois ?', a: "On peut le débiter en bûches et vous le laisser, le broyer ou l'évacuer : c'est vous qui choisissez." },
    ],
  },
  {
    slug: 'bucheronnage-guadeloupe',
    name: 'Bûcheronnage & débitage',
    short: 'Troncs et grosses branches débités, rangés ou évacués. Le bois peut rester chez vous.',
    family: 'Élagage & bûcheronnage',
    formValue: 'Bûcheronnage',
    image: bucheronnage,
    imageAlt: 'Bûcheron débitant un tronc d\'arbre tropical à la tronçonneuse en Basse-Terre',
    title: 'Bûcheronnage et débitage de bois en Guadeloupe · Devis gratuit',
    description: 'Bûcheronnage, tronçonnage et débitage d\'arbres abattus ou tombés en Guadeloupe. Bois rangé sur place ou évacué. Devis gratuit, réponse en moins de 4 h.',
    h1: 'Bûcheronnage et débitage en Guadeloupe',
    lead: 'Un arbre tombé, une parcelle à dégager, des troncs à débiter : on tronçonne, on range et on évacue ce que vous ne gardez pas.',
    body: [
      "Après un abattage, une tempête ou un défrichage, il reste souvent des troncs lourds et encombrants. On les débite à la tronçonneuse en sections maniables ou en bûches, selon ce que vous voulez en faire.",
      "Le bois peut être empilé proprement sur votre terrain, broyé pour faire du paillage, ou évacué. On intervient aussi sur des parcelles boisées à éclaircir.",
    ],
    includes: ['Tronçonnage des troncs et grosses branches', 'Débitage en bûches à la demande', 'Rangement du bois sur place', 'Broyage des branchages', 'Évacuation', 'Éclaircie de parcelles boisées'],
    when: ['Un arbre est tombé sur votre terrain', 'Après un abattage', 'Parcelle boisée à éclaircir', 'Bois à récupérer pour votre usage'],
    faq: [
      { q: 'Pouvez-vous intervenir sur un arbre déjà tombé ?', a: "Oui, c'est même une demande fréquente après un coup de vent. Si l'arbre est en appui sur une structure, on le sécurise avant de le découper." },
      { q: 'Puis-je garder le bois ?', a: "Bien sûr. On le débite à la longueur souhaitée et on le range où vous voulez." },
      { q: 'Travaillez-vous sur de grandes parcelles ?', a: "Oui, de la parcelle de jardin au terrain de plusieurs milliers de m²." },
    ],
  },
  {
    slug: 'debroussaillage-guadeloupe',
    name: 'Débroussaillage',
    short: 'Herbes hautes, halliers, lianes : votre terrain en friche redevient propre et praticable.',
    family: 'Paysagisme & entretien',
    formValue: 'Débroussaillage',
    image: debroussaillage,
    imageAlt: 'Paysagiste débroussaillant un terrain envahi près des champs de canne en Grande-Terre',
    title: 'Débroussaillage de terrain en Guadeloupe · Devis gratuit en 4 h',
    description: 'Débroussaillage de terrains en friche, parcelles et abords de maisons partout en Guadeloupe. Débroussailleuse, broyeur, évacuation. Devis gratuit, réponse en moins de 4 h.',
    h1: 'Débroussaillage de terrain en Guadeloupe',
    lead: 'En quelques semaines de pluie, un terrain peut disparaître sous l\'herbe de Guinée et les lianes. On le remet à plat, proprement.',
    body: [
      "Terrain à vendre, parcelle héritée, jardin laissé à l'abandon ou abords de maison envahis : le débroussaillage remet tout à niveau. On travaille à la débroussailleuse à lame, au broyeur et à la main autour des arbres à conserver.",
      "Un terrain débroussaillé, c'est moins de moustiques, moins de nuisibles, moins de risque d'incendie en carême et un terrain qui reprend de la valeur. Après le premier passage, on peut assurer un entretien régulier pour qu'il reste propre.",
    ],
    includes: ['Coupe des herbes hautes et broussailles', 'Retrait des lianes et rejets', 'Préservation des arbres à garder', 'Ramassage et broyage des végétaux', 'Évacuation des déchets verts', 'Entretien régulier en option'],
    when: ['Terrain en friche ou à vendre', 'Végétation qui gagne sur la maison', 'Avant le carême (risque d\'incendie)', 'Parcelle à préparer avant des travaux'],
    faq: [
      { q: 'Combien de temps faut-il pour débroussailler un terrain ?', a: "Cela dépend de la surface et de la densité : de quelques heures pour un jardin à plusieurs jours pour une grande parcelle. On vous donne un délai précis dans le devis." },
      { q: 'Évacuez-vous les déchets ?', a: "Oui, ou on les broie sur place selon votre préférence." },
      { q: 'Pouvez-vous entretenir le terrain ensuite ?', a: "Oui, avec des passages mensuels ou trimestriels selon la pousse." },
    ],
  },
  {
    slug: 'taille-de-haies-guadeloupe',
    name: 'Taille de haies',
    short: 'Ficus, hibiscus, crotons, bambous : des haies nettes, droites, à la bonne hauteur.',
    family: 'Paysagisme & entretien',
    formValue: 'Taille de haies',
    image: haies,
    imageAlt: 'Paysagiste taillant une haie d\'hibiscus au taille-haie près d\'une piscine en Guadeloupe',
    title: 'Taille de haies en Guadeloupe · Ficus, hibiscus · Devis gratuit',
    description: 'Taille de haies de ficus, hibiscus, crotons et bambous en Guadeloupe. Haies nettes et droites, déchets évacués. Particuliers et professionnels, devis gratuit.',
    h1: 'Taille de haies en Guadeloupe',
    lead: 'Une haie bien taillée, c\'est une clôture qui protège, qui cache et qui donne de l\'allure à toute la maison.',
    body: [
      "Sous les tropiques, une haie de ficus ou d'hibiscus peut doubler de volume entre deux tailles. Elle déborde sur le trottoir, gêne la visibilité à la sortie du garage ou cache la lumière. On la remet au carré : faces droites, dessus plat, hauteur régulière.",
      "Pour les haies hautes ou très longues, on travaille avec taille-haies sur perche et échafaudage roulant. Les coupes sont ramassées et évacuées ou broyées.",
    ],
    includes: ['Taille des faces et du dessus', 'Réduction de hauteur et d\'épaisseur', 'Haies hautes sur perche', 'Ramassage des coupes', 'Évacuation ou broyage', 'Passages réguliers en option'],
    when: ['La haie déborde sur la voie publique', 'Elle gêne la visibilité ou la lumière', 'Elle a perdu sa forme', 'Avant un événement ou une mise en location'],
    faq: [
      { q: 'À quelle fréquence tailler une haie de ficus ?', a: "Tous les 2 à 3 mois en saison des pluies pour garder une forme nette, un peu moins en carême." },
      { q: 'Taillez-vous les haies très hautes ?', a: "Oui, avec du matériel sur perche et en hauteur, en sécurité." },
      { q: 'Proposez-vous un contrat annuel ?', a: "Oui, avec des passages planifiés et un tarif fixé à l'avance." },
    ],
  },
  {
    slug: 'tonte-entretien-terrain-guadeloupe',
    name: 'Tonte & entretien de terrain',
    short: 'Pelouses et grands terrains tondus régulièrement, bordures et abords nets toute l\'année.',
    family: 'Paysagisme & entretien',
    formValue: 'Tonte / entretien',
    image: tonte,
    imageAlt: 'Tonte d\'une grande pelouse tropicale en autoportée devant une maison créole',
    title: 'Tonte et entretien de terrain en Guadeloupe · Contrats d\'entretien',
    description: 'Tonte de pelouses et grands terrains, entretien de jardins et contrats d\'entretien partout en Guadeloupe. Passages réguliers, particuliers et pros. Devis gratuit.',
    h1: 'Tonte et entretien de terrain en Guadeloupe',
    lead: 'Un terrain entretenu toute l\'année, sans y penser : on passe, on tond, on taille, on ramasse.',
    body: [
      "Tondeuse autoportée pour les grandes surfaces, tondeuse et débroussailleuse pour les jardins et les bordures : on adapte le matériel à votre terrain. Les passages sont planifiés selon la saison, plus fréquents pendant l'hivernage.",
      "Un contrat d'entretien vous garantit un jardin propre en permanence, avec un interlocuteur unique et un tarif connu à l'avance. Idéal pour les résidences secondaires, les locations saisonnières et les propriétaires qui manquent de temps.",
    ],
    includes: ['Tonte des pelouses et grands terrains', 'Finitions et bordures', 'Taille des arbustes et massifs', 'Ramassage des feuilles et palmes', 'Passages planifiés', 'Compte rendu après passage (pros)'],
    when: ['Résidence secondaire ou location saisonnière', 'Grand terrain difficile à entretenir seul', 'Copropriété ou locaux professionnels', 'Besoin d\'un jardin toujours présentable'],
    faq: [
      { q: 'À quelle fréquence faut-il tondre ?', a: "Toutes les 2 à 3 semaines en saison des pluies, toutes les 4 à 6 semaines en carême, selon l'herbe et l'arrosage." },
      { q: 'Faut-il être présent pendant le passage ?', a: "Non. Pour les contrats d'entretien, on intervient en votre absence et on vous envoie un message après chaque passage." },
      { q: 'Peut-on combiner tonte, haies et cocotiers ?', a: "Oui, c'est l'intérêt du contrat d'entretien : tout est géré au même endroit." },
    ],
  },
  {
    slug: 'dessouchage-broyage-guadeloupe',
    name: 'Dessouchage & broyage',
    short: 'Souches rognées sous le niveau du sol, branchages broyés sur place en paillage.',
    family: 'Paysagisme & entretien',
    formValue: 'Dessouchage',
    image: dessouchage,
    imageAlt: 'Rogneuse de souche en action et broyeur de végétaux dans un jardin en Guadeloupe',
    title: 'Dessouchage et broyage de végétaux en Guadeloupe · Devis gratuit',
    description: 'Dessouchage à la rogneuse et broyage de branches sur place en Guadeloupe. Terrain prêt à replanter ou à construire. Devis gratuit, réponse en moins de 4 h.',
    h1: 'Dessouchage et broyage de végétaux en Guadeloupe',
    lead: 'La souche qui gêne la tonte, les rejets qui repartent, le tas de branches qui attire les nuisibles : on fait place nette.',
    body: [
      "La rogneuse de souche grignote le bois jusqu'à 20 à 30 cm sous le niveau du sol, sans arracher et sans retourner tout le terrain. La place est prête pour du gazon, une plantation ou une dalle.",
      "Le broyeur de végétaux transforme les branches et les palmes en copeaux directement sur place. Ce broyat fait un excellent paillage pour vos massifs : il garde l'humidité et limite les mauvaises herbes.",
    ],
    includes: ['Rognage de souches sous le niveau du sol', 'Rebouchage avec la terre et les copeaux', 'Broyage des branches et palmes', 'Paillage laissé sur place à la demande', 'Évacuation du surplus', 'Nettoyage'],
    when: ['Après un abattage', 'Une souche gêne la tonte ou le passage', 'Avant une construction ou une plantation', 'Un tas de branches encombre le terrain'],
    faq: [
      { q: 'Le dessouchage abîme-t-il le terrain ?', a: "Très peu : la rogneuse travaille uniquement sur la souche. Le trou est rebouché avec les copeaux et la terre." },
      { q: 'Peut-on garder le broyat ?', a: "Oui, c'est un très bon paillage. On le répartit où vous voulez." },
      { q: 'Retirez-vous aussi les racines ?', a: "On retire la souche et le départ des racines principales. Les petites racines se décomposent naturellement." },
    ],
  },
  {
    slug: 'urgence-arbre-tombe-cyclone-guadeloupe',
    name: 'Urgence arbre tombé',
    short: 'Arbre tombé, branche menaçante, accès bloqué après un coup de vent : on intervient 7 j / 7.',
    family: 'Urgence',
    formValue: 'Urgence',
    image: urgence,
    imageAlt: 'Intervention d\'urgence sur un arbre tombé devant une maison après une tempête en Guadeloupe',
    title: 'Urgence arbre tombé en Guadeloupe · 7 j / 7 · Après tempête et cyclone',
    description: 'Intervention d\'urgence 7 j / 7 en Guadeloupe : arbre tombé, branche dangereuse, accès bloqué après un coup de vent ou un cyclone. Appelez le 0690 52 77 40.',
    h1: 'Urgence arbre tombé en Guadeloupe, 7 j / 7',
    lead: 'Un arbre sur la toiture, une branche suspendue au-dessus de la terrasse, l\'allée bloquée : appelez, on se met en route.',
    body: [
      "Après un coup de vent, une onde tropicale ou un cyclone, chaque heure compte : un arbre en appui instable peut finir de tomber, une branche cassée peut se décrocher. On sécurise d'abord la zone, puis on découpe et on dégage.",
      "Pour les urgences, appelez directement : c'est le moyen le plus rapide. On peut aussi vous aider à préparer les photos et les informations utiles pour votre assurance.",
    ],
    includes: ['Sécurisation immédiate de la zone', 'Découpe des arbres et branches tombés', 'Dégagement des accès et toitures', 'Démontage des arbres instables', 'Évacuation des débris', 'Photos pour votre dossier d\'assurance'],
    when: ['Arbre tombé sur une maison, une clôture ou une voiture', 'Branche cassée suspendue', 'Accès ou route privée bloqués', 'Arbre qui penche dangereusement après un coup de vent'],
    faq: [
      { q: 'Intervenez-vous le week-end ?', a: "Oui, pour les urgences on intervient 7 jours sur 7. Appelez le 0690 52 77 40." },
      { q: 'Que faire en attendant votre arrivée ?', a: "Éloignez-vous de l'arbre, n'essayez pas de le dégager vous-même et ne touchez jamais un arbre en contact avec une ligne électrique : prévenez le gestionnaire du réseau." },
      { q: 'Pouvez-vous préparer l\'après-cyclone ?', a: "Oui : l'élagage préventif avant la saison (juin à novembre) réduit fortement les risques de casse." },
    ],
  },
  {
    slug: 'entretien-espaces-verts-professionnels-guadeloupe',
    name: 'Espaces verts pour les pros',
    short: 'Hôtels, résidences, syndics, entreprises : contrats d\'entretien avec un interlocuteur unique.',
    family: 'Paysagisme & entretien',
    formValue: 'Contrat pro',
    image: pros,
    imageAlt: 'Équipe entretenant les jardins d\'un hôtel en bord de mer en Guadeloupe',
    title: 'Entretien d\'espaces verts pour professionnels en Guadeloupe',
    description: 'Contrats d\'entretien d\'espaces verts pour hôtels, résidences, syndics, entreprises et collectivités en Guadeloupe : tonte, haies, cocotiers, élagage. Devis gratuit.',
    h1: 'Entretien d\'espaces verts pour les professionnels',
    lead: 'Vos clients, résidents et visiteurs jugent votre établissement dès l\'entrée. On s\'occupe de l\'extérieur, vous gérez le reste.',
    body: [
      "Hôtels et résidences de tourisme, copropriétés, zones d'activité, commerces, établissements scolaires : on propose des contrats d'entretien sur mesure, avec un planning de passages, un interlocuteur unique et des prestations regroupées (tonte, haies, cocotiers, élagage, débroussaillage).",
      "On s'adapte à vos contraintes : interventions tôt le matin pour ne pas gêner la clientèle, sécurisation des zones de passage, compte rendu après chaque passage.",
    ],
    includes: ['Contrat sur mesure et planning annuel', 'Interlocuteur unique', 'Tonte, haies, massifs et cocotiers', 'Élagage et abattage ponctuels', 'Interventions en horaires décalés', 'Compte rendu après passage'],
    when: ['Hôtel, résidence de tourisme ou gîtes', 'Copropriété gérée par un syndic', 'Locaux d\'entreprise ou commerce', 'Collectivité ou établissement recevant du public'],
    faq: [
      { q: 'Proposez-vous des interventions tôt le matin ?', a: "Oui, nos horaires commencent à 6 h 30 : idéal pour les hôtels et les zones fréquentées." },
      { q: 'Travaillez-vous avec les syndics ?', a: "Oui, avec un devis détaillé, un planning et une facturation adaptés aux copropriétés." },
      { q: 'Peut-on regrouper plusieurs sites ?', a: "Oui, un seul contrat peut couvrir plusieurs adresses en Guadeloupe." },
    ],
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
export const formServices = ['Élagage', 'Cocotier', 'Abattage', 'Débroussaillage', 'Taille de haies', 'Tonte / entretien', 'Dessouchage', 'Bûcheronnage', 'Contrat pro', 'Urgence'];
