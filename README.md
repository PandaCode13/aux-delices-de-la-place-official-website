# Aux Délices De La Place

Site vitrine responsive de la boulangerie-pâtisserie Aux Délices De La Place, située à Aulnay-sous-Bois. Il présente l’établissement, ses produits, ses services, ses horaires et ses coordonnées.

**Site déployé (coté test) :** [test-portfolio-uzmj.onrender.com](https://test-portfolio-uzmj.onrender.com/)

## Fonctionnalités

- Sections d’accueil, histoire, services, produits, avis clients, informations pratiques, paiements, contact et pied de page.
- Interface disponible en 17 langues : arabe (`ar`), tchèque (`cs`), allemand (`de`), anglais (`en`), espagnol (`es`), français (`fr`), croate (`hr`), hongrois (`hu`), italien (`it`), néerlandais (`nl`), polonais (`pl`), portugais (`pt`), roumain (`ro`), russe (`ru`), slovaque (`sk`), turc (`tr`) et ukrainien (`uk`).
- Affichage de droite à gauche pour l’arabe.
- Formulaire de contact qui prépare un message dans Gmail. L’utilisateur doit ensuite envoyer le message depuis Gmail.
- Pré-rendu HTML au moment du build pour que le contenu principal soit présent dans le HTML sans exécution JavaScript.
- Métadonnées SEO, balises Open Graph et Twitter, URL canonique, sitemap et directives robots.

Le pré-rendu est généré en français. Après le chargement de JavaScript, l’application s’hydrate et applique la langue sélectionnée. Le sélecteur conserve la langue dans le paramètre d’URL `?lang=`, par exemple `/?lang=en`.

## Technologies

- React 19
- Vite 8
- JavaScript (ES modules et JSX)
- CSS

## Prérequis

- Node.js `20.19+` ou `22.12+`
- npm

## Installation et développement

Depuis la racine du dépôt :

```bash
npm ci
npm run dev
```

Vite affiche l’adresse locale à ouvrir dans le navigateur.

## Vérifications et build

```bash
npm run lint
npm run build
npm run preview
```

- `npm run lint` lance ESLint.
- `npm run build` compile le site dans `dist/`, puis exécute [`scripts/prerender.js`](./scripts/prerender.js) pour insérer le rendu React dans `dist/index.html`.
- `npm run preview` sert localement le build de production. Lancez d’abord `npm run build`.

Les images importées depuis `src/photos/` sont compilées par Vite dans `dist/assets/`. Le script de pré-rendu remplace également les chemins d’images de développement par ceux du build de production.

## Déploiement sur Render

Configurer le service Render comme site statique :

| Paramètre | Valeur |
| --- | --- |
| Répertoire racine | Racine du dépôt |
| Commande de build | `npm ci && npm run build` |
| Répertoire publié | `dist` |

Déployer la branche configurée pour le service. Après un changement des réglages de build ou du pré-rendu, relancer un déploiement avec effacement du cache de build si nécessaire.

## SEO et exploration du site

- `index.html` contient le titre, la description, les balises Open Graph/Twitter et l’URL canonique.
- [`public/robots.txt`](./public/robots.txt) autorise les robots déclarés, dont `ClaudeBot`, `Claude-User` et `Claude-SearchBot`.
- [`public/sitemap.xml`](./public/sitemap.xml) déclare l’URL principale du site.
- Le build pré-rend le contenu de la page dans le HTML publié.

Si le domaine du site change, mettre à jour l’URL canonique et les balises Open Graph/Twitter dans `index.html`, ainsi que les URL du sitemap et de la directive `Sitemap` dans `public/robots.txt`.

Les directives `robots.txt` autorisent l’exploration, mais ne garantissent pas l’indexation par un moteur ou l’accès si l’hébergeur bloque une requête.

## Organisation du projet

```text
public/                 Fichiers statiques publics, robots.txt et sitemap.xml
scripts/prerender.js    Pré-rendu HTML exécuté après le build Vite
src/components/         Sections et composants React
src/json langues/       Fichiers de traduction par langue
src/photos/             Images importées et compilées par Vite
src/style/              Feuilles de style
index.html              Document HTML et métadonnées SEO
```

`dist/` est généré par le build et ne doit pas être modifié manuellement.

## Ajouter ou modifier une traduction

1. Modifier la clé dans chacun des 17 fichiers de `src/json langues/`.
2. Conserver la même structure de clés entre les langues ; le français sert de langue de repli.
3. Vérifier les changements avec `npm run lint` et `npm run build`.

## Contact

Aux Délices De La Place  
3 place Jean Claude Abrioux  
93600 Aulnay-sous-Bois, France  
[douioubourges@gmail.com](mailto:douioubourges@gmail.com)

## Utiliser Docker

Construire l’image depuis la racine du dépôt :

```bash
docker build -t boulangerie .
```

Lancer le conteneur :

```bash
docker run --rm -p 8080:80 boulangerie
```

Le site est accessible sur [http://127.0.0.1:8080](http://127.0.0.1:8080). Le conteneur reste actif dans le terminal ; utilisez `Ctrl+C` pour l’arrêter.
