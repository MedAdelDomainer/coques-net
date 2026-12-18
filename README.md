# Coques.net

Site d'affiliation Amazon.fr (tag `coquesnet-21`) : guides et sélections de coques de téléphone.
Astro (site statique) hébergé sur Cloudflare Pages.

## Structure

- `src/config.ts` : nom du site, e-mail, tag Amazon, mention d'affiliation.
- `src/data/catalog.ts` : marques, modèles de téléphones et types de coques. **Ajouter un modèle ici crée automatiquement sa page** `/coque-<slug>/`.
- `src/pages/guides/*.md` : guides d'achat (un fichier Markdown = un guide).
- `src/pages/` : accueil, marques, types, pages légales.

## Commandes

```
npm install
npm run dev      # aperçu local sur http://localhost:4321
npm run build    # génère le site dans dist/
```

## Déploiement sur Cloudflare Pages

1. Pousser ce dossier dans un dépôt GitHub (privé possible), par ex. `coques-net`.
2. Cloudflare › Workers & Pages › Créer › Pages › Connecter à Git › choisir le dépôt.
3. Réglages de build : framework **Astro**, commande `npm run build`, dossier de sortie `dist`.
4. Une fois déployé : onglet **Domaines personnalisés** › ajouter `coques.net` puis `www.coques.net`.
   - Si le DNS de coques.net est chez Cloudflare : les enregistrements sont créés automatiquement.
   - Sinon : ajouter le domaine à Cloudflare (offre gratuite) et changer les serveurs de noms chez le registrar.
5. Activer Cloudflare Web Analytics (sans cookie) si souhaité.

## Plus tard : Creators API Amazon

Les identifiants (ID client + secret) ne doivent jamais être dans le code :
les stocker en variables d'environnement chiffrées dans Cloudflare Pages (Paramètres › Variables).
