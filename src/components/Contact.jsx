import "../style/contact.css";

const EMAIL_GENERAL = "douioubourges@gmail.com";

function Contact() {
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
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const nomInvalide = /^[\p{L}\s'-]+$/u;
    if (!nomInvalide.test(nom) || !nomInvalide.test(prenom)) {
      alert("Les caractères spéciaux sont interdits dans le nom et le prénom.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Veuillez entrer une adresse email valide.");
      return;
    }

    const subject = `Message - ${prenom} ${nom}`;
    const body = `Nom : ${nom}
Prénom : ${prenom}
Email : ${email}
Motif : ${motif}

Message :
${message}`;

    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL_GENERAL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.assign(gmailComposeUrl);
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 className="contact__title" id="contact-title">Formulaire de contact</h2>
      <form className="contact__form" onSubmit={sendEmail}>
        <div className="contact__field">
          <label htmlFor="nom">Nom</label>
          <input type="text" id="nom" name="nom" required />
        </div>
        <div className="contact__field">
          <label htmlFor="prenom">Prénom</label>
          <input type="text" id="prenom" name="prenom" required />
        </div>
        <div className="contact__field">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div className="contact__field">
          <label htmlFor="motif">Motif</label>
          <input type="text" id="motif" name="motif" required />
        </div>
        <div className="contact__field contact__field--wide">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" required></textarea>
        </div>
        <button className="contact__submit" type="submit">Envoyer</button>
      </form>
    </section>
  );
}

export default Contact;
