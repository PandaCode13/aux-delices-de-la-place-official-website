import "../style/services.css";
import { useLanguage } from "../useLanguage.js";

function Services() {
  const { language, translate } = useLanguage();

  const services = [
    {
      key: "takeaway",
      icon: "🥡",
    },
    {
      key: "parking",
      icon: "🅿️",
    },
    {
      key: "accessibility",
      icon: "♿",
    },
    {
      key: "privateEvents",
      icon: "🎉",
    },
    {
      key: "receptions",
      icon: "💍",
    },
  ];

  return (
    <section
      className="services"
      id="services"
      aria-labelledby="services-title"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <div className="services__header">
        <p className="services__eyebrow" data-i18n="services.eyebrow">
          {translate("services.eyebrow")}
        </p>
        <h2 id="services-title" data-i18n="services.title">
          {translate("services.title")}
        </h2>
        <p className="services__intro" data-i18n="services.intro">
          {translate("services.intro")}
        </p>
      </div>

      <div className="services__grid">
        {services.map(({ key, icon }) => (
          <article className="service-card" key={key}>
            <div className="service-card__icon" aria-hidden="true">
              <span>{icon}</span>
            </div>
            <h3 data-i18n={`services.items.${key}.title`}>
              {translate(`services.items.${key}.title`)}
            </h3>
            <p data-i18n={`services.items.${key}.text`}>
              {translate(`services.items.${key}.text`)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;