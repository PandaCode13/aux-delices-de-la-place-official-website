import { useRef } from "react";
import "../style/footer.css";
import { useLanguage } from "../useLanguage.js";

function Footer({ isCataloguePage = false }) {
  const { language, translate } = useLanguage();
  const legalDialogRef = useRef(null);
  const privacyDialogRef = useRef(null);

  return (
    <footer className="site-footer" dir={language === "ar" ? "rtl" : "ltr"}>
      <div className="site-footer__inner">
        <section className="site-footer__identity" aria-labelledby="footer-brand">
          <p className="site-footer__brand" id="footer-brand">Aux Délices<br />De La Place</p>
          <p className="site-footer__tagline" data-i18n="footer.tagline">{translate("footer.tagline")}</p>
          <nav className="site-footer__socials" aria-label={translate("footer.socialLabel")} data-i18n-aria-label="footer.socialLabel">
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
          <h2 className="site-footer__heading" id="footer-contact" data-i18n="footer.contactHeading">{translate("footer.contactHeading")}</h2>
          <address className="site-footer__contact">
            <a
              href="https://www.google.com/maps/search/?api=1&query=3+place+Jean+Claude+Abrioux+93600+Aulnay-sous-Bois"
              target="_blank"
              rel="noreferrer"
            >
              3 place Jean Claude Abrioux<br />
              93600 Aulnay-sous-Bois
            </a>
            <a href="tel:+33751587790">07 51 58 77 90</a>
            <a href="mailto:douioubourges@gmail.com">douioubourges@gmail.com</a>
          </address>
        </section>

        <section className="site-footer__section" aria-labelledby="footer-services">
          <h2 className="site-footer__heading" id="footer-services" data-i18n="footer.servicesHeading">{translate("footer.servicesHeading")}</h2>
          <ul className="site-footer__list">
            <li data-i18n="footer.services.takeaway">{translate("footer.services.takeaway")}</li>
            <li data-i18n="footer.services.parking">{translate("footer.services.parking")}</li>
            <li data-i18n="footer.services.accessibility">{translate("footer.services.accessibility")}</li>
            <li data-i18n="footer.services.privateEvents">{translate("footer.services.privateEvents")}</li>
            <li data-i18n="footer.services.weddingReceptions">{translate("footer.services.weddingReceptions")}</li>
          </ul>
        </section>

        <section className="site-footer__section" aria-labelledby="footer-payment">
          <h2 className="site-footer__heading" id="footer-payment" data-i18n="footer.paymentHeading">{translate("footer.paymentHeading")}</h2>
          <ul className="site-footer__payment">
            <li data-i18n="footer.payments.cash">{translate("footer.payments.cash")}</li>
            <li data-i18n="footer.payments.cheque">{translate("footer.payments.cheque")}</li>
            <li data-i18n="footer.payments.contactless">{translate("footer.payments.contactless")}</li>
            <li>Visa</li>
            <li>Mastercard</li>
            <li>Tickets Restaurant®</li>
            <li data-i18n="footer.payments.debitCard">{translate("footer.payments.debitCard")}</li>
          </ul>
        </section>
      </div>

      <div className="site-footer__bottom">
        <small>
          © {new Date().getFullYear()} Aux Délices De La Place.{" "}
          <span data-i18n="footer.allRightsReserved">{translate("footer.allRightsReserved")}</span>
        </small>
        <nav className="site-footer__legal" aria-label={translate("footer.legalNavLabel")} data-i18n-aria-label="footer.legalNavLabel">
          <button
            className="site-footer__legal-link"
            type="button"
            onClick={() => legalDialogRef.current?.showModal()}
          >
            {translate("footer.legalNotice")}
          </button>
          <button
            className="site-footer__legal-link"
            type="button"
            onClick={() => privacyDialogRef.current?.showModal()}
          >
            {translate("footer.privacyLink")}
          </button>
          <a
            href={isCataloguePage ? "#top" : "#accueil"}
            className="site-footer__top-link"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 14 6-6 6 6M12 8v12" />
            </svg>
            {translate("footer.backToTop")}
          </a>
        </nav>
      </div>

      <dialog
        className="legal-dialog"
        ref={legalDialogRef}
        aria-labelledby="legal-dialog-title"
      >
        <div className="legal-dialog__header">
          <h2 id="legal-dialog-title">{translate("footer.legalNotice")}</h2>
        </div>
        <dl className="legal-dialog__details">
          <div>
            <dt>{translate("footer.legal.nameForm")}</dt>
            <dd>Aux Délices De La Place</dd>
          </div>
          <div>
            <dt>{translate("footer.legal.owner")}</dt>
            <dd>Rachid &amp; Doriane</dd>
          </div>
          <div>
            <dt>{translate("footer.legal.businessType")}</dt>
            <dd>Boulangerie</dd>
          </div>
          <div>
            <dt>{translate("footer.legal.phone")}</dt>
            <dd><a href="tel:+33751587790">07 51 58 77 90</a></dd>
          </div>
          <div>
            <dt>{translate("footer.legal.email")}</dt>
            <dd><a href="mailto:douioubourges@gmail.com">douioubourges@gmail.com</a></dd>
          </div>
          <div>
            <dt>{translate("footer.legal.registrationAuthority")}</dt>
            <dd>Bobigny, Seine-Saint-Denis</dd>
          </div>
          <div>
            <dt>{translate("footer.legal.registrationNumber")}</dt>
            <dd>838 606 720</dd>
          </div>
          <div>
            <dt>{translate("footer.legal.address")}</dt>
            <dd>3 place Jean Claude Abrioux, 93600 Aulnay-sous-Bois, France</dd>
          </div>
          <div>
            <dt>{translate("footer.legal.host")}</dt>
            <dd>Render Services, Inc. — <a href="https://render.com" target="_blank" rel="noreferrer">render.com</a></dd>
          </div>
        </dl>
        <form method="dialog" className="legal-dialog__actions">
          <button type="submit">{translate("footer.close")}</button>
        </form>
      </dialog>

      <dialog
        className="legal-dialog"
        ref={privacyDialogRef}
        aria-labelledby="privacy-dialog-title"
      >
        <div className="legal-dialog__header">
          <h2 id="privacy-dialog-title">{translate("footer.privacyLink")}</h2>
        </div>
        <div className="privacy-dialog__content">
          <section>
            <h3>{translate("footer.privacy.generalHeading")}</h3>
            <p>
              {translate("footer.privacy.generalText")}{" "}
              <a href="mailto:douioubourges@gmail.com">douioubourges@gmail.com</a>.
            </p>
            <p className="privacy-dialog__verification">
              {translate("footer.privacy.verification")}
            </p>
          </section>

          <section>
            <h3>{translate("footer.privacy.dataHeading")}</h3>
            <p>
              {translate("footer.privacy.hostingData")}
            </p>
            <p>
              {translate("footer.privacy.formData")}{" "}
              <a href={`https://policies.google.com/privacy?hl=${language}`} target="_blank" rel="noreferrer">
                {translate("footer.privacy.googlePrivacy")}
              </a>.
            </p>
            <p>
              {translate("footer.privacy.dataUse")}
            </p>
          </section>

          <section>
            <h3>{translate("footer.privacy.cookiesHeading")}</h3>
            <p>
              {translate("footer.privacy.cookiesServices")}
            </p>
            <p>
              {translate("footer.privacy.cookiesBrowser")}
            </p>
          </section>

          <section>
            <h3>{translate("footer.privacy.rightsHeading")}</h3>
            <p>
              {translate("footer.privacy.rightsText")}
            </p>
            <p>
              {translate("footer.privacy.rightsContact")}{" "}
              <a href="mailto:douioubourges@gmail.com">douioubourges@gmail.com</a>.
            </p>
          </section>
        </div>
        <form method="dialog" className="legal-dialog__actions">
          <button type="submit">{translate("footer.close")}</button>
        </form>
      </dialog>
    </footer>
  );
}

export default Footer;
