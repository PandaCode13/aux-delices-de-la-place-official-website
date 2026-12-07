import "../style/products.css";
import breadImage from "../photos/Hero-section.jpg";
import viennoiseriesImage from "../photos/Viennoiseries.jpg";
import pastriesImage from "../photos/Patisseries.jpg";
import treatsImage from "../photos/Gourmandises.jpg";

const catalogueUrl = "./catalogue.jsx";

const categories = [
  {
    title: "Pains & baguettes",
    description: "Le plaisir du pain frais, préparé avec soin chaque jour.",
    image: breadImage,
    imageAlt: "Pain artisanal et épis de blé",
    lienUrl: catalogueUrl,
  },
  {
    title: "Viennoiseries",
    description: "Des douceurs dorées à savourer au petit-déjeuner ou au goûter.",
    image: viennoiseriesImage,
    imageAlt: "Croissants dorés sortis du four",
    lienUrl: catalogueUrl,
  },
  {
    title: "Pâtisseries",
    description: "Des créations gourmandes pour vos petites et grandes occasions.",
    image: pastriesImage,
    imageAlt: "Gâteau au chocolat décoré de crème",
    lienUrl: catalogueUrl,
  },
  {
    title: "Créations gourmandes",
    description: "Des douceurs originales pour surprendre les plus gourmands.",
    image: treatsImage,
    imageAlt: "Dessert glacé nappé de coulis",
    lienUrl: catalogueUrl,
  },
];

function Products() {
  return (
    <section className="products" id="products" aria-labelledby="products-title">
      <header className="products__header">
        <p className="products__eyebrow">Fait avec gourmandise</p>
        <h2 className="products__title" id="products-title">
          Nos produits
        </h2>
        <p className="products__intro">
          Découvrez les spécialités de la maison, préparées pour accompagner
          tous vos moments gourmands.
        </p>
      </header>

      <div className="products__grid" id="catalogue">
        {categories.map((category, index) => (
          <article className="product-card" key={category.title}>
            <div className="product-card__image-wrap">
              <img
                className="product-card__image"
                src={category.image}
                alt={category.imageAlt}
                loading="lazy"
              />
              <span className="product-card__number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="product-card__content">
              <h3 className="product-card__title">{category.title}</h3>
              <p className="product-card__description">{category.description}</p>
              <a className="product-card__more" href={category.lienUrl}>
                <span>Voir plus</span>
                <span className="product-card__more-icon" aria-hidden="true">
                  +
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="products__catalogue-cta">
        <p>Envie de tout découvrir ?</p>
        <a className="products__catalogue-link" href={catalogueUrl}>
          Allez dans le catalogue
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export default Products;
