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

Pour le catalogue 

# Catalogue de la boulangerie (inspiré de McDonald’s)

Guide pour créer un catalogue de produits dans un projet **React + Vite**, avec la palette **noir / crème / vert émeraude vieilli**.

---

## 1. Ce qui fait ce type de catalogue

En observant le site McDonald’s, on retrouve cinq principes :

- **Un menu par catégories claires** : burgers, poulet, végétarien, poisson, sans gluten, snacks et sauces, salades, boissons, desserts, petit-déjeuner. Une catégorie correspond à une intention du client.
- **Une grille de produits très visuelle** : une photo, un nom, peu de texte.
- **Des badges** pour mettre en avant certains produits (« Nouveau », « Limited Time Only »).
- **Une fiche détail** au clic : description, composition, allergènes.
- **Les variantes** (par exemple sans gluten) sont traitées comme des produits ou des catégories à part.

### Catégories adaptées à la boulangerie

Viennoiseries · Pains · Sandwichs · Pâtisseries · Boissons

Badges possibles : **Nouveau**, **Best-seller**, **Du jour**.
Catégories à ajouter plus tard : « Petit-déjeuner », « Sans gluten ».

---

## 2. Palette de couleurs

L’émeraude « vieille de 25 ans » est interprétée comme un **émeraude vieilli** : moins vif que l’émeraude classique (`#50C878`), plus sombre et légèrement grisé.

| Variable | Code | Rôle |
|---|---|---|
| `--noir` | `#1c1c1c` | Texte, titres |
| `--creme` | `#f5f1e7` | Fond des pages |
| `--emeraude` | `#2e6b55` | Accents : onglet actif, badges, prix, boutons |
| `--emeraude-fonce` | `#245443` | Survol (hover) |

Le contraste entre `#2e6b55` et la crème est d’environ 5,5:1, ce qui respecte le niveau AA pour du texte normal.

Variantes possibles pour l’émeraude :
- plus clair : `#3b7a62`
- plus profond : `#1f5c47`

Si tu as un code exact, remplace simplement la valeur de `--emeraude`.

**Règle d’usage** : garder l’émeraude pour les éléments interactifs (onglets, badges, prix, boutons). Le noir sert au texte, la crème au fond.

---

## 3. Structure du projet

```
src/
  data/products.js
  components/ProductCard.jsx
  components/ProductModal.jsx
  pages/Catalogue.jsx
  pages/Catalogue.css
public/images/   ← tes photos (croissant.jpg, baguette.jpg…)
```

---

## 4. Les données (`src/data/products.js`)

Tous les produits sont dans un seul fichier : ajouter un produit revient à ajouter une ligne.

```js
export const categories = [
  { id: "viennoiseries", label: "Viennoiseries" },
  { id: "pains", label: "Pains" },
  { id: "sandwichs", label: "Sandwichs" },
  { id: "patisseries", label: "Pâtisseries" },
  { id: "boissons", label: "Boissons" },
];

export const products = [
  {
    id: 1,
    name: "Croissant",
    category: "viennoiseries",
    price: 1.2,
    image: "/images/croissant.jpg",
    description: "Croissant pur beurre, feuilleté et doré.",
    allergens: ["gluten", "lait", "œuf"],
    badge: "Best-seller",
  },
  {
    id: 2,
    name: "Baguette tradition",
    category: "pains",
    price: 1.3,
    image: "/images/baguette-tradition.jpg",
    description: "Farine de tradition française, croûte croustillante.",
    allergens: ["gluten"],
  },
  // ... ajoute tes autres produits
];
```

---

## 5. La page (`src/pages/Catalogue.jsx`)

```jsx
import { useState } from "react";
import { categories, products } from "../data/products";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import "./Catalogue.css";

export default function Catalogue() {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const list = products.filter(
    (p) =>
      (active === "all" || p.category === active) &&
      p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="catalogue">
      <h1>Notre carte</h1>

      <input
        className="search"
        type="search"
        placeholder="Rechercher un produit…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <nav className="tabs" aria-label="Catégories">
        <button
          className={active === "all" ? "tab active" : "tab"}
          onClick={() => setActive("all")}
        >
          Tout
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            className={active === c.id ? "tab active" : "tab"}
            onClick={() => setActive(c.id)}
          >
            {c.label}
          </button>
        ))}
      </nav>

      <section className="grid">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} onOpen={() => setSelected(p)} />
        ))}
        {list.length === 0 && <p>Aucun produit trouvé.</p>}
      </section>

      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  );
}
```

---

## 6. La carte produit (`src/components/ProductCard.jsx`)

```jsx
export default function ProductCard({ product, onOpen }) {
  return (
    <article
      className="card"
      onClick={onOpen}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onOpen()}
    >
      {product.badge && <span className="badge">{product.badge}</span>}
      <img src={product.image} alt={product.name} loading="lazy" />
      <h3>{product.name}</h3>
      <p className="price">{product.price.toFixed(2).replace(".", ",")} €</p>
    </article>
  );
}
```

