import "../style/infos-pratiques.css";
import { useLanguage } from "../useLanguage.js";

const openingHours = [
  ["monday", true],
  ["tuesday", true],
  ["wednesday", true],
  ["thursday", true],
  ["friday", true],
  ["saturday", true],
  ["sunday", false],
];

function InfosPratiques() {
  const { language, translate } = useLanguage();

  return (
    <section
      className="infos-pratiques"
      id="infos-pratiques"
      aria-labelledby="infos-pratiques-title"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <div className="infos-pratiques__container">
        <header className="infos-pratiques__header">
          <p className="infos-pratiques__eyebrow" data-i18n="infosPratiques.eyebrow">
            {translate("infosPratiques.eyebrow")}
          </p>
          <h2 className="infos-pratiques__title" id="infos-pratiques-title">
            <span data-i18n="infosPratiques.title">{translate("infosPratiques.title")}</span>
          </h2>
          <p className="infos-pratiques__intro" data-i18n="infosPratiques.intro">
            {translate("infosPratiques.intro")}
          </p>
        </header>

        <div className="infos-pratiques__grid">
          <section className="infos-pratiques__panel" aria-labelledby="contact-title">
            <h3 className="infos-pratiques__panel-title" id="contact-title" data-i18n="infosPratiques.findUs">
              {translate("infosPratiques.findUs")}
            </h3>
            <address className="infos-pratiques__contact-list">
              <a
                className="infos-pratiques__contact"
                href="https://www.google.com/maps/search/?api=1&query=3+place+Jean+Claude+Abrioux+93600+Aulnay-sous-Bois"
                target="_blank"
                rel="noreferrer"
              >
                <span className="infos-pratiques__contact-label" data-i18n="infosPratiques.contact.address">
                  {translate("infosPratiques.contact.address")}
                </span>
                <span>3 place Jean Claude Abrioux<br />93600 Aulnay-sous-Bois</span>
                <span className="infos-pratiques__contact-action" data-i18n="infosPratiques.contact.viewDirections">
                  {translate("infosPratiques.contact.viewDirections")} ↗
                </span>
              </a>
              <a className="infos-pratiques__contact" href="tel:+33751587790">
                <span className="infos-pratiques__contact-label" data-i18n="infosPratiques.contact.phone">
                  {translate("infosPratiques.contact.phone")}
                </span>
                <span>07 51 58 77 90</span>
                <span className="infos-pratiques__contact-action" data-i18n="infosPratiques.contact.callUs">
                  {translate("infosPratiques.contact.callUs")}
                </span>
              </a>
              <a
                className="infos-pratiques__contact"
                href="mailto:douioubourges@gmail.com"
              >
                <span className="infos-pratiques__contact-label" data-i18n="infosPratiques.contact.email">
                  {translate("infosPratiques.contact.email")}
                </span>
                <span>douioubourges@gmail.com</span>
                <span className="infos-pratiques__contact-action" data-i18n="infosPratiques.contact.writeUs">
                  {translate("infosPratiques.contact.writeUs")}
                </span>
              </a>
            </address>
          </section>

          <section
            className="infos-pratiques__panel infos-pratiques__panel--hours"
            aria-labelledby="hours-title"
          >
            <div className="infos-pratiques__hours-heading">
              <h3 className="infos-pratiques__panel-title" id="hours-title">
                <span data-i18n="infosPratiques.hours.title">
                  {translate("infosPratiques.hours.title")}
                </span>
              </h3>
              <span className="infos-pratiques__status" data-i18n="infosPratiques.hours.status">
                {translate("infosPratiques.hours.status")}
              </span>
            </div>
            <dl className="infos-pratiques__hours">
              {openingHours.map(([day, isOpen]) => (
                <div className="infos-pratiques__hours-row" key={day}>
                  <dt data-i18n={`infosPratiques.hours.days.${day}`}>
                    {translate(`infosPratiques.hours.days.${day}`)}
                  </dt>
                  <dd className={isOpen ? undefined : "is-closed"}>
                    <span data-i18n={`infosPratiques.hours.${isOpen ? "open" : "closed"}`}>
                      {translate(`infosPratiques.hours.${isOpen ? "open" : "closed"}`)}
                    </span>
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