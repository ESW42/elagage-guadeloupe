# Site élagage & entretien de terrain — Guadeloupe

Astro 7 (statique) + une fonction Vercel pour le formulaire de devis (envoi sur Telegram).
Cocotier 3D en three.js, animations GSAP + Lenis, polices auto-hébergées (Apfel Grotezk + Geist).

## Lancer en local

```bash
npm install
npm run dev
```

## Mise en ligne (Vercel)

1. Importer ce dépôt GitHub dans Vercel (le framework Astro est détecté tout seul).
2. **Settings → Environment Variables** :
   - `TELEGRAM_BOT_TOKEN` : le jeton donné par @BotFather.
   - `TELEGRAM_CHAT_ID` : l'identifiant du chat qui reçoit les devis (voir plus bas).
   - `SITE_URL` : l'URL définitive, sans slash final (ex. `https://www.mon-domaine.fr`).
3. Redéployer après avoir ajouté les variables.

### Trouver le `TELEGRAM_CHAT_ID`

1. Envoyer un message quelconque au bot (ou l'ajouter à un groupe et y écrire).
2. Ouvrir `https://api.telegram.org/bot<VOTRE_TOKEN>/getUpdates` dans le navigateur.
3. Recopier la valeur `"chat":{"id": ... }` (négative pour un groupe).

Ne jamais mettre le token dans le code : uniquement dans les variables Vercel.

## À personnaliser avant le lancement

Tout est centralisé dans `src/data/site.ts` :

- `brand.name` / `brand.legalName` : nom provisoire « Canopée ».
- `brand.email` : vide = masqué partout ; le renseigner l'affiche automatiquement.
- `reviews` : **avis provisoires (fictifs)**. À remplacer par de vrais avis Google avant la mise en ligne publique
  (les faux avis sont interdits en France — article L121-4 du Code de la consommation).
- Pages `mentions-legales` et `confidentialite` : compléter les champs `[à compléter]` (SIRET, adresse, responsable).

Services : `src/data/services.ts`. Communes : `src/data/site.ts` (`communes`).
