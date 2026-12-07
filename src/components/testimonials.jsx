import "../style/testimonials.css";

const testimonials = [
  {
    name: "Céline M.",
    review:
      "Une vraie boulangerie de quartier avec un savoir-faire rare. Les croissants sont les meilleurs que j’aie mangés !",
  },
  {
    name: "Jean-Pierre R.",
    review:
      "Le pain de campagne est exceptionnel. On sent le travail artisanal et le levain naturel. Je recommande vivement.",
  },
  {
    name: "Sofia B.",
    review:
      "Accueil chaleureux et produits toujours frais. La tarte aux fraises de mon anniversaire était divine.",
  },
  {
    name: "Nathalie P.",
    review:
      "On retrouve dans chaque bouchée le goût authentique des boulangeries d’antan. Merci pour cette qualité !",
  },
  {
    name: "Karim D.",
    review:
      "Des viennoiseries au beurre incomparables. Le personnel est adorable et très professionnel.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials" id="avis" aria-labelledby="testimonials-title">
      <header className="testimonials__header">
        <p className="testimonials__eyebrow">Ils nous font confiance</p>
        <h2 className="testimonials__title" id="testimonials-title">
          Avis de nos clients
        </h2>
        <p className="testimonials__intro">
          Vos mots sont notre plus belle récompense.
        </p>
      </header>

      <div className="testimonials__grid">
        {testimonials.map(({ name, review }) => (
          <figure className="testimonial-card" key={name}>
            <div
              className="testimonial-card__rating"
              role="img"
              aria-label="5 étoiles sur 5"
            >
              <span aria-hidden="true">★★★★★</span>
            </div>
            <blockquote className="testimonial-card__review">
              “{review}”
            </blockquote>
            <figcaption className="testimonial-card__name">{name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;