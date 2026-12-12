/**
 * Toutes les infos de l'entreprise sont ici.
 * Quand le nom définitif est choisi, changez `brand` : logo texte, titres SEO,
 * données structurées et pied de page suivent automatiquement.
 */
export const brand = {
  name: 'Canopée',
  legalName: 'Canopée Élagage & Paysage',
  tagline: 'Élagage & paysage · Guadeloupe',
  phone: '+590690527740',
  phoneDisplay: '0690 52 77 40',
  phoneIntl: '+590 690 52 77 40',
  whatsapp: 'https://wa.me/590690527740?text=' + encodeURIComponent('Bonjour, je souhaite un devis pour des travaux d\'élagage / entretien de terrain.'),
  /** À compléter dès que l'adresse existe (laisser vide masque l'e-mail partout). */
  email: '',
  region: 'Guadeloupe',
  responseTime: 'moins de 4 h',
};

export const hours = {
  /** Affichage humain */
  lines: [
    { days: 'Lundi – vendredi', time: '6 h 30 – 17 h 30' },
    { days: 'Samedi', time: '7 h – 12 h' },
    { days: 'Urgences', time: '7 j / 7' },
  ],
  /** Données structurées schema.org */
  spec: [
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '06:30', closes: '17:30' },
    { dayOfWeek: ['Saturday'], opens: '07:00', closes: '12:00' },
  ],
};

export type Commune = {
  slug: string;
  name: string;
  island: 'Grande-Terre' | 'Basse-Terre';
  blurb: string;
  focus: string[];
  near: string[];
};

