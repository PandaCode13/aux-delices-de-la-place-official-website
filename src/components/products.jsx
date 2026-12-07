import "../style/products.css";
import breadImage from "../photos/Hero-section.jpg";
import viennoiseriesImage from "../photos/Viennoiseries.jpg";
import pastriesImage from "../photos/Patisseries.jpg";
import treatsImage from "../photos/Gourmandises.jpg";
import { useLanguage } from "../useLanguage.js";

const catalogueUrl = "./catalogue.jsx";

const categories = [
  {
    key: "bread",
    image: breadImage,
    lienUrl: catalogueUrl,
  },
  {
    key: "viennoiseries",
    image: viennoiseriesImage,
    lienUrl: catalogueUrl,
  },
  {
    key: "pastries",
    image: pastriesImage,
    lienUrl: catalogueUrl,
  },
  {
    key: "sweetCreations",
    image: treatsImage,
    lienUrl: catalogueUrl,
  },
];

function Products() {
  const { language, translate } = useLanguage();

  return (
    <section
      className="products"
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

      <div className="products__grid" id="catalogue">
        {categories.map(({ key, image, lienUrl }, index) => (
          <article className="product-card" key={key}>
            <div className="product-card__image-wrap">
              <img
                className="product-card__image"
                src={image}
                alt={translate(`products.categories.${key}.imageAlt`)}
                data-i18n-alt={`products.categories.${key}.imageAlt`}
                loading="lazy"
              />
              <span className="product-card__number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="product-card__content">
              <h3 className="product-card__title" data-i18n={`products.categories.${key}.title`}>
                {translate(`products.categories.${key}.title`)}
              </h3>
              <p className="product-card__description" data-i18n={`products.categories.${key}.description`}>
                {translate(`products.categories.${key}.description`)}
              </p>
              <a className="product-card__more" href={lienUrl}>
                <span data-i18n="products.viewMore">{translate("products.viewMore")}</span>
                <span className="product-card__more-icon" aria-hidden="true">
                  +
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="products__catalogue-cta">
        <p data-i18n="products.cataloguePrompt">{translate("products.cataloguePrompt")}</p>
        <a className="products__catalogue-link" href={catalogueUrl}>
          <span data-i18n="products.catalogueLink">{translate("products.catalogueLink")}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export default Products;
