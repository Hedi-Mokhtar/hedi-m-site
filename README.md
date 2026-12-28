# Hedi Mokhtar Consulting

Site d’offre de refonte et portfolio, en Astro et TypeScript. Le projet se trouve dans `projets/refonte-web` et peut être ouvert dans une session Codex dédiée.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Astro produit les pages publiques dans `dist/`. Les textes de l’offre se trouvent dans `src/data/site.ts` et les études de cas dans `src/data/projects.ts`. Ajouter une entrée crée une page projet et l’affiche dans le portfolio.

## Qualité et revue

Utiliser Node.js 26 et Python 3 pour reproduire les contrôles de la CI.

1. Créer une branche et ouvrir une pull request vers `main`.
2. Lancer `npm ci --ignore-scripts` puis `npm run check`. GitHub Actions relance ces commandes sur les pull requests et sur `main`. Le contrôle compile le site et vérifie les liens internes, les ancres et les ressources locales.
3. Relire le rendu sur mobile et ordinateur, et vérifier les parcours modifiés sur l’aperçu Cloudflare Pages.
4. Fusionner après validation. Cloudflare Pages déploie `main` vers [hedim.fr](https://hedim.fr/). Vérifier en production les pages touchées.

## Mise en ligne

Configurer un hébergement statique à la racine d’un domaine avec `npm run build` et `dist/` comme répertoire de sortie. Dans la configuration de build, renseigner `SITE_URL` avec l’URL publique pour générer les URL canoniques. Renseigner `PUBLIC_CONTACT_EMAIL` pour activer le lien e-mail. En l’absence d’adresse, le lien pointe vers le profil LinkedIn.

Avant publication, valider la photo du club utilisée dans l’aperçu local, le contenu de l’étude de cas et le moyen de contact. Mobile Team pourra être ajouté lorsque son contenu public aura été validé.