export const communes: Commune[] = [
  // Grande-Terre
  { slug: 'les-abymes', name: 'Les Abymes', island: 'Grande-Terre', blurb: "Commune la plus peuplée de l'archipel, Les Abymes mêle quartiers résidentiels denses et jardins de cases. Les manguiers et arbres à pain y poussent souvent tout près des toitures et des lignes : on travaille en démontage, branche par branche, sans rien abîmer autour.", focus: ['Élagage près des toitures', 'Taille de haies', 'Entretien de jardins'], near: ['pointe-a-pitre', 'baie-mahault', 'le-gosier', 'morne-a-l-eau'] },
  { slug: 'pointe-a-pitre', name: 'Pointe-à-Pitre', island: 'Grande-Terre', blurb: "En ville, l'espace manque : cours intérieures, rues étroites, arbres coincés entre deux murs. On découpe et on descend chaque section à la corde (rétention) pour garder le chantier propre et la circulation libre.", focus: ['Démontage avec rétention', 'Élagage urbain', 'Évacuation des déchets'], near: ['les-abymes', 'baie-mahault', 'le-gosier'] },
  { slug: 'le-gosier', name: 'Le Gosier', island: 'Grande-Terre', blurb: "Villas, résidences et locations saisonnières en bord de mer : au Gosier, les cocotiers surplombent terrasses et piscines. Palmes sèches et noix de coco sont retirées avant qu'elles ne tombent sur un toit, une voiture ou un vacancier.", focus: ['Élagage de cocotiers', 'Entretien de résidences', 'Tonte'], near: ['les-abymes', 'pointe-a-pitre', 'sainte-anne'] },
  { slug: 'sainte-anne', name: 'Sainte-Anne', island: 'Grande-Terre', blurb: "Sur la côte sud, sols calcaires et vent marin façonnent les jardins. Cocotiers, raisiniers bord de mer et haies brise-vent demandent un entretien régulier pour rester sains et sûrs pendant la saison cyclonique.", focus: ['Cocotiers et palmiers', 'Haies brise-vent', 'Débroussaillage'], near: ['le-gosier', 'saint-francois', 'le-moule'] },
  { slug: 'saint-francois', name: 'Saint-François', island: 'Grande-Terre', blurb: "Résidences, villas et grands espaces engazonnés : à Saint-François, on assure la tonte, la taille et l'élagage des cocotiers pour les particuliers comme pour les hébergements touristiques, avec des passages planifiés.", focus: ['Contrats d\'entretien', 'Cocotiers', 'Tonte de grands espaces'], near: ['sainte-anne', 'le-moule'] },
  { slug: 'le-moule', name: 'Le Moule', island: 'Grande-Terre', blurb: "Côte atlantique exposée et anciennes terres cannières : au Moule, on débroussaille des parcelles laissées en friche et on sécurise les arbres exposés aux vents d'est avant la saison des cyclones.", focus: ['Débroussaillage de parcelles', 'Abattage d\'arbres fragilisés', 'Broyage'], near: ['saint-francois', 'morne-a-l-eau', 'sainte-anne'] },
  { slug: 'morne-a-l-eau', name: 'Morne-à-l\'Eau', island: 'Grande-Terre', blurb: "Entre mornes et terres agricoles, beaucoup de grands terrains à remettre en état. Débroussaillage à la débroussailleuse ou au broyeur, puis tonte régulière pour que la parcelle reste propre.", focus: ['Débroussaillage', 'Remise en état de terrain', 'Tonte'], near: ['les-abymes', 'le-moule', 'petit-canal'] },
  { slug: 'petit-canal', name: 'Petit-Canal', island: 'Grande-Terre', blurb: "Dans le nord de la Grande-Terre, les terrains sont vastes et la végétation repart vite après les pluies. On intervient pour le débroussaillage, la taille des clôtures végétales et l'abattage des arbres morts.", focus: ['Grands terrains', 'Clôtures végétales', 'Abattage'], near: ['morne-a-l-eau', 'port-louis', 'anse-bertrand'] },
  { slug: 'port-louis', name: 'Port-Louis', island: 'Grande-Terre', blurb: "Littoral nord, cocotiers et filaos le long des plages : les arbres de bord de mer sont fragilisés par le sel et le vent. Élagage d'allègement et retrait des noix pour limiter les risques.", focus: ['Cocotiers et filaos', 'Élagage d\'allègement', 'Entretien'], near: ['petit-canal', 'anse-bertrand'] },
  { slug: 'anse-bertrand', name: 'Anse-Bertrand', island: 'Grande-Terre', blurb: "À la pointe nord, terrains secs et ventés : en période de carême, l'herbe haute et les broussailles sèches deviennent un risque. Débroussaillage complet et entretien des abords des maisons.", focus: ['Débroussaillage', 'Abords d\'habitation', 'Tonte'], near: ['port-louis', 'petit-canal'] },
  // Basse-Terre
  { slug: 'baie-mahault', name: 'Baie-Mahault', island: 'Basse-Terre', blurb: "Entre la zone de Jarry et les lotissements récents, Baie-Mahault concentre entreprises et particuliers. Entretien d'espaces verts professionnels, taille de haies de clôture et élagage de jardins en lotissement.", focus: ['Espaces verts pros', 'Taille de haies', 'Élagage'], near: ['lamentin', 'petit-bourg', 'les-abymes', 'pointe-a-pitre'] },
  { slug: 'lamentin', name: 'Lamentin', island: 'Basse-Terre', blurb: "Terres agricoles, grands jardins et terrains en pente : au Lamentin, on débroussaille, on abat les arbres dangereux et on débite le bois sur place.", focus: ['Débroussaillage', 'Abattage', 'Bûcheronnage'], near: ['baie-mahault', 'sainte-rose', 'petit-bourg'] },
  { slug: 'petit-bourg', name: 'Petit-Bourg', island: 'Basse-Terre', blurb: "Du littoral jusqu'aux portes de la forêt, Petit-Bourg est vaste et très verte. Ici, la végétation pousse vite : élagage de grands arbres, débroussaillage et contrats d'entretien pour garder le contrôle toute l'année.", focus: ['Grands arbres', 'Débroussaillage', 'Contrats d\'entretien'], near: ['baie-mahault', 'goyave', 'lamentin'] },
  { slug: 'goyave', name: 'Goyave', island: 'Basse-Terre', blurb: "Entre mer et forêt humide, les jardins de Goyave ont besoin d'être tenus. Taille, tonte et élagage des arbres qui gagnent sur les maisons et les accès.", focus: ['Élagage', 'Tonte', 'Taille de haies'], near: ['petit-bourg', 'capesterre-belle-eau'] },
  { slug: 'capesterre-belle-eau', name: 'Capesterre-Belle-Eau', island: 'Basse-Terre', blurb: "Bananeraies, rivières et forte pluviométrie : à Capesterre-Belle-Eau, tout pousse très vite. Palmiers, grands arbres et haies demandent des passages réguliers, surtout avant la saison cyclonique.", focus: ['Palmiers', 'Grands arbres', 'Entretien régulier'], near: ['goyave', 'trois-rivieres'] },
  { slug: 'trois-rivieres', name: 'Trois-Rivières', island: 'Basse-Terre', blurb: "Jardins luxuriants sur les pentes du sud de la Basse-Terre : on intervient sur terrain incliné, avec cordes et matériel adapté, pour l'élagage, l'abattage et le débroussaillage.", focus: ['Terrains en pente', 'Élagage', 'Débroussaillage'], near: ['capesterre-belle-eau', 'gourbeyre', 'vieux-fort'] },
  { slug: 'gourbeyre', name: 'Gourbeyre', island: 'Basse-Terre', blurb: "Sur les hauteurs humides proches de Basse-Terre, la végétation reprend vite ses droits. Débroussaillage, taille et élagage des arbres au-dessus des maisons et des routes d'accès.", focus: ['Débroussaillage', 'Élagage', 'Accès dégagés'], near: ['basse-terre', 'trois-rivieres', 'saint-claude'] },
  { slug: 'basse-terre', name: 'Basse-Terre', island: 'Basse-Terre', blurb: "Chef-lieu en pente, grands arbres anciens et jardins en terrasses : on y réalise des élagages délicats et des démontages par rétention quand l'espace est contraint.", focus: ['Démontage', 'Grands arbres anciens', 'Élagage'], near: ['saint-claude', 'gourbeyre', 'baillif'] },
  { slug: 'saint-claude', name: 'Saint-Claude', island: 'Basse-Terre', blurb: "Sous la Soufrière, climat frais et très humide : les arbres y deviennent imposants. Élagage en hauteur, allègement des couronnes et abattage des sujets dangereux.", focus: ['Élagage en hauteur', 'Abattage', 'Allègement'], near: ['basse-terre', 'gourbeyre', 'baillif'] },
  { slug: 'baillif', name: 'Baillif', island: 'Basse-Terre', blurb: "Sur la côte sous le vent, arbres fruitiers et terrains pentus : taille des manguiers, débroussaillage et entretien des jardins jusqu'aux limites de propriété.", focus: ['Arbres fruitiers', 'Débroussaillage', 'Entretien'], near: ['basse-terre', 'vieux-habitants', 'saint-claude'] },
  { slug: 'vieux-habitants', name: 'Vieux-Habitants', island: 'Basse-Terre', blurb: "Vallées et pentes de la côte sous le vent : on intervient sur des terrains difficiles d'accès pour l'élagage, l'abattage et le débroussaillage, avec évacuation des déchets verts.", focus: ['Terrains difficiles', 'Abattage', 'Évacuation'], near: ['baillif', 'bouillante'] },
  { slug: 'bouillante', name: 'Bouillante', island: 'Basse-Terre', blurb: "Villas avec vue mer et végétation dense : à Bouillante, on dégage les vues, on sécurise les arbres au-dessus des maisons et on entretient les terrains en pente.", focus: ['Dégagement de vue', 'Élagage', 'Terrains en pente'], near: ['vieux-habitants', 'pointe-noire'] },
  { slug: 'pointe-noire', name: 'Pointe-Noire', island: 'Basse-Terre', blurb: "Forêt dense et accès pentus au nord de la côte sous le vent : élagage de grands arbres, abattage contrôlé et débitage du bois sur place.", focus: ['Grands arbres', 'Abattage contrôlé', 'Bûcheronnage'], near: ['bouillante', 'deshaies'] },
  { slug: 'deshaies', name: 'Deshaies', island: 'Basse-Terre', blurb: "Villas nichées dans la végétation : à Deshaies, les grands arbres surplombent souvent toitures et piscines. Élagage, démontage et entretien régulier des jardins tropicaux.", focus: ['Villas et piscines', 'Démontage', 'Entretien'], near: ['pointe-noire', 'sainte-rose'] },
  { slug: 'sainte-rose', name: 'Sainte-Rose', island: 'Basse-Terre', blurb: "Au nord de la Basse-Terre, grands terrains, champs de canne et littoral : débroussaillage de parcelles, tonte et élagage des arbres en bordure de route.", focus: ['Grands terrains', 'Débroussaillage', 'Élagage'], near: ['deshaies', 'lamentin'] },
  { slug: 'vieux-fort', name: 'Vieux-Fort', island: 'Basse-Terre', blurb: "À la pointe sud, face aux Saintes, les jardins sont exposés au vent. Allègement des arbres, taille des haies brise-vent et entretien des terrains.", focus: ['Allègement', 'Haies brise-vent', 'Entretien'], near: ['trois-rivieres', 'gourbeyre'] },
];

