# Checklist Google Search Console FootLumen

Cette checklist couvre les actions hors code à effectuer après mise en ligne de `https://footlumen.com`.

## 1. Ajouter la propriété

Créer une propriété de type Domaine :

```txt
footlumen.com
```

Google fournira un enregistrement DNS `TXT` à ajouter chez le registrar, par exemple IONOS.

Après ajout du `TXT`, attendre la propagation DNS puis cliquer sur Vérifier dans Google Search Console.

## 2. Soumettre le sitemap

Après déploiement, vérifier que le sitemap répond :

```bash
curl -I https://footlumen.com/sitemap.xml
```

Dans Search Console :

```txt
Sitemaps -> Ajouter un sitemap -> https://footlumen.com/sitemap.xml
```

## 3. Demander l'indexation des pages prioritaires

Utiliser l'inspection d'URL pour ces pages :

```txt
https://footlumen.com/
https://footlumen.com/offres
https://footlumen.com/discord
https://footlumen.com/methodologie
https://footlumen.com/coupe-du-monde-2026
https://footlumen.com/glossaire
https://footlumen.com/blog
```

Vérifier que chaque page est accessible, indexable, et que le HTML contient du contenu visible.

## 4. Surveiller l'indexation

Surveiller chaque semaine au lancement :

- pages indexées ;
- pages découvertes mais non indexées ;
- erreurs 404 ;
- problèmes de sitemap ;
- pages avec canonical inattendu ;
- expérience mobile ;
- Core Web Vitals.

## 5. Surveiller les requêtes

Suivre les requêtes liées à :

- analyse football data ;
- analyse football probabiliste ;
- No Bet football ;
- Over/Under 2.5 ;
- probabilité 1X2 ;
- cote implicite ;
- Coupe du Monde 2026 analyse ;
- Discord football data.

Adapter les futures pages blog et glossaire selon les impressions, le CTR et les positions.

## 6. Bing Webmaster Tools

Créer un compte Bing Webmaster Tools puis importer la propriété depuis Google Search Console.

Vérifier ensuite :

```txt
https://footlumen.com/sitemap.xml
```

## 7. Vérifications après chaque déploiement

```bash
curl -I https://footlumen.com
curl -I https://footlumen.com/offres
curl -I https://footlumen.com/discord
curl -I https://footlumen.com/sitemap.xml
curl -I https://footlumen.com/404
```

Puis relancer une inspection URL sur les pages modifiées si le contenu SEO a changé.
