# Design – Palette de couleurs

Projet : site de boulangerie « Aux Délices De La Place »
Dernière mise à jour : 27/11/2026

## 1. Palette

| Nom | Code hex | RVB | Variable CSS |
|---|---|---|---|
| Blanc crémé | `#F2EBDD` | 242, 235, 221 | `--creme` |
| Noir noirâtre | `#151515` | 21, 21, 21 | `--noir` |
| Marron sapin | `#76513B` | 118, 81, 59 | `--sapin` |
| Marron chêne | `#A4774F` | 164, 119, 79 | `--chene` |

## 2. Répartition sur la page

| Couleur | Part | Rôle | Où l’utiliser |
|---|---|---|---|
| Blanc crémé | 45 % | Fond principal | Fond de page, cartes produits, zones de texte |
| Noir noirâtre | 25 % | Structure et texte | En-tête, pied de page, texte courant, titres |
| Marron chêne | 20 % | Couleur secondaire | Bandeaux de section, boutons, éléments décoratifs |
| Marron sapin | 10 % | Accent | Liens, survols, détails, petits éléments à mettre en avant |

Total : 100 %.

Un site équilibré suit cette répartition à l’œil : le crème domine, le noir donne la structure, et les deux marrons apportent la chaleur sans surcharger la page.

## 3. Contrastes (norme WCAG)

Seuils : **4,5** pour un texte normal (niveau AA), **3** pour un grand texte (à partir de 24 px, ou 19 px en gras) et les éléments d’interface.

| Combinaison | Ratio | Texte normal | Grand texte |
|---|---|---|---|
| Blanc crémé / Noir noirâtre | 15,39 | Oui | Oui |
| Blanc crémé / Marron sapin | 5,88 | Oui | Oui |
| Noir noirâtre / Marron chêne | 4,63 | Oui (de justesse) | Oui |
| Blanc crémé / Marron chêne | 3,32 | **Non** | Oui |
| Noir noirâtre / Marron sapin | 2,62 | **Non** | **Non** |
| Marron sapin / Marron chêne | 1,77 | **Non** | **Non** |

## 4. Associations texte / fond à retenir

| Fond | Couleur du texte | Verdict |
|---|---|---|
| Blanc crémé | Noir noirâtre | À utiliser partout |
| Blanc crémé | Marron sapin | Bon pour les liens et titres secondaires |
| Noir noirâtre | Blanc crémé | À utiliser partout |
| Marron sapin | Blanc crémé | Bon, y compris pour un petit texte |
| Marron chêne | Noir noirâtre | Correct, à réserver aux boutons et bandeaux |
| Marron chêne | Blanc crémé | Grands titres uniquement |

À éviter :
- Texte noir sur marron sapin.
- Marron sapin et marron chêne l’un sur l’autre (texte ou bordure) : ils se distinguent à peine.
- Petit texte crème sur marron chêne.

## 5. Code CSS

```css
:root {
  --creme: #F2EBDD; /* 45 % – fond principal */
  --noir:  #151515; /* 25 % – structure et texte */
  --chene: #A4774F; /* 20 % – secondaire */
  --sapin: #76513B; /* 10 % – accent */
}

body        { background: var(--creme); color: var(--noir); }
header,
footer      { background: var(--noir);  color: var(--creme); }
.section-alt{ background: var(--chene); color: var(--noir); }
a, .accent  { color: var(--sapin); }
.btn        { background: var(--chene); color: var(--noir); }
.btn:hover  { background: var(--sapin); color: var(--creme); }
```

## 6. Outil de test

Testeur de palette (hex + pourcentage, aperçu et contrastes) : https://claude.ai/artifact/6qPUkhcyHrKKHiBKuMjacg