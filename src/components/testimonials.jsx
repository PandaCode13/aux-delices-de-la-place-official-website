import "../style/testimonials.css";
import { useLanguage } from "../useLanguage.js";

const testimonials = [
  {
    name: "Céline M.",
    key: "review1",
  },
  {
    name: "Jean-Pierre R.",
    key: "review2",
  },
  {
    name: "Sofia B.",
    key: "review3",
  },
  {
    name: "Nathalie P.",
    key: "review4",
  },
  {
    name: "Karim D.",
    key: "review5",
  },
];

function Testimonials() {
  const { language, translate } = useLanguage();

  return (
    <section
      className="testimonials"
      id="avis"
      aria-labelledby="testimonials-title"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <header className="testimonials__header">
        <p className="testimonials__eyebrow" data-i18n="testimonials.eyebrow">
          {translate("testimonials.eyebrow")}
        </p>
        <h2 className="testimonials__title" id="testimonials-title">
          <span data-i18n="testimonials.title">{translate("testimonials.title")}</span>
        </h2>
        <p className="testimonials__intro" data-i18n="testimonials.intro">
          {translate("testimonials.intro")}
        </p>
      </header>

      <div className="testimonials__grid">
        {testimonials.map(({ name, key }) => (
          <figure className="testimonial-card" key={name}>
            <div
              className="testimonial-card__rating"
              role="img"
              aria-label={translate("testimonials.ratingLabel")}
              data-i18n-aria-label="testimonials.ratingLabel"
            >
              <span aria-hidden="true">★★★★★</span>
            </div>
            <blockquote className="testimonial-card__review">
              “{translate(`testimonials.reviews.${key}`)}”
            </blockquote>
            <figcaption className="testimonial-card__name">{name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;