---

## 7. La fiche détail (`src/components/ProductModal.jsx`)

```jsx
import { useEffect } from "react";

export default function ProductModal({ product, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
      >
        <button className="close" onClick={onClose} aria-label="Fermer">×</button>
        <img src={product.image} alt={product.name} />
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p><strong>Allergènes :</strong> {product.allergens.join(", ")}</p>
        <p className="price">{product.price.toFixed(2).replace(".", ",")} €</p>
      </div>
    </div>
  );
}
```

---

## 8. Le style (`src/pages/Catalogue.css`)

```css
:root {
  --noir: #1c1c1c;
  --creme: #f5f1e7;
  --emeraude: #2e6b55;
  --emeraude-fonce: #245443;
  /* surface des cartes : crème éclaircie, reste dans la palette */
  --surface: color-mix(in srgb, var(--creme) 55%, white);
}

.catalogue { background: var(--creme); color: var(--noir); padding: 2rem 1rem; }

.search {
  width: 100%; max-width: 400px; padding: .6rem 1rem; margin: 1rem 0;
  border: 1px solid var(--emeraude); border-radius: 999px;
  background: var(--surface); color: var(--noir);
}
.search:focus-visible { outline: 2px solid var(--emeraude); outline-offset: 2px; }

.tabs {
  display: flex; gap: .5rem; overflow-x: auto; position: sticky; top: 0;
  background: var(--creme); padding: .75rem 0; z-index: 5;
}
.tab {
  white-space: nowrap; padding: .5rem 1.1rem; border-radius: 999px;
  border: 1px solid var(--emeraude); background: transparent;
  color: var(--emeraude); cursor: pointer; transition: background .2s, color .2s;
}
.tab:hover { background: color-mix(in srgb, var(--emeraude) 12%, var(--creme)); }
.tab.active { background: var(--emeraude); color: var(--creme); }

.grid {
  display: grid; gap: 1.25rem; margin-top: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}
.card {
  position: relative; background: var(--surface); border-radius: 16px;
  padding: 1rem; text-align: center; cursor: pointer;
  border: 1px solid color-mix(in srgb, var(--noir) 10%, transparent);
  transition: transform .2s, box-shadow .2s;
}
.card:hover { transform: translateY(-4px); box-shadow: 0 8px 20px rgba(28, 28, 28, .15); }
.card:focus-visible { outline: 2px solid var(--emeraude); outline-offset: 2px; }
.card img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; }

.badge {
  position: absolute; top: .75rem; left: .75rem;
  background: var(--emeraude); color: var(--creme);
  font-size: .75rem; padding: .2rem .6rem; border-radius: 999px;
}
.price { color: var(--emeraude); font-weight: 700; }

.overlay {
  position: fixed; inset: 0; background: rgba(28, 28, 28, .6);
  display: grid; place-items: center; z-index: 20; padding: 1rem;
}
.modal {
  position: relative; background: var(--creme); color: var(--noir);
  border-radius: 20px; max-width: 440px; width: 100%; padding: 1.5rem;
}
.modal img { width: 100%; border-radius: 12px; }
.close {
  position: absolute; top: .5rem; right: .75rem; font-size: 1.8rem;
  background: none; border: 0; cursor: pointer; color: var(--noir);
}
```

---

## 9. Brancher la page (et corriger le bug `/catalogue.jsx`)

Le site actuel envoie les boutons « Voir plus » vers `/catalogue.jsx`, qui renvoie une erreur. Il faut une vraie route.

```bash
npm install react-router-dom
```

```jsx
// main.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Catalogue from "./pages/Catalogue";

<BrowserRouter>
  <Routes>
    <Route path="/" element={<App />} />
    <Route path="/catalogue" element={<Catalogue />} />
  </Routes>
</BrowserRouter>
```

Les boutons « Voir plus » doivent utiliser `<Link to="/catalogue">` (ou `/catalogue?cat=pains`), jamais `.jsx`.

**Déploiement sur Render (site statique)** : ajouter une règle de réécriture `/*` → `/index.html`, sinon un rechargement sur `/catalogue` donnera une erreur 404.

---

## 10. Points à ne pas oublier

- **Photos** : même format (carré, fond cohérent), compressées en WebP, moins de 150 Ko chacune. Éviter les fonds verts ou très colorés pour ne pas concurrencer l’accent émeraude.
- **Allergènes** : pour les denrées vendues non préemballées, l’information sur les 14 allergènes est obligatoire en France. La boulangerie doit valider la liste de chaque produit.
- **Prix** : n’afficher que les prix confirmés par la boulangerie.
- **Palette partagée** : déplacer les variables CSS dans `index.css` pour que tout le site utilise les mêmes couleurs.
- **Évolutions possibles** : filtres (sans gluten, végétarien), produit du jour, version sombre (fond `#1c1c1c`, texte crème), puis panier et click & collect si le commerce le souhaite.