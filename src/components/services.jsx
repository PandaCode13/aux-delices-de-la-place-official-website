import "../style/services.css";
import { useLanguage } from "../useLanguage.js";

function Services() {
  const { language, translate } = useLanguage();

  const services = [
    {
      key: "takeaway",
      icon: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M12 17h24l-2 25H14l-2-25Z" />
          <path d="M18 18v-4a6 6 0 0 1 12 0v4" />
          <path d="M18 25v10m12-10v10" />
        </svg>
      ),
    },
    {
      key: "parking",
      icon: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="19" />
          <path d="M20 35V13h8a7 7 0 0 1 0 14h-8" />
        </svg>
      ),
    },
    {
      key: "accessibility",
      icon: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="19" cy="10" r="3" />
          <path d="m18 17-3 12a11 11 0 1 0 18 2m-17-7 10 2 4 9m-17-11 12-4h8" />
        </svg>
      ),
    },
    {
      key: "privateEvents",
      icon: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="m15 34 17-20 3 3-17 20-3-3Z" />
          <path d="m11 10 2 4m15-7-1 5m13 7-5-1m-2 19 1-5M7 24l5 1" />
          <circle cx="23" cy="18" r="2" />
          <circle cx="35" cy="31" r="2" />
        </svg>
      ),
    },
    {
      key: "receptions",
      icon: (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="m18 23 6-10 6 10m-12 0a10 10 0 1 0 20 0 10 10 0 0 0-20 0Z" />
          <path d="m22 23 2-3 2 3" />
        </svg>
      ),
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
              {icon}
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