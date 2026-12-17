# Direction artistique — Aux Délices De La Place

## Présentation

Ce document présente les choix visuels du site de la boulangerie-pâtisserie **Aux Délices De La Place**, située à Aulnay-sous-Bois. Il sert de repère pour faire évoluer le site tout en gardant une identité chaleureuse, lisible et cohérente.

L’ambiance s’inspire du lieu et de ses produits : une base crème évoque la farine et les fournils, tandis que des tons bruns rappellent le pain doré et le bois. Le résultat doit rester accueillant et mettre les produits au premier plan.

## Palette de couleurs

| Couleur | Code | Utilisation |
|---|---|---|
| Crème | `#F2EBDD` | Fond principal, cartes et surfaces claires |
| Noir | `#151515` | Texte, titres, en-tête et pied de page |
| Marron sapin | `#76513B` | Liens, accents et détails |
| Marron chêne | `#A4774F` | Boutons, séparateurs et éléments secondaires |

Les variables CSS correspondantes sont définies dans `src/index.css` : `--creme`, `--noir`, `--sapin` et `--chene`.

### Équilibre visuel

À titre de repère, la composition peut s’appuyer sur environ **45 % de crème**, **25 % de noir**, **20 % de marron chêne** et **10 % de marron sapin**. Ces proportions ne sont pas une règle stricte : le fond crème doit rester dominant, et les bruns doivent guider le regard sans concurrencer les photos.

## Lisibilité et contrastes

Pour le texte courant, viser un contraste d’au moins **4,5:1**. Pour les grands textes et les composants d’interface, le seuil courant est **3:1** (WCAG AA).

| Texte | Fond | Contraste approximatif | Usage conseillé |
|---|---|---:|---|
| Noir | Crème | 15,39:1 | Texte courant et titres |
| Marron sapin | Crème | 5,88:1 | Liens et petits accents |
| Noir | Marron chêne | 4,63:1 | Texte courant sur bouton ou bandeau |
| Crème | Marron sapin | 5,88:1 | Texte courant sur fond foncé |
| Crème | Marron chêne | 3,32:1 | Grand texte et éléments d’interface |
| Noir | Marron sapin | 2,62:1 | À éviter pour le texte |

Éviter le petit texte crème sur marron chêne et les associations de deux bruns qui se distinguent peu. Ne pas s’appuyer uniquement sur la couleur pour communiquer un état : les filtres doivent aussi indiquer clairement leur sélection.

## Catalogue des produits

Le catalogue doit permettre de parcourir rapidement l’offre de la boulangerie. Une catégorie correspond à une famille familière : **Pains et viennoiseries**, **Sandwichs**, **Snacks**, **Boissons** et **Desserts**.

- Présenter les produits dans des cartes aérées, avec une photo, un nom et un prix lorsqu’il est confirmé.
- Garder les filtres de catégories faciles à repérer et à utiliser sur ordinateur comme sur téléphone.
- Afficher les informations sur les allergènes de façon explicite. Lorsque l’information est à demander en boutique, le préciser sur la carte.
- Utiliser des photos cohérentes et lumineuses, qui montrent le produit sans décor chargé.
- Réserver les effets de survol aux liens et commandes interactives ; ils ne doivent pas être nécessaires pour comprendre la page.

Le catalogue actuel est construit dans `src/components/catalogue.jsx`. Les catégories, produits, prix et images associées sont définis dans `src/products/products.js`. Les styles se trouvent dans `src/style/products.css`.

## Typographie et mise en page

- Privilégier des titres expressifs mais faciles à lire, avec une hiérarchie régulière entre titre de page, section et carte.
- Garder des lignes de texte courtes et un espacement généreux entre les sections.
- Utiliser une grille de cartes souple qui s’adapte à la largeur de l’écran.
- Vérifier que les boutons, filtres et liens ont un état de focus visible au clavier.
- Pour l’arabe, conserver la mise en page de droite à gauche.

## Langues

Le site propose **17 langues**, sélectionnées depuis la navigation. Les textes de l’interface sont stockés dans `src/json langues/`. Les noms de produits disposent aussi d’une localisation dédiée dans `src/products/productTranslations.js`.

Lorsqu’une fonctionnalité ou une catégorie change, garder les mêmes clés dans les fichiers de traduction. Vérifier les libellés, les noms de produits et l’affichage en arabe dans les langues concernées.

## Repères techniques

Le site utilise **React**, **Vite** et du **CSS**. Les sections et pages sont regroupées dans `src/components/`, les images dans `src/photos/`, et les textes traduits dans `src/json langues/`. Les couleurs globales sont partagées depuis `src/index.css`.

Le site est conçu pour présenter la boulangerie, ses produits, ses services, ses horaires et ses coordonnées. Les prix affichés doivent être validés par la boulangerie avant publication.

## À retenir

**Crème pour accueillir, noir pour structurer, bruns pour guider le regard, photos pour donner envie.** Toute évolution visuelle doit préserver la lisibilité, fonctionner sur mobile et garder les produits au centre de l’expérience.
