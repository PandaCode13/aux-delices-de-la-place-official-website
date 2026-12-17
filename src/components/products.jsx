import "../style/products.css";
import { catalogueCategories, products } from "../products/products.js";
import { useLanguage } from "../useLanguage.js";

function Products() {
  const { language, translate } = useLanguage();
  const catalogueUrl =
    language === "fr" ? "/catalogue/" : `/catalogue/?lang=${language}`;

  return (
    <section
      className="products products--dark"
      id="products"
      aria-labelledby="products-title"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <header className="products__header">
        <p className="products__eyebrow" data-i18n="products.eyebrow">
          {translate("products.eyebrow")}
        </p>
        <h2 className="products__title" id="products-title">
          <span data-i18n="products.title">{translate("products.title")}</span>
        </h2>
        <p className="products__intro" data-i18n="products.intro">
          {translate("products.intro")}
        </p>
      </header>

      <div className="products__grid" id="catalogue-preview">
        {catalogueCategories.map(({ key, image }, index) => (
          <article className="product-card" key={key}>
            <div className="product-card__image-wrap">
              <img
                className="product-card__image"
                src={image}
                alt={translate(`products.catalogue.categories.${key}`)}
                loading="lazy"
              />
              <span className="product-card__number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="product-card__content">
              <h3 className="product-card__title">
                {translate(`products.catalogue.categories.${key}`)}
              </h3>
              <p className="product-card__description">
                {products.filter((product) => product.category === key).length} {translate("products.catalogue.productsCount")}.
              </p>
              <a
                className="product-card__more"
                href={`${catalogueUrl}#catalogue-${key}`}
              >
                <span>{translate("products.viewMore")}</span>
                <span className="product-card__more-icon" aria-hidden="true">
                  +
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="products__catalogue-cta">
        <p>{translate("products.cataloguePrompt")}</p>
        <a className="products__catalogue-link" href={catalogueUrl}>
          <span>{translate("products.catalogueLink")}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export default Products;
