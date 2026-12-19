import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../useLanguage.js";
import { catalogueCategories, products } from "../products/products.js";
import {
  localizeProductDetails,
  localizeProductName,
} from "../products/productTranslations.js";

function Catalogue({ showPrompt = true }) {
  const { language, translate } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");
  const pendingScrollTarget = useRef(null);
  const displayTitleRef = useRef(null);

  const visibleCategories = catalogueCategories.filter(
    ({ key }) => activeCategory === "all" || key === activeCategory,
  );

  useEffect(() => {
    const hashPrefix = "#catalogue-";
    if (!window.location.hash.startsWith(hashPrefix)) return;

    const categoryFromHash = window.location.hash.slice(hashPrefix.length);
    if (!catalogueCategories.some(({ key }) => key === categoryFromHash)) return;

    const frame = window.requestAnimationFrame(() => {
      pendingScrollTarget.current = categoryFromHash;
      setActiveCategory(categoryFromHash);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const category = pendingScrollTarget.current
      ?? (activeCategory === "all" ? null : activeCategory);
    if (!category) return;

    pendingScrollTarget.current = null;
    const target = category === "all"
      ? displayTitleRef.current
      : document.getElementById(`catalogue-${category}`);

    target?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  }, [activeCategory]);

  function selectCategory(category) {
    if (category === activeCategory) return;
    pendingScrollTarget.current = category;
    setActiveCategory(category);
  }

  const resultAnnouncement = activeCategory === "all"
    ? `${products.length} ${translate("products.catalogue.productsCount")}`
    : `${products.filter((product) => product.category === activeCategory).length} ${translate(`products.catalogue.categories.${activeCategory}`)}`;

  return (
    <div className="catalogue-page" dir={language === "ar" ? "rtl" : "ltr"}>
      <header className="catalogue-header">
        <p className="catalogue-header__eyebrow">
          {translate("products.catalogue.categoriesHeading")}
        </p>
        <h1 className="catalogue-display-title" id="catalogue-page-title" ref={displayTitleRef}>
          {translate("products.catalogue.displayTitle")}
        </h1>
        <span className="catalogue-header__rule" aria-hidden="true" />
      </header>

      <nav
        className="catalogue-navigation"
        aria-label={translate("products.catalogue.filterLabel")}
      >
        <div className="products__catalogue-filters" role="group">
          <button
            className="products__catalogue-filter"
            type="button"
            aria-pressed={activeCategory === "all"}
            onClick={() => selectCategory("all")}
          >
            {translate("products.allCategories")} ({products.length})
          </button>

          {catalogueCategories.map(({ key }) => {
            const count = products.filter((product) => product.category === key).length;

            return (
              <button
                className="products__catalogue-filter"
                type="button"
                key={key}
                aria-pressed={activeCategory === key}
                onClick={() => selectCategory(key)}
              >
                {translate(`products.catalogue.categories.${key}`)} ({count})
              </button>
            );
          })}
        </div>
      </nav>

      <p className="visually-hidden" role="status" aria-live="polite">
        {resultAnnouncement}
      </p>

      <div className="catalogue-layout__content" id="catalogue">
        {visibleCategories.map(({ key, image }, index) => {
          const categoryProducts = products.filter(
            (product) => product.category === key,
          );

          return (
            <section
              className="catalogue-category"
              id={`catalogue-${key}`}
              key={key}
              aria-labelledby={`category-${key}`}
            >
              <header className="catalogue-category__header">
                <span className="catalogue-category__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="catalogue-category__title" id={`category-${key}`}>
                  {translate(`products.catalogue.categories.${key}`)}
                </h2>
                <span className="catalogue-category__count">
                  {categoryProducts.length}
                </span>
              </header>

              <div className="products__grid catalogue-layout__products">
                {categoryProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    image={product.imageUrl ?? image}
                    fallbackImage={image}
                  />
                ))}
              </div>
            </section>
          );
        })}

        {showPrompt && (
          <div className="products__catalogue-cta">
            <p>{translate("products.cataloguePrompt")}</p>
            <a className="products__catalogue-link" href="#catalogue">
              <span>{translate("products.catalogueLink")}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductCard({ product, image, fallbackImage }) {
  const { language, translate } = useLanguage();
  const [showAllergens, setShowAllergens] = useState(false);
  const productName = localizeProductName(product.name, language);
  const productDetails = localizeProductDetails(product.detailsKey, language);

  return (
    <article className="product-card catalogue-product-card">
      <div className="product-card__image-wrap">
        <img
          className="product-card__image"
          src={image}
          alt=""
          loading="lazy"
          onError={(event) => {
            if (image === fallbackImage) return;
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackImage;
          }}
        />
      </div>

      <div className="product-card__content">
        <h3 className="product-card__title">{productName}</h3>
        <p className="product-card__price">
          {product.price ?? (
            <span className="product-card__price-unknown">
              {translate("products.catalogue.priceOnRequest")}
            </span>
          )}
        </p>

        {productDetails && (
          <div className="product-card__details">
            {productDetails.map((detail) => (
              <p className="product-card__detail" key={detail}>
                {detail}
              </p>
            ))}
          </div>
        )}

        <button
          className="product-card__allergens"
          type="button"
          aria-expanded={showAllergens}
          onClick={() => setShowAllergens((visible) => !visible)}
        >
          <span>
            {showAllergens
              ? translate("products.catalogue.hideAllergens")
              : translate("products.catalogue.showAllergens")}
          </span>
        </button>

        {showAllergens && (
          <p className="product-card__allergen-note" role="status">
            {translate("products.catalogue.allergensOnRequest")}
          </p>
        )}
      </div>
    </article>
  );
}

export default Catalogue;
