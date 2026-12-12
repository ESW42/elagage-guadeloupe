# Audit complet — site Cime (élagage & paysage, Guadeloupe)

Date : 12 décembre 2026 · Site audité : https://elagage-guadeloupe.vercel.app

## 1. PageSpeed (site en ligne, après correctifs)

Mesures PageSpeed (moteur Lighthouse de Google), lancées sur le site en ligne via Ubersuggest :

| Indicateur | Ordinateur | Mobile | Seuil « bon » Google |
|---|---|---|---|
| First Contentful Paint | 0,43 s | 1,3 s | < 1,8 s |
| Largest Contentful Paint | 0,43 s | 2,1 s | < 2,5 s |
| Speed Index | 0,68 s | 1,6 s | < 3,4 s |
| Total Blocking Time | 0 ms | 0 ms | < 200 ms |
| Cumulative Layout Shift | **0** (avant : **0,638**) | 0,013 | < 0,1 |
| Time to Interactive | 0,43 s | 2,1 s | < 3,8 s |

Tous les indicateurs sont dans le vert. L'API PageSpeed de Google avait atteint son quota quotidien pendant l'audit : les notes /100 ci-dessous viennent de Lighthouse en local (même moteur), sur un serveur de test sans compression, donc légèrement pessimistes pour le mobile.

| Catégorie | Ordinateur | Mobile |
|---|---|---|
| Performance | 100 | 84 à 90 (local, sans compression) |
| Accessibilité | 100 | 100 |
| Bonnes pratiques | 100 | 100 |
| SEO | 100 | 100 |

Seule « opportunité » signalée : une redirection (~0,16 s ordinateur, ~0,6 s mobile). Elle vient de l'outil qui appelle l'adresse en `http://` avant d'être renvoyé en `https://` : un visiteur réel n'est pas concerné. Avec le nom de domaine définitif, configurer la version principale (avec ou sans `www`) dans Vercel pour éviter un saut de plus.

## 2. Bugs trouvés et corrigés

| # | Problème | Où | Cause | Correctif |
|---|---|---|---|---|
| 1 | **La page « saute » au chargement** (CLS 0,638) | Hero, écrans ≥ 1440 px | Le formulaire s'affichait d'abord avec ses 4 étapes ouvertes, puis se repliait en mode pas à pas une fois le JavaScript chargé, ce qui déplaçait tout le hero | Le mode pas à pas est posé dès le HTML : CLS 0 sur toutes les tailles d'écran |
| 2 | **À-coup en passant du hero à la section 3D** | Scroll accueil | Le cocotier 3D était construit d'un seul bloc (~0,3 à 0,5 s de gel) au moment où l'on commence à scroller | Construction découpée en petits blocs qui rendent la main au navigateur, matériaux plus légers (compilation plus rapide), canvas ajouté seulement une fois prêt, démarrage plus tôt (1,5 écran avant la section) |
| 3 | **Saut pendant le scroll** au tout début de la visite | Ordinateur | Le défilement doux (Lenis) démarrait ~1,5 s après le chargement et reprenait la main au milieu d'un geste de scroll | Lenis démarre immédiatement |
| 4 | Le bouton « Devis gratuit » du menu ne ramenait pas au formulaire | En-tête, ordinateur | Une option de Lenis annulait le scroll dès qu'on cliquait sur un lien | Option retirée : le bouton ramène au formulaire |
| 5 | Le menu « Services » ne s'ouvrait pas au clic | En-tête, ordinateur | Le survol ouvrait le menu, puis le clic le refermait aussitôt | Clic souris = ouvre ; clavier = bascule |
| 6 | Débordement horizontal à 320 px | Pages Débroussaillage et Dessouchage | Mot trop long dans un titre | Coupure des mots autorisée sur très petits écrans |
| 7 | Liens du pied de page trop petits au doigt (19 px) | Toutes les pages, mobile | — | Zone tactile portée à ~44 px |
| 8 | « h. » ou « 7 » seul en début de ligne | Titres (« moins de 4 h », « 7 j / 7 », téléphone) | Espaces sécables | Espaces insécables partout |
| 9 | Titres Google trop longs (jusqu'à 89 caractères) | 26 pages communes, accueil, réalisations | — | Ramenés sous ~62 caractères ; descriptions raccourcies |
| 10 | Section 3D longue à faire défiler | Accueil | 4,6 écrans de scroll | 4,2 écrans sur ordinateur, 3,4 sur mobile |

## 3. Changements demandés

- **Nom** : « Cime », le sommet de l'arbre, là où travaillent les élagueurs. Court, facile à retenir et à épeler, cohérent avec le métier. Aucun concurrent de ce nom trouvé en Guadeloupe. Le nom se change dans `src/data/site.ts`.
- **Logo** : mot-symbole « cime » dessiné d'après la police du site (Apfel Grotezk), où le point du « i » devient une feuille orange. Il est utilisé dans l'en-tête, en grand dans le pied de page et sur l'image de partage.
- **Favicon** : un « c » crème sur fond vert, avec la feuille orange qui pousse dans son ouverture. Il reste lisible même en 16 px. Une icône Apple et une image de partage (WhatsApp, Facebook) ont été refaites dans la même identité.
- **Bandeau orange défilant** : supprimé. À la place, un fin trait de coupe orange sur un filet, qui reprend la signature « ligne de coupe ».

## 4. Vérifications passées (après correctifs)

- 45 pages testées à 1440, 390 et 320 px de large : aucune erreur JavaScript, aucun lien interne cassé, un seul titre h1 par page, toutes les images ont un texte alternatif, tous les champs ont une étiquette.
- Aucun saut de mise en page (CLS 0) au chargement et pendant le scroll, sur ordinateur et sur mobile.
- Menu mobile : ouverture, fermeture avec Échap, le focus revient sur le bouton, la page ne défile pas derrière le menu.
- Navigation au clavier : lien d'évitement en premier, puis le logo et le menu, dans l'ordre logique.
- Formulaire : validation étape par étape. Barre mobile masquée dès qu'un formulaire est à l'écran. Version sans JavaScript : les 4 étapes s'affichent et l'envoi fonctionne.
- Animations réduites (réglage système) : pas de 3D ni de mouvement, version fixe avec photo et 4 étapes lisibles.

## 5. Recommandations restantes (non bloquantes)

1. **Avis clients fictifs** : à remplacer par de vrais avis Google avant de communiquer sur le site. Les faux avis sont interdits en France (article L121-4 du Code de la consommation).
2. **Mentions légales** : compléter SIRET, adresse et responsable de publication.
3. **Nom de domaine** : une fois acheté, l'ajouter dans Vercel, mettre à jour `SITE_URL`, puis déclarer le site dans Google Search Console et créer une fiche Google Business Profile au nom de « Cime ». C'est le levier n°1 du référencement local.
4. **Photos avant/après « arbre-maison » et « haie »** : la différence entre avant et après est peu visible. Elles gagneraient à être régénérées avec un contraste plus net.
5. **Test sur téléphone réel** : les mesures de fluidité 3D ont été faites sur une machine sans carte graphique. Sur un vrai téléphone, l'animation est bien plus légère. Un test rapide sur un Android d'entrée de gamme confirmerait.
