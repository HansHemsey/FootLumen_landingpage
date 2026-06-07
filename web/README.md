# Soccer Pronos Web Landing

Landing page statique pour présenter Soccer Pronos et rediriger vers Discord ou les abonnements Stripe existants.

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react

## Configuration

Créer un fichier `.env` à partir de `.env.example` :

```env
VITE_STRIPE_COMPETITION_URL=https://example.com/stripe-competition
VITE_STRIPE_ALL_ACCESS_URL=https://example.com/stripe-all-access
VITE_DISCORD_INVITE_URL=https://discord.gg/example
```

## Commandes

```bash
npm install
npm run build
npm run preview
npm run lint:copy
```

## Déploiement VPS

Servir le dossier `dist/` avec Nginx ou Caddy.

Nginx :

```nginx
root /var/www/soccer-pronos/dist;
index index.html;
location / {
  try_files $uri $uri/ /index.html;
}
```

Caddy :

```caddyfile
root * /var/www/soccer-pronos/dist
try_files {path} /index.html
file_server
```

## Vérifications avant production

- Build Vite sans erreur.
- Responsive mobile, tablette et desktop.
- Navigation clavier et focus visibles.
- Liens Stripe et Discord configurés via variables d’environnement.
- Pages légales accessibles depuis le footer.
- Rappels de prudence et +18 visibles.
