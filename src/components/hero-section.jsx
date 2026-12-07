import "../style/hero-section.css";

function HeroPage() {
  return (
    <section className="hero-section" id="accueil" aria-labelledby="hero-title">
      <div className="hero-section__content">
        <p className="hero-section__eyebrow">
          Boulangerie · Pâtisserie · Confiserie
        </p>
        <h1 id="hero-title">Aux Délices De La Place</h1>
        <p className="hero-section__description">
          Une adresse gourmande au cœur d’Aulnay-Sous-Bois
        </p>
        <div className="hero-actions">
          <a
            className="hero-actions__link hero-actions__link--primary"
            href="#products"
          >
            Découvrir nos produits
          </a>
          <a
            className="hero-actions__link hero-actions__link--secondary"
            href="https://www.google.com/maps/search/?api=1&query=3+place+Jean+Claude+Abrioux+93600+Aulnay-sous-Bois"
            target="_blank"
            rel="noreferrer"
          >
            Nous trouver
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroPage;
