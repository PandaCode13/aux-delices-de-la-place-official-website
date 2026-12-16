import { useState } from "react";
import { useLanguage } from "../useLanguage.js";
import { catalogueCategories } from "./catalogueData.js";

function Catalogue({ showPrompt = true }) {
  const { language, translate } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");
  const visibleCategories = catalogueCategories.filter(
    ({ key }) => activeCategory === "all" || key === activeCategory,
  );

  return (
    <div
      className="catalogue-layout"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <aside
        className="catalogue-layout__sidebar"
        aria-label={translate("products.title")}
      >
        <div className="products__catalogue-filters" role="group">
          <button
            className="products__catalogue-filter"
            type="button"
            aria-pressed={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
          >
            {translate("products.allCategories")}
          </button>
          {catalogueCategories.map(({ key }) => (
            <button
              className="products__catalogue-filter"
              type="button"
              key={key}
              aria-pressed={activeCategory === key}
              onClick={() => setActiveCategory(key)}
            >
              {translate(`products.categories.${key}.title`)}
            </button>
          ))}
        </div>
      </aside>

      <div className="catalogue-layout__content">
        <div className="products__grid catalogue-layout__products" id="catalogue" aria-live="polite">
          {visibleCategories.map(({ key, image }) => {
            const index = catalogueCategories.findIndex((category) => category.key === key);

            return (
              <article className="product-card" id={`catalogue-${key}`} key={key}>
                <div className="product-card__image-wrap">
                  <img
                    className="product-card__image"
                    src={image}
                    alt={translate(`products.categories.${key}.imageAlt`)}
                    loading="lazy"
                  />
                  <span className="product-card__number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="product-card__content">
                  <h3 className="product-card__title">
                    {translate(`products.categories.${key}.title`)}
                  </h3>
                  <p className="product-card__description">
                    {translate(`products.categories.${key}.description`)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
        {showPrompt && (
          <div className="products__catalogue-cta">
            <p>{translate("products.cataloguePrompt")}</p>
            <a
              className="products__catalogue-link"
              href="#catalogue"
              onClick={() => setActiveCategory("all")}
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

export default Catalogue;
