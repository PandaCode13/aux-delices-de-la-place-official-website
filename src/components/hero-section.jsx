import "../style/hero-section.css";
import { useLanguage } from "../useLanguage.js";

function HeroPage() {
  const { language, translate } = useLanguage();

  return (
    <section
      className="hero-section"
      id="accueil"
      aria-labelledby="hero-title"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <div className="hero-section__content">
        <p className="hero-section__eyebrow" data-i18n="heroPage.eyebrow">
          {translate("heroPage.eyebrow")}
        </p>
        <h1 id="hero-title" dir="ltr" data-i18n="heroPage.title">
          {translate("heroPage.title")}
        </h1>
        <p className="hero-section__description" data-i18n="heroPage.description">
          {translate("heroPage.description")}
        </p>
        <div className="hero-actions">
          <a
            className="hero-actions__link hero-actions__link--primary"
            href="#products"
            data-i18n="heroPage.discoverProducts"
          >
            {translate("heroPage.discoverProducts")}
          </a>
          <a
            className="hero-actions__link hero-actions__link--secondary"
            href="https://www.google.com/maps/search/?api=1&query=3+place+Jean+Claude+Abrioux+93600+Aulnay-sous-Bois"
            target="_blank"
            rel="noreferrer"
            data-i18n="heroPage.findUs"
          >
            {translate("heroPage.findUs")}
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroPage;
