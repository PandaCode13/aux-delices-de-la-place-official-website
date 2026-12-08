import "../style/testimonials.css";
import { useLanguage } from "../useLanguage.js";

const googleReviewsUrl =
  "https://www.google.com/maps/place/Les+Merveilles+D'Aulnay+-+Aux+d%C3%A9lices+de+la+place+-+R%26D/@49.4431738,-0.7080788,7z/data=!4m12!1m2!2m1!1saux+delices+de+la+place+!3m8!1s0x47e6137b57b8c143:0xa5c3cd51cebed781!8m2!3d48.9285614!4d2.4979148!9m1!1b1!15sChdhdXggZGVsaWNlcyBkZSBsYSBwbGFjZVoZIhdhdXggZGVsaWNlcyBkZSBsYSBwbGFjZZIBBmJha2VyeZoBI0NoWkRTVWhOTUc5blMwVkpRMEZuU1VSb01HWjFlbUpuRUFF4AEA-gEECAAQQQ!16s%2Fg%2F11b6xgqgz9?entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D";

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

      <div className="testimonials__summary">
        <p className="testimonials__rating">{translate("testimonials.ratingSummary")}</p>
        <a href={googleReviewsUrl} target="_blank" rel="noreferrer">
          {translate("testimonials.googleLink")} ↗
        </a>
      </div>
    </section>
  );
}

export default Testimonials;