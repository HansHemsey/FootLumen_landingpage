# Déploiement statique de la landing FootLumen

Ce guide décrit le déploiement de la landing `web/` sur un VPS sans toucher à l'application principale Soccer Pronos. Le site est buildé en statique avec Vite puis servi par Nginx depuis `/var/www/soccer-pronos`.

La landing ne lance pas l'application Python, ne modifie pas les crons, ne touche pas aux modèles, à la DB ou au bot Discord, et ne contient pas de secret. Les variables `VITE_*` sont publiques et intégrées au build frontend.

## Architecture VPS

```txt
/opt/soccer-pronos
  web/                         # source de la landing
  scripts/deploy_web_static.sh # script de build + sync statique
  deploy/nginx/                # exemples de configuration

/var/www/soccer-pronos         # build statique servi par Nginx
/var/www/soccer-pronos.backups # backups automatiques des anciens builds
```

L'application principale peut rester dans `/opt/soccer-pronos` avec ses services existants. Le déploiement web utilise uniquement le dossier `web/` et la cible `/var/www/soccer-pronos`.

## Prérequis VPS

Installer les paquets système nécessaires :

```bash
sudo apt update
sudo apt install -y nginx certbot python3-certbot-nginx rsync
```

Installer Node.js LTS et npm selon la méthode utilisée sur le VPS. Vérifier ensuite :

```bash
node --version
npm --version
nginx -v
rsync --version
```

Créer le dossier statique et donner les droits à l'utilisateur de déploiement, si nécessaire :

```bash
sudo mkdir -p /var/www/soccer-pronos
sudo chown -R "$USER":www-data /var/www/soccer-pronos
sudo chmod -R 775 /var/www/soccer-pronos
```

## Variables d'environnement

Créer le fichier `/opt/soccer-pronos/web/.env` à partir de `web/.env.example` :

```bash
cd /opt/soccer-pronos/web
cp .env.example .env
nano .env
```

Variables utilisées par le code actuel :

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
VITE_CONTACT_FORM_ENDPOINT=https://example.com/contact-form-endpoint
```

Important : `VITE_STRIPE_COMPETITION_URL` n'est pas utilisé par la landing actuelle. L'offre Compétition unique ouvre une modale et utilise une URL Stripe dédiée par championnat.

Ne pas stocker de clé secrète Stripe dans `.env`. Les liens Stripe Checkout publics suffisent pour cette landing.

## Build local ou build VPS

Build depuis le VPS :

```bash
cd /opt/soccer-pronos/web
npm ci
npm run build
```

La sortie est générée dans :

```txt
/opt/soccer-pronos/web/dist
```

Build local possible :

```bash
cd web
npm ci
npm run build
rsync -a --delete dist/ user@example.com:/var/www/soccer-pronos/
```

## Déploiement avec le script

Depuis la racine du repo sur le VPS :

```bash
cd /opt/soccer-pronos
bash scripts/deploy_web_static.sh
```

Le script :

- installe les dépendances frontend avec `npm ci` si `package-lock.json` existe, sinon `npm install` ;
- lance `npm run build` ;
- sauvegarde l'ancien contenu de `/var/www/soccer-pronos` dans `/var/www/soccer-pronos.backups/<timestamp>` ;
- synchronise `web/dist/` vers `/var/www/soccer-pronos` avec `rsync --delete` ;
- ne relance pas l'app Python ;
- ne modifie pas les crons ;
- ne redémarre pas Nginx automatiquement.

Chemins personnalisables :

```bash
APP_DIR=/opt/soccer-pronos WWW_DIR=/var/www/soccer-pronos bash scripts/deploy_web_static.sh
```

## Configuration Nginx

Copier l'exemple :

```bash
sudo cp /opt/soccer-pronos/deploy/nginx/soccer-pronos.conf.example /etc/nginx/sites-available/soccer-pronos
sudo nano /etc/nginx/sites-available/soccer-pronos
```

Remplacer :

```nginx
server_name example.com www.example.com;
```

par le domaine final.

Activer le site :

```bash
sudo ln -s /etc/nginx/sites-available/soccer-pronos /etc/nginx/sites-enabled/soccer-pronos
sudo nginx -t
sudo systemctl reload nginx
```

Cette configuration sert uniquement des fichiers statiques. Elle ne contient aucun `proxy_pass` vers l'application Python.

## HTTPS Let's Encrypt

Après avoir pointé les DNS du domaine vers l'IP du VPS :

```bash
sudo certbot --nginx -d example.com -d www.example.com
```

Vérifier le renouvellement automatique :

```bash
sudo certbot renew --dry-run
```

## Vérifications de production

Headers HTTP :

```bash
curl -I https://example.com
curl -I https://example.com/conditions
```

Pour tester le cache des assets, utiliser un vrai fichier généré dans `/var/www/soccer-pronos/assets/`.

Nginx :

```bash
sudo nginx -t
sudo systemctl status nginx
```

Tests manuels :

- ouvrir la home sur desktop, tablette et mobile ;
- vérifier les CTA Discord ;
- vérifier le CTA Stripe All Access ;
- vérifier la modale Compétition unique et chaque lien Stripe ;
- vérifier la popup bêta ;
- vérifier le formulaire de contact ;
- vérifier les pages légales ;
- vérifier qu'aucune URL sensible ou clé secrète n'est visible dans le repo.

Avant la mise en production finale, remplacer le domaine placeholder dans `web/public/sitemap.xml`.

## Logs

Logs du site Nginx :

```bash
sudo tail -f /var/log/nginx/soccer-pronos.access.log
sudo tail -f /var/log/nginx/soccer-pronos.error.log
```

Logs globaux Nginx si besoin :

```bash
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## Rollback

Lister les backups :

```bash
ls -lah /var/www/soccer-pronos.backups
```

Restaurer un backup :

```bash
sudo rsync -a --delete /var/www/soccer-pronos.backups/20260607-153000/ /var/www/soccer-pronos/
sudo nginx -t
sudo systemctl reload nginx
```

Adapter le timestamp au backup à restaurer.

## Mise à jour du site

Procédure standard :

```bash
cd /opt/soccer-pronos
git pull
bash scripts/deploy_web_static.sh
sudo nginx -t
sudo systemctl reload nginx
```

Si seules les variables `.env` changent, relancer quand même le build : les variables `VITE_*` sont intégrées au bundle au moment de `npm run build`.
