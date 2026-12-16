import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../useLanguage.js";
import { catalogueCategories, products } from "../products/products.js";

function Catalogue({ showPrompt = true }) {
  const { language, translate } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");
  const pendingScrollTarget = useRef(null);
  const displayTitleRef = useRef(null);
  const visibleCategories = catalogueCategories.filter(({ key }) =>
    activeCategory === "all" || key === activeCategory,
  );

  useEffect(() => {
    if (!pendingScrollTarget.current) return;

    const target = pendingScrollTarget.current === "all"
      ? displayTitleRef.current
      : document.getElementById(`catalogue-${pendingScrollTarget.current}`);
    pendingScrollTarget.current = null;

    target?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  }, [activeCategory]);

  function selectCategory(category) {
    if (category === activeCategory) {
      const target = category === "all"
        ? displayTitleRef.current
        : document.getElementById(`catalogue-${category}`);
      target?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
      return;
    }

    pendingScrollTarget.current = category;
    setActiveCategory(category);
  }

  return (
    <div
      className="catalogue-layout"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <aside
        className="catalogue-layout__sidebar"
        aria-label={translate("products.title")}
      >
        <h2 className="catalogue-sidebar__title">Catégories</h2>
        <div className="products__catalogue-filters" role="group" aria-label="Filtrer par catégorie">
          <button
            className="products__catalogue-filter"
            type="button"
            aria-pressed={activeCategory === "all"}
            onClick={() => selectCategory("all")}
          >
            {translate("products.allCategories")} ({products.length})
          </button>
          {catalogueCategories.map(({ key, title }) => (
            <button
              className="products__catalogue-filter"
              type="button"
              key={key}
              aria-pressed={activeCategory === key}
              onClick={() => selectCategory(key)}
            >
              {title} ({products.filter((product) => product.category === key).length})
            </button>
          ))}
        </div>
      </aside>

      <div className="catalogue-layout__content">
        <h2 className="catalogue-display-title" ref={displayTitleRef}>Affichage des produits</h2>
        {visibleCategories.map(({ key, title, image }) => {
          const categoryProducts = products.filter((product) => product.category === key);

          return (
            <section className="catalogue-category" id={`catalogue-${key}`} key={key} aria-labelledby={`category-${key}`}>
              <h2 className="catalogue-category__title" id={`category-${key}`}>{title}</h2>
              <div className="products__grid catalogue-layout__products" aria-live="polite">
                {categoryProducts.map((product) => (
                  <ProductCard key={product.id} product={product} image={image} />
                ))}
              </div>
            </section>
          );
        })}
        {showPrompt && (
          <div className="products__catalogue-cta">
            <p>{translate("products.cataloguePrompt")}</p>
            <a
              className="products__catalogue-link"
              href="#catalogue"
              onClick={() => selectCategory("all")}
            >
              <span>{translate("products.catalogueLink")}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductCard({ product, image }) {
  const [showAllergens, setShowAllergens] = useState(false);

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img className="product-card__image" src={image} alt={product.name} loading="lazy" />
      </div>
      <div className="product-card__content">
        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__price">
          {product.price ?? <span className="product-card__price-unknown">Demandé au vendeur</span>}
        </p>
        <button
          className="product-card__allergens"
          type="button"
          aria-expanded={showAllergens}
          onClick={() => setShowAllergens((visible) => !visible)}
        >
          {showAllergens ? "Masquer les allergènes" : "Voir les allergènes"}
        </button>
        {showAllergens && (
          <p className="product-card__allergen-note" role="status">
            Pour connaître les allergènes de ce produit, demandez au vendeur.
          </p>
        )}
      </div>
    </article>
  );
}

export default Catalogue;
