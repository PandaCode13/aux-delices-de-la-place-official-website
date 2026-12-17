import "../style/contact.css";
import { useLanguage } from "../useLanguage.js";

const EMAIL_GENERAL = "douioubourges@gmail.com";

function Contact() {
  const { language, translate } = useLanguage();

  function sendEmail(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const nom = formData.get("nom").trim();
    const prenom = formData.get("prenom").trim();
    const email = formData.get("email").trim();
    const motif = formData.get("motif").trim();
    const message = formData.get("message").trim();

    if (!nom || !prenom || !email || !motif || !message) {
      alert(translate("contact.validation.required"));
      return;
    }

    const nomInvalide = /^[\p{L}\s'-]+$/u;
    if (!nomInvalide.test(nom) || !nomInvalide.test(prenom)) {
      alert(translate("contact.validation.invalidName"));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert(translate("contact.validation.invalidEmail"));
      return;
    }

    const subject = `${translate("contact.emailSubject")} - ${prenom} ${nom}`;
    const body = `${translate("contact.fields.name")} : ${nom}
${translate("contact.fields.firstName")} : ${prenom}
${translate("contact.fields.email")} : ${email}
${translate("contact.fields.reason")} : ${motif}

${translate("contact.fields.message")} :
${message}`;

    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL_GENERAL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.assign(gmailComposeUrl);
  }

  return (
    <section
      className="contact contact--cream"
      id="contact"
      aria-labelledby="contact-title"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <h2 className="contact__title" id="contact-title" data-i18n="contact.title">
        {translate("contact.title")}
      </h2>
      <form className="contact__form" onSubmit={sendEmail}>
        <div className="contact__field">
          <label htmlFor="nom" data-i18n="contact.fields.name">
            {translate("contact.fields.name")}
          </label>
          <input type="text" id="nom" name="nom" required />
        </div>
        <div className="contact__field">
          <label htmlFor="prenom" data-i18n="contact.fields.firstName">
            {translate("contact.fields.firstName")}
          </label>
          <input type="text" id="prenom" name="prenom" required />
        </div>
        <div className="contact__field">
          <label htmlFor="email" data-i18n="contact.fields.email">
            {translate("contact.fields.email")}
          </label>
          <input type="email" id="email" name="email" required />
        </div>
        <div className="contact__field">
          <label htmlFor="motif" data-i18n="contact.fields.reason">
            {translate("contact.fields.reason")}
          </label>
          <input type="text" id="motif" name="motif" required />
        </div>
        <div className="contact__field contact__field--wide">
          <label htmlFor="message" data-i18n="contact.fields.message">
            {translate("contact.fields.message")}
          </label>
          <textarea id="message" name="message" required></textarea>
        </div>
        <button className="contact__submit" type="submit" data-i18n="contact.submit">
          {translate("contact.submit")}
        </button>
      </form>
    </section>
  );
}

export default Contact;
