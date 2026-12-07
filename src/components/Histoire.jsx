import facadeImage from "../photos/Façade.jpg";
import "../style/histoire.css";
import { useLanguage } from "../useLanguage.js";

function Histoire() {
  const { language, translate } = useLanguage();

  return (
    <section
      className="histoire"
      id="histoire"
      aria-labelledby="histoire-title"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <h2 id="histoire-title" data-i18n="histoire.title">
        {translate("histoire.title")}
      </h2>
      <div className="histoire__content">
        <figure className="histoire__figure">
          <img
            src={facadeImage}
            alt={translate("histoire.imageAlt")}
            data-i18n-alt="histoire.imageAlt"
            loading="lazy"
          />
          <figcaption data-i18n="histoire.imageCaption">
            {translate("histoire.imageCaption")}
          </figcaption>
        </figure>
        <div className="histoire__text">
          <p data-i18n="histoire.paragraph1">
            {translate("histoire.paragraph1")}
          </p>
          <p data-i18n="histoire.paragraph2">
            {translate("histoire.paragraph2")}
          </p>
          <p data-i18n="histoire.paragraph3">
            {translate("histoire.paragraph3")}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Histoire;
