# Déploiement statique de la landing FootLumen

Ce guide décrit le déploiement de la landing `web/` sur un VPS sans toucher à l'application principale Soccer Pronos. Le site est buildé en statique avec Vite puis servi par Nginx depuis `/var/www/footlumen`.

La landing ne lance pas l'application Python, ne modifie pas les crons, ne touche pas aux modèles, à la DB ou au bot Discord, et ne contient pas de secret. Les variables `VITE_*` sont publiques et intégrées au build frontend.

## Architecture VPS

```txt
/opt/footlumen-landing
  web/                         # source de la landing
  scripts/deploy_web_static.sh # script de build + sync statique
  deploy/nginx/                # exemples de configuration

/var/www/footlumen         # build statique servi par Nginx
/var/www/footlumen.backups # backups automatiques des anciens builds
```

L'application principale peut rester dans son dossier existant avec ses services, crons et modèles. Le déploiement web utilise uniquement le repo landing et la cible `/var/www/footlumen`.

Si le VPS utilise déjà `/var/www/soccer-pronos`, il est possible de continuer temporairement avec `WWW_DIR=/var/www/soccer-pronos`. La cible recommandée pour les nouveaux déploiements est `/var/www/footlumen`.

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
sudo mkdir -p /var/www/footlumen /var/www/footlumen.backups
sudo chown -R "$USER":www-data /var/www/footlumen /var/www/footlumen.backups
sudo chmod -R 775 /var/www/footlumen /var/www/footlumen.backups
```

## Variables d'environnement

Créer le fichier `/opt/footlumen-landing/web/.env` à partir de `web/.env.example` :

```bash
cd /opt/footlumen-landing/web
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
VITE_ANALYTICS_ENABLED=false
VITE_PLAUSIBLE_DOMAIN=footlumen.com
```

Important : `VITE_STRIPE_COMPETITION_URL` n'est pas utilisé par la landing actuelle. L'offre Compétition unique ouvre une modale et utilise une URL Stripe dédiée par championnat.

Ne pas stocker de clé secrète Stripe dans `.env`. Les liens Stripe Checkout publics suffisent pour cette landing.

## Build local ou build VPS

Build depuis le VPS :

```bash
cd /opt/footlumen-landing/web
npm ci
npm run build
npm run check:seo
```

La sortie est générée dans :

```txt
/opt/footlumen-landing/web/dist
```

Build local possible :

```bash
cd web
npm ci
npm run build
rsync -a --delete dist/ user@example.com:/var/www/footlumen/
```

## Déploiement avec le script

Depuis la racine du repo sur le VPS :

```bash
cd /opt/footlumen-landing
bash scripts/deploy_web_static.sh
```

Le script :

- installe les dépendances frontend avec `npm ci` si `package-lock.json` existe, sinon `npm install` ;
- lance `npm run build` ;
- sauvegarde l'ancien contenu de `/var/www/footlumen` dans `/var/www/footlumen.backups/<timestamp>` ;
- synchronise `web/dist/` vers `/var/www/footlumen` avec `rsync --delete` ;
- ne relance pas l'app Python ;
- ne modifie pas les crons ;
- ne redémarre pas Nginx automatiquement.

Chemins personnalisables :

```bash
APP_DIR=/opt/footlumen-landing WWW_DIR=/var/www/footlumen bash scripts/deploy_web_static.sh
```

## Configuration Nginx

Copier l'exemple :

```bash
sudo cp /opt/footlumen-landing/deploy/nginx/footlumen.conf.example /etc/nginx/sites-available/footlumen
sudo nano /etc/nginx/sites-available/footlumen
```

Remplacer :

```nginx
server_name footlumen.com www.footlumen.com;
```

par le domaine final.

Activer le site :

```bash
sudo ln -s /etc/nginx/sites-available/footlumen /etc/nginx/sites-enabled/footlumen
sudo nginx -t
sudo systemctl reload nginx
```

Cette configuration sert uniquement des fichiers statiques. Elle ne contient aucun `proxy_pass` vers l'application Python.

## HTTPS Let's Encrypt

Après avoir pointé les DNS du domaine vers l'IP du VPS :

```bash
sudo certbot --nginx -d footlumen.com -d www.footlumen.com
```

Vérifier le renouvellement automatique :

```bash
sudo certbot renew --dry-run
```

## Vérifications de production

Headers HTTP :

```bash
curl -I https://footlumen.com
curl -I https://footlumen.com/sitemap.xml
curl -I https://footlumen.com/offres
curl -I https://footlumen.com/conditions
```

Pour tester le cache des assets, utiliser un vrai fichier généré dans `/var/www/footlumen/assets/`.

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
- vérifier les pages légales, business, glossaire et blog ;
- vérifier qu'aucune URL sensible ou clé secrète n'est visible dans le repo.

Le sitemap final est généré par le build dans `web/dist/sitemap.xml`.

## Search Console

Après la mise en ligne HTTPS, suivre la checklist dédiée :

```txt
docs/search_console.md
```

Elle couvre la propriété domaine `footlumen.com`, la vérification DNS, la soumission du sitemap, les premières demandes d'indexation et Bing Webmaster Tools.

## Logs

Logs du site Nginx :

```bash
sudo tail -f /var/log/nginx/footlumen.access.log
sudo tail -f /var/log/nginx/footlumen.error.log
```

Logs globaux Nginx si besoin :

```bash
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## Rollback

Lister les backups :

```bash
ls -lah /var/www/footlumen.backups
```

Restaurer un backup :

```bash
sudo rsync -a --delete /var/www/footlumen.backups/20260607-153000/ /var/www/footlumen/
sudo nginx -t
sudo systemctl reload nginx
```

Adapter le timestamp au backup à restaurer.

## Mise à jour du site

Procédure standard :

```bash
cd /opt/footlumen-landing
git pull
bash scripts/deploy_web_static.sh
sudo nginx -t
sudo systemctl reload nginx
```

Si seules les variables `.env` changent, relancer quand même le build : les variables `VITE_*` sont intégrées au bundle au moment de `npm run build`.