export const communeBySlug = Object.fromEntries(communes.map((c) => [c.slug, c]));

/** Avis PROVISOIRES (factices) : à remplacer par les vrais avis Google avant la mise en ligne publique. */
export const reviews = [
  { name: 'Sandrine L.', commune: 'Le Gosier', service: 'Élagage de cocotiers', rating: 5, when: 'il y a 2 semaines', text: "Trois cocotiers au-dessus de la piscine, palmes sèches et noix retirées en une matinée. Équipe ponctuelle, très pro, et tout était nettoyé en partant. Je recommande sans hésiter." },
  { name: 'Jean-Marc D.', commune: 'Baie-Mahault', service: 'Entretien espaces verts', rating: 5, when: 'il y a 1 mois', text: "On leur a confié l'entretien des abords de nos locaux à Jarry. Passages réguliers, haies impeccables, et toujours joignables. Exactement ce qu'on cherchait." },
  { name: 'Murielle T.', commune: 'Petit-Bourg', service: 'Débroussaillage', rating: 5, when: 'il y a 3 semaines', text: "Mon terrain était envahi depuis deux ans. Devis reçu le jour même, intervention la semaine suivante : le terrain est méconnaissable. Merci !" },
  { name: 'Patrick R.', commune: 'Sainte-Anne', service: 'Abattage', rating: 5, when: 'il y a 2 mois', text: "Un arbre penché vers la maison après la dernière tempête. Ils l'ont démonté morceau par morceau sans toucher à la toiture. Travail très propre et sécurisé." },
  { name: 'Nadège B.', commune: 'Les Abymes', service: 'Taille de haies', rating: 5, when: 'il y a 1 semaine', text: "Haie de ficus de 25 mètres remise au carré. Réponse rapide sur WhatsApp, prix clair, résultat nickel." },
  { name: 'Christophe M.', commune: 'Saint-Claude', service: 'Élagage', rating: 5, when: 'il y a 5 semaines', text: "Grand manguier qui touchait la ligne électrique : intervention organisée et sécurisée, équipe calme et efficace. On sent l'expérience." },
  { name: 'Laetitia G.', commune: 'Le Moule', service: 'Urgence après tempête', rating: 5, when: 'il y a 3 mois', text: "Arbre tombé en travers de l'allée un dimanche matin. Ils sont venus dans la journée. Un vrai soulagement." },
  { name: 'Résidence Les Alizés', commune: 'Saint-François', service: 'Contrat d\'entretien', rating: 4, when: 'il y a 2 mois', text: "Prestataire fiable pour notre résidence : tonte, haies et cocotiers sont suivis toute l'année. Communication efficace avec le syndic." },
];

