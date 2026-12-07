import "../style/footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <section className="site-footer__identity" aria-labelledby="footer-brand">
          <p className="site-footer__brand" id="footer-brand">Aux Délices<br />De La Place</p>
          <p className="site-footer__tagline">Boulangerie · Pâtisserie · Confiserie</p>
          <nav className="site-footer__socials" aria-label="Réseaux sociaux">
          <a
            className="site-footer__social-link"
            href="https://www.facebook.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 21v-8h3l.5-3H14V8c0-.9.3-1.5 1.6-1.5h2V3.8c-.4-.1-1.5-.2-2.8-.2-2.8 0-4.8 1.7-4.8 4.9V10H7v3h3v8h4Z" />
            </svg>
            <span>Facebook</span>
          </a>
          <a
            className="site-footer__social-link"
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle className="site-footer__instagram-dot" cx="17.5" cy="6.5" r="1" />
            </svg>
            <span>Instagram</span>
          </a>
          </nav>
        </section>

        <section className="site-footer__section" aria-labelledby="footer-contact">
          <h2 className="site-footer__heading" id="footer-contact">Nous contacter</h2>
          <address className="site-footer__contact">
            <a
              href="https://www.google.com/maps/search/?api=1&query=3+place+Jean+Claude+Abrioux+93600+Aulnay-sous-Bois"
              target="_blank"
              rel="noreferrer"
            >
              3 place Jean Claude Abrioux<br />
              93600 Aulnay-sous-Bois
            </a>
            <a href="tel:+33983475537">09 83 47 55 37</a>
            <a href="mailto:douioubourges@gmail.com">douioubourges@gmail.com</a>
          </address>
        </section>

        <section className="site-footer__section" aria-labelledby="footer-services">
          <h2 className="site-footer__heading" id="footer-services">Nos services</h2>
          <ul className="site-footer__list">
            <li>À emporter</li>
            <li>Parking en libre-service</li>
            <li>Accès mobilité réduite</li>
            <li>Événements privés</li>
            <li>Réceptions de mariage</li>
          </ul>
        </section>

        <section className="site-footer__section" aria-labelledby="footer-payment">
          <h2 className="site-footer__heading" id="footer-payment">Paiement</h2>
          <ul className="site-footer__payment">
            <li>Espèces</li>
            <li>Chèque</li>
            <li>Sans contact</li>
            <li>Visa</li>
            <li>Mastercard</li>
            <li>Tickets Restaurant®</li>
            <li>Carte de débit</li>
          </ul>
        </section>
      </div>

      <div className="site-footer__bottom">
        <small>
          © {new Date().getFullYear()} Aux Délices De La Place. Tous droits réservés.
        </small>
        <nav className="site-footer__legal" aria-label="Informations légales">
          <a
            href="https://website.dish.co/privacywebsite/data?id=1039980&standalone=TRUE&lang=fr"
            target="_blank"
            rel="noreferrer"
          >
            Protection des données
          </a>
          <a href="#accueil" className="site-footer__top-link">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 14 6-6 6 6M12 8v12" />
            </svg>
            Retour en haut
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;