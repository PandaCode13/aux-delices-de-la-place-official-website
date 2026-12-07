import { useRef } from "react";
import "../style/footer.css";

function Footer() {
  const legalDialogRef = useRef(null);
  const privacyDialogRef = useRef(null);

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
          <button
            className="site-footer__legal-link"
            type="button"
            onClick={() => legalDialogRef.current?.showModal()}
          >
            Mentions légales
          </button>
          <button
            className="site-footer__legal-link"
            type="button"
            onClick={() => privacyDialogRef.current?.showModal()}
          >
            Protection des données
          </button>
          <a href="#accueil" className="site-footer__top-link">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 14 6-6 6 6M12 8v12" />
            </svg>
            Retour en haut
          </a>
        </nav>
      </div>

      <dialog
        className="legal-dialog"
        ref={legalDialogRef}
        aria-labelledby="legal-dialog-title"
      >
        <div className="legal-dialog__header">
          <h2 id="legal-dialog-title">Mentions légales</h2>
        </div>
        <dl className="legal-dialog__details">
          <div>
            <dt>Nom et forme juridique de l’entreprise</dt>
            <dd>Aux Délices De La Place</dd>
          </div>
          <div>
            <dt>Numéro de téléphone</dt>
            <dd><a href="tel:+33983475537">09 83 47 55 37</a></dd>
          </div>
          <div>
            <dt>Adresse e-mail</dt>
            <dd><a href="mailto:douioubourges@gmail.com">douioubourges@gmail.com</a></dd>
          </div>
          <div>
            <dt>Numéro fiscal local</dt>
            <dd>Fr45838606721</dd>
          </div>
          <div>
            <dt>Autorité d’enregistrement</dt>
            <dd>Bobigny</dd>
          </div>
          <div>
            <dt>Responsable</dt>
            <dd>Douiou</dd>
          </div>
          <div>
            <dt>Adresse</dt>
            <dd>3 place Jean Claude Abrioux, 93600 Aulnay-sous-Bois</dd>
          </div>
          <div>
            <dt>Capital social</dt>
            <dd>5 000</dd>
          </div>
        </dl>
        <form method="dialog" className="legal-dialog__actions">
          <button type="submit">Fermer</button>
        </form>
      </dialog>

      <dialog
        className="legal-dialog"
        ref={privacyDialogRef}
        aria-labelledby="privacy-dialog-title"
      >
        <div className="legal-dialog__header">
          <h2 id="privacy-dialog-title">Protection des données</h2>
        </div>
        <div className="privacy-dialog__content">
          <section>
            <h3>Informations générales</h3>
            <p>
              Ce site est exploité par Aux Délices De La Place, située au
              3 place Jean Claude Abrioux, 93600 Aulnay-sous-Bois, France.
              Pour toute question relative à la protection des données, vous
              pouvez nous contacter à{" "}
              <a href="mailto:douioubourges@gmail.com">douioubourges@gmail.com</a>.
            </p>
            <p className="privacy-dialog__verification">
              Les informations et données présentées sur ce site peuvent être
              vérifiées directement auprès des propriétaires de l’établissement.
            </p>
          </section>

          <section>
            <h3>Données traitées</h3>
            <p>
              Lors de la consultation du site, l’hébergeur peut traiter des
              données techniques nécessaires à la sécurité et au fonctionnement
              du service, comme l’adresse IP, la date et l’heure de la requête,
              le navigateur, le système d’exploitation et les pages consultées.
              Le nom et les coordonnées de l’hébergeur devront être précisés
              dans cette déclaration.
            </p>
            <p>
              Si vous utilisez le formulaire de contact, les informations que
              vous saisissez (nom, prénom, adresse e-mail, motif et message)
              sont placées dans l’adresse de composition Gmail afin de préparer
              votre demande. Google reçoit ces informations lorsque cette page
              s’ouvre, même si vous n’envoyez pas le message. Si vous l’envoyez,
              Google traite également le message dans le cadre de son service Gmail.{" "}
              <a href="https://policies.google.com/privacy?hl=fr" target="_blank" rel="noreferrer">
                Consulter la politique de confidentialité de Google
              </a>.
            </p>
            <p>
              Les données communiquées sont utilisées pour répondre à votre
              demande et ne sont pas conservées plus longtemps que nécessaire,
              sous réserve des obligations légales applicables.
            </p>
          </section>

          <section>
            <h3>Cookies et services de mesure d’audience</h3>
            <p>
              Le site n’intègre actuellement ni Adobe Analytics, ni Google
              Analytics, ni Facebook Pixel, et ne dispose pas de bandeau de
              consentement aux cookies. Il charge la police d’écriture Pacifico
              depuis Google Fonts ; cette ressource externe peut recevoir des
              données techniques de connexion, comme votre adresse IP.
            </p>
            <p>
              Vous pouvez configurer votre navigateur pour bloquer ou supprimer
              les cookies. Le blocage de certaines ressources externes peut
              modifier leur affichage.
            </p>
          </section>

          <section>
            <h3>Vos droits</h3>
            <p>
              Conformément au RGPD, vous pouvez demander l’accès à vos données,
              leur rectification, leur effacement, la limitation de leur
              traitement ou leur portabilité. Lorsque le traitement repose sur
              votre consentement, vous pouvez le retirer à tout moment. Vous
              pouvez également vous opposer à certains traitements et déposer
              une réclamation auprès de l’autorité de contrôle compétente.
            </p>
            <p>
              Pour exercer vos droits ou poser une question, contactez-nous à{" "}
              <a href="mailto:douioubourges@gmail.com">douioubourges@gmail.com</a>.
            </p>
          </section>
        </div>
        <form method="dialog" className="legal-dialog__actions">
          <button type="submit">Fermer</button>
        </form>
      </dialog>
    </footer>
  );
}

export default Footer;