export const rating = { value: '4,9', count: 'Avis clients' };

export const faq = [
  { q: 'Le devis est-il vraiment gratuit ?', a: "Oui. Le devis est gratuit et sans engagement. Envoyez votre demande (avec des photos si possible) : on vous répond en moins de 4 h pendant nos horaires d'ouverture, et on se déplace si une visite est nécessaire." },
  { q: 'Intervenez-vous partout en Guadeloupe ?', a: "Oui, sur toute la Guadeloupe continentale : les 10 communes de Grande-Terre et les 16 communes de Basse-Terre, des Abymes à Vieux-Fort, de Saint-François à Deshaies. Nous n'intervenons pas sur les îles du sud (Marie-Galante, Les Saintes, La Désirade)." },
  { q: 'Quand faut-il élaguer un cocotier ?', a: "Une à deux fois par an selon l'arbre. L'idéal est de le faire avant la saison cyclonique (de juin à novembre) : on retire les palmes sèches, les noix et les régimes qui pourraient tomber ou être projetés par le vent." },
  { q: 'Faut-il une autorisation pour abattre un arbre ?', a: "Sur un terrain privé, en général non. Mais certains arbres sont protégés (espace boisé classé au PLU, site classé, cœur du Parc national) et une déclaration en mairie peut être nécessaire. Près d'une ligne électrique, l'intervention se coordonne avec le gestionnaire du réseau. On vous conseille au moment du devis." },
  { q: 'Que deviennent les branches et les déchets verts ?', a: "On s'en occupe : broyage sur place (le broyat peut servir de paillage pour votre jardin) ou évacuation vers une filière de déchets verts. Le chantier est rendu propre." },
  { q: 'Intervenez-vous en urgence ?', a: "Oui, 7 jours sur 7 pour les situations dangereuses : arbre tombé, branche menaçant une toiture, accès bloqué après un coup de vent ou un cyclone. Appelez directement le 0690 52 77 40." },
  { q: 'Travaillez-vous pour les professionnels ?', a: "Oui : syndics et copropriétés, hôtels et résidences de tourisme, entreprises, commerces et collectivités. On propose des contrats d'entretien avec des passages planifiés et un interlocuteur unique." },
  { q: 'Combien coûte un élagage ?', a: "Le prix dépend de la hauteur et de l'essence de l'arbre, de l'accès, du volume de déchets et du matériel nécessaire (cordes, nacelle). Avec quelques photos, on peut souvent chiffrer à distance, rapidement et gratuitement." },
];
