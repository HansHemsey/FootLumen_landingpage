# FootLumen Web Landing

Landing page statique pour présenter FootLumen, rejoindre le Discord gratuit et rediriger vers les abonnements Stripe existants.

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react

## Installation

```bash
cd web
npm install
```

## Variables d’environnement

Créer un fichier `.env` à partir de `.env.example`.

```env
VITE_STRIPE_ALL_ACCESS_URL=https://example.com/stripe-all-access
VITE_DISCORD_INVITE_URL=https://discord.gg/example
VITE_STRIPE_WORLD_CUP_2026_URL=https://example.com/stripe-world-cup-2026
VITE_STRIPE_LIGUE_1_URL=https://example.com/stripe-ligue-1
VITE_STRIPE_PREMIER_LEAGUE_URL=https://example.com/stripe-premier-league
VITE_STRIPE_LIGA_URL=https://example.com/stripe-liga
VITE_STRIPE_BUNDESLIGA_URL=https://example.com/stripe-bundesliga
VITE_STRIPE_SERIE_A_URL=https://example.com/stripe-serie-a
VITE_BETA_FORM_ENDPOINT=https://example.com/beta-form-endpoint
VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/xvznkwjl
```

Les liens sont lus dans `src/config/links.ts`. Si une variable est absente, les CTA reviennent vers `#pricing` ou `#discord`. L’offre Compétition unique ouvre une modale listant les compétitions couvertes, chaque bouton utilisant son URL Stripe dédiée.

`VITE_BETA_FORM_ENDPOINT` doit pointer vers un service formulaire public compatible `POST` JSON. Si la variable est vide, la popup bêta reste visible mais l’envoi est désactivé avec un message d’attente.

`VITE_CONTACT_FORM_ENDPOINT` alimente la page `/contact`. Si la variable est absente, le site utilise l’endpoint Formspree public configuré dans `src/config/links.ts`.

## Commandes

```bash
npm run build
npm run preview
npm run lint:copy
npm run check:seo
```

`npm run lint:copy` vérifie que le contenu public ne contient pas de formulations interdites autour de résultats ou de rentabilité.
`npm run check:seo` vérifie que le build statique contient du HTML pré-rendu, un canonical absolu, du JSON-LD et le sitemap final.

## Pages

- `/` : landing principale
- `/conditions` et `/terms` : conditions d’utilisation
- `/confidentialite` et `/privacy` : confidentialité
- `/jeu-responsable` et `/responsible-gambling` : jeu responsable
- `/mentions-legales` : mentions légales à compléter avant production
- `/contact` : formulaire de contact envoyé via Formspree

## SEO

Les balises principales sont dans `index.html`. Les pages React mettent aussi à jour le titre, la description, Open Graph, Twitter et canonical via `src/components/Seo.tsx`.

Fichiers publics :

- `public/favicon.svg`
- `public/favicon.ico`
- `public/og-image.png`
- `public/site.webmanifest`
- `public/brand/` : logos, symbole, bannières Discord et icônes FootLumen
- `public/robots.txt`
- `public/sitemap.xml`

Le fichier `sitemap.xml` est généré au build avec le domaine `https://footlumen.com`.

## Déploiement statique VPS

Le guide complet est disponible dans `../docs/web_deployment.md`.

La checklist Search Console est disponible dans `../docs/search_console.md`.

Builder le site depuis `web/`. Le build génère des routes HTML pré-rendues dans `dist/` :

```bash
npm run build
npm run check:seo
```

Servir le contenu de `dist/` depuis `/var/www/footlumen`.

Extrait Nginx :

```nginx
root /var/www/footlumen;
index index.html;

location / {
  try_files $uri $uri/ /index.html;
}
```

Un exemple prêt à adapter existe dans `../deploy/nginx/footlumen.conf.example`.

## Vérifications avant production

- Build Vite sans erreur.
- Responsive mobile, tablette et desktop.
- Navigation clavier et focus visibles.
- Liens Stripe et Discord configurés via variables d’environnement.
- Pages légales accessibles depuis le footer.
- Rappels de prudence et majorité visibles.
- Domaine final remplacé dans `public/sitemap.xml`.
