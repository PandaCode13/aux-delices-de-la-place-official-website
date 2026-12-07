import "../style/infos-pratiques.css";

const openingHours = [
  ["Lundi", "6h30 – 20h30"],
  ["Mardi", "6h30 – 20h30"],
  ["Mercredi", "6h30 – 20h30"],
  ["Jeudi", "6h30 – 20h30"],
  ["Vendredi", "6h30 – 20h30"],
  ["Samedi", "6h30 – 20h30"],
  ["Dimanche", "Fermé"],
];

function InfosPratiques() {
  return (
    <section
      className="infos-pratiques"
      id="infos-pratiques"
      aria-labelledby="infos-pratiques-title"
    >
      <div className="infos-pratiques__container">
        <header className="infos-pratiques__header">
          <p className="infos-pratiques__eyebrow">On vous accueille</p>
          <h2 className="infos-pratiques__title" id="infos-pratiques-title">
            Informations pratiques
          </h2>
          <p className="infos-pratiques__intro">
            Retrouvez-nous au cœur d’Aulnay-sous-Bois et passez nous voir en
            boutique.
          </p>
        </header>

        <div className="infos-pratiques__grid">
          <section className="infos-pratiques__panel" aria-labelledby="contact-title">
            <h3 className="infos-pratiques__panel-title" id="contact-title">
              Nous trouver
            </h3>
            <address className="infos-pratiques__contact-list">
              <a
                className="infos-pratiques__contact"
                href="https://www.google.com/maps/search/?api=1&query=3+place+Jean+Claude+Abrioux+93600+Aulnay-sous-Bois"
                target="_blank"
                rel="noreferrer"
              >
                <span className="infos-pratiques__contact-label">Adresse</span>
                <span>3 place Jean Claude Abrioux<br />93600 Aulnay-sous-Bois</span>
                <span className="infos-pratiques__contact-action">Voir l’itinéraire ↗</span>
              </a>
              <a className="infos-pratiques__contact" href="tel:+33751587790">
                <span className="infos-pratiques__contact-label">Téléphone</span>
                <span>07 51 58 77 90</span>
                <span className="infos-pratiques__contact-action">Nous appeler</span>
              </a>
              <a
                className="infos-pratiques__contact"
                href="mailto:contact@auxdelicesdelaplace.fr"
              >
                <span className="infos-pratiques__contact-label">E-mail</span>
                <span>contact@auxdelicesdelaplace.fr</span>
                <span className="infos-pratiques__contact-action">Nous écrire</span>
              </a>
            </address>
          </section>

          <section
            className="infos-pratiques__panel infos-pratiques__panel--hours"
            aria-labelledby="hours-title"
          >
            <div className="infos-pratiques__hours-heading">
              <h3 className="infos-pratiques__panel-title" id="hours-title">
                Horaires d’ouverture
              </h3>
              <span className="infos-pratiques__status">Du lundi au samedi</span>
            </div>
            <dl className="infos-pratiques__hours">
              {openingHours.map(([day, hours]) => (
                <div className="infos-pratiques__hours-row" key={day}>
                  <dt>{day}</dt>
                  <dd className={day === "Dimanche" ? "is-closed" : undefined}>
                    {hours}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </section>
  );
}

export default InfosPratiques;