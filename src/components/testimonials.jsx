import "../style/testimonials.css";
import { useLanguage } from "../useLanguage.js";

const googleReviewsUrl =
  "https://www.google.com/maps/place/Les+Merveilles+D'Aulnay+-+Aux+d%C3%A9lices+de+la+place+-+R%26D/@49.4431738,-0.7080788,7z/data=!4m12!1m2!2m1!1saux+delices+de+la+place+!3m8!1s0x47e6137b57b8c143:0xa5c3cd51cebed781!8m2!3d48.9285614!4d2.4979148!9m1!1b1!15sChdhdXggZGVsaWNlcyBkZSBsYSBwbGFjZVoZIhdhdXggZGVsaWNlcyBkZSBsYSBwbGFjZZIBBmJha2VyeZoBI0NoWkRTVWhOTUc5blMwVkpRMEZuU1VSb01HWjFlbUpuRUFF4AEA-gEECAAQQQ!16s%2Fg%2F11b6xgqgz9?entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D";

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
      className="testimonials testimonials--cream"
      id="avis"
      aria-labelledby="testimonials-title"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <header className="testimonials__header">
        <p className="testimonials__eyebrow" data-i18n="testimonials.eyebrow">
          {translate("testimonials.eyebrow")}
        </p>
        <h2 className="testimonials__title" id="testimonials-title">
          <span data-i18n="testimonials.title">
            {translate("testimonials.title")}
          </span>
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
      <p className="testimonials__google-summary">
        <a href={googleReviewsUrl} target="_blank" rel="noreferrer">
          {translate("testimonials.googleSummary")} ↗
        </a>
      </p>
    </section>
  );
}

export default Testimonials;
