# SPS Site — site vitrine du club SPS

Site du club vélo SPS (Solo Plus Solo), en ligne sur **https://spscycling.fr** (domaine custom, fichier `public/CNAME`).
Ce site n'est pas l'app membres (SPS App, autre dépôt).

## Stack
- Vite + React + TypeScript, Tailwind, shadcn/ui, Vitest. Projet d'origine Lovable : son README est obsolète, ne pas s'y fier.
- Pas de backend. Le formulaire de contact envoie à Web3Forms (`src/components/ContactSection.tsx`, clé d'accès publique), qui transfère à contact@spscycling.fr. Supabase et Lovable ont été retirés le 19/12/2026.

## Commandes
- `npm install` puis `npm run dev` (port 8080)
- `npm test` (vitest), `npm run build`, `npm run lint`
- Gestionnaire : **npm uniquement** (`package-lock.json`). La CI fait `npm ci`.

## Déploiement
- Dépôt GitHub `xornone/spscycling`, branche `main`. Chaque push sur `main` déclenche `.github/workflows/deploy.yml` (build puis GitHub Pages).
- L'étape `cp dist/index.html dist/404.html` est indispensable pour le routage : ne pas la retirer.
- Ne pas éditer `dist/` à la main (généré, ignoré par git).

## Règles
- `.env` est ignoré par git. Ne pas le recommitter.
- Ne pas commit sans demande explicite.
- Les lockfiles bun ont été retirés : ne pas en recréer.
- `.claude/settings.json` bloque la lecture de `node_modules`, `dist` et des lockfiles pour économiser le contexte. Lever la règle si nécessaire.
