# Direction artistique — Aux Délices De La Place

## Présentation

Ce document décrit les choix visuels du site de la boulangerie-pâtisserie **Aux Délices De La Place**, située à Aulnay-sous-Bois. Il sert de repère pour faire évoluer le site en conservant une identité chaleureuse, lisible et cohérente.

L’ambiance s’inspire du lieu et de ses produits : le crème rappelle la farine et les fournils, tandis que les tons bruns évoquent le pain doré et le bois. Les photos mettent les produits au premier plan.

URL du site officiel : auxdelicesdelaplace.onrender.com
## Palette de base

| Couleur | Code | Utilisation |
|---|---|---|
| Crème | `#F2EBDD` | Fonds et surfaces claires |
| Noir | `#151515` | Texte, en-tête, navigation et pied de page |
| Marron sapin | `#76513B` | Liens et accents |
| Marron chêne | `#A4774F` | Boutons, séparateurs et accents secondaires |

Les variables globales `--creme`, `--noir`, `--sapin` et `--chene` sont définies dans `src/index.css`. Les couleurs sont utilisées pour structurer les sections et orienter le regard sans concurrencer les photos.

## Modes d’affichage

Le visiteur peut choisir entre trois modes depuis le contrôle **Apparence** dans la navigation :

- **Clair** : palette crème et brune par défaut.
- **Sombre** : fonds sombres et texte clair pour les sections qui utilisent normalement des surfaces claires.
- **Noir et blanc** : affichage monochrome avec contraste renforcé. Ce mode réduit la dépendance aux distinctions de couleur et peut aider certains visiteurs daltoniens.

Le choix est enregistré dans le stockage local du navigateur sous la clé `site-appearance` et reste appliqué lors d’une visite ultérieure. Sur ordinateur, le choix se fait avec une liste déroulante. Dans le menu mobile, il apparaît sous forme de boutons. Le mode monochrome est une aide de confort ; il ne remplace pas des libellés, des icônes ou des états clairement perceptibles.

## En-tête et navigation

L’en-tête noir présente le logo et le nom de la boulangerie, puis les liens de navigation et les contrôles d’apparence et de langue. Le titre reste proche du logo pour former une marque compacte.

- Sur grand écran, les liens restent sur une seule ligne et les contrôles sont compacts.
- Quand la navigation passe en menu mobile, les liens sont présentés sur deux colonnes.
- Les contrôles d’apparence et de langue occupent toute la largeur sous les liens.
- Le panneau de navigation reste limité à la hauteur disponible et peut défiler sur les petits écrans.
- Le sélecteur de langue affiche les **17 langues** sous forme de grille avec drapeaux et noms, plutôt que d’une longue liste verticale.

Les composants de l’en-tête et de la navigation sont dans `src/components/header.jsx` et `src/components/Navbar.jsx`. Leurs styles sont dans `src/style/header.css` et `src/style/navbar.css`.

## Lisibilité et accessibilité

Pour le texte courant, viser un contraste d’au moins **4,5:1**. Pour les grands textes et les composants d’interface, viser **3:1** (WCAG AA).

| Texte | Fond | Contraste approximatif | Usage conseillé |
|---|---|---:|---|
| Noir | Crème | 15,39:1 | Texte courant et titres |
| Marron sapin | Crème | 5,88:1 | Liens et petits accents |
| Noir | Marron chêne | 4,63:1 | Texte courant sur bouton ou bandeau |
| Crème | Marron sapin | 5,88:1 | Texte sur fond foncé |
| Crème | Marron chêne | 3,32:1 | Grand texte et éléments d’interface |
| Noir | Marron sapin | 2,62:1 | À éviter pour le texte |

Éviter le petit texte crème sur marron chêne et les associations de couleurs proches. Ne pas s’appuyer uniquement sur la couleur pour communiquer un état : les filtres et commandes doivent aussi indiquer leur sélection par leur libellé, leur forme ou leur état accessible. Les boutons, liens, sélecteurs et filtres doivent conserver un focus clavier visible. Respecter la mise en page de droite à gauche en arabe.

## Typographie et mise en page

- Garder une hiérarchie régulière entre titre de page, titre de section et titre de carte.
- Privilégier des lignes courtes et un espacement généreux entre les sections.
- Utiliser des grilles souples qui s’adaptent à la largeur de l’écran.
- Réserver les effets de survol aux éléments interactifs ; ils ne doivent pas être nécessaires pour comprendre la page.

## Catalogue des produits

Le catalogue organise l’offre par familles familières : **Pains et viennoiseries**, **Sandwichs**, **Snacks**, **Boissons** et **Desserts**.

- Présenter les produits dans des cartes aérées avec photo, nom et prix lorsqu’il est confirmé.
- Garder les filtres de catégories faciles à repérer et à utiliser sur ordinateur comme sur téléphone.
- Afficher explicitement les informations sur les allergènes. Si une information doit être demandée en boutique, le préciser sur la carte.
- Choisir des photos lumineuses qui montrent le produit sans décor chargé.

La page catalogue est construite dans `src/components/catalogue.jsx`. Les catégories, produits, prix et images sont définis dans `src/products/products.js`. Les styles se trouvent dans `src/style/products.css`.

## Langues

Le site propose **17 langues** depuis la navigation. Les textes de l’interface sont stockés dans `src/json langues/`. Les noms et détails des produits disposent d’une localisation dédiée dans `src/products/productTranslations.js`.

Lorsqu’une fonctionnalité ou une catégorie change, conserver les mêmes clés dans les fichiers de traduction et vérifier les libellés, les noms de produits ainsi que l’affichage en arabe.

## Repères techniques

Le site utilise **React**, **Vite** et du **CSS**. Les sections et pages sont regroupées dans `src/components/`, les images dans `src/photos/`, et les textes traduits dans `src/json langues/`. Les styles globaux et les modes d’affichage sont déclarés dans `src/index.css`.

Le site présente la boulangerie, ses produits, ses services, ses horaires et ses coordonnées. Les prix affichés doivent être validés par la boulangerie avant publication.

## À retenir

**Le crème accueille, le noir structure, les bruns guident le regard et les photos donnent envie.** Toute évolution visuelle doit préserver la lisibilité, s’adapter au téléphone et garder les produits au centre de l’expérience.
