import "../style/options-payments.css";
import { useLanguage } from "../useLanguage.js";

function OptionsPayments() {
  const { language, translate } = useLanguage();

  const paymentOptions = [
    {
      key: "cash",
      icon: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path d="m8 39 22-13 25 14-22 13z" fill="currentColor" opacity=".65" />
          <path d="m8 31 22-13 25 14-22 13z" fill="currentColor" opacity=".8" />
          <path d="m8 23 22-13 25 14-22 13z" fill="currentColor" />
          <path d="m16 23 14-8 17 9-14 8z" fill="none" stroke="white" strokeWidth="2" />
        </svg>
      ),
    },
    {
      key: "cheque",
      icon: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <rect x="7" y="27" width="49" height="29" rx="3" fill="currentColor" />
          <path d="M12 35h39M12 42h24M12 49h17" stroke="white" strokeWidth="2" />
          <path d="m34 28 17-21 5 4-17 21-7 3z" fill="currentColor" stroke="white" strokeWidth="2" />
        </svg>
      ),
    },
    {
      key: "contactless",
      icon: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="27" fill="currentColor" />
          <path d="M25 23a13 13 0 0 1 0 18M32 17a21 21 0 0 1 0 30M18 29a5 5 0 0 1 0 6" fill="none" stroke="white" strokeLinecap="round" strokeWidth="3" />
        </svg>
      ),
    },
    {
      key: "mastercard",
      icon: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <rect x="5" y="14" width="54" height="36" rx="5" fill="currentColor" opacity=".18" />
          <circle cx="27" cy="32" r="11" fill="currentColor" />
          <circle cx="38" cy="32" r="11" fill="currentColor" opacity=".6" />
        </svg>
      ),
    },
    {
      key: "restaurantVoucher",
      icon: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <rect x="10" y="7" width="44" height="50" rx="3" fill="none" stroke="currentColor" strokeWidth="4" />
          <path d="M18 17v30M24 17v30M30 17v30M36 17v30M42 17v30M48 17v30" stroke="currentColor" strokeWidth="2" />
          <path d="M7 17h7M7 47h7M50 17h7M50 47h7" stroke="white" strokeWidth="2" />
        </svg>
      ),
    },
    {
      key: "visa",
      icon: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <rect x="4" y="15" width="56" height="34" rx="9" fill="currentColor" />
          <text x="32" y="38" fill="white" fontFamily="Arial, sans-serif" fontSize="16" fontStyle="italic" fontWeight="700" textAnchor="middle">VISA</text>
        </svg>
      ),
    },
    {
      key: "restaurantCard",
      icon: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <rect x="10" y="7" width="44" height="50" rx="3" fill="none" stroke="currentColor" strokeWidth="4" />
          <path d="M18 18h28M18 25h28M18 32h28M18 39h28M18 46h28" stroke="currentColor" strokeWidth="2" />
          <path d="M7 14h7M7 50h7M50 14h7M50 50h7" stroke="white" strokeWidth="2" />
        </svg>
      ),
    },
    {
      key: "debitCard",
      icon: (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <rect x="6" y="13" width="52" height="38" rx="5" fill="none" stroke="currentColor" strokeWidth="4" />
          <path d="M8 23h48" stroke="currentColor" strokeWidth="5" />
          <text x="32" y="42" fill="currentColor" fontFamily="Arial, sans-serif" fontSize="12" textAnchor="middle">debit</text>
        </svg>
      ),
    },
  ];

  return (
    <section
      className="payment-options"
      id="payment"
      aria-labelledby="payment-options-title"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <header className="payment-options__header">
        <h2 className="payment-options__title" id="payment-options-title">
          <span className="payment-options__title-text" data-i18n="optionsPayments.title">
            {translate("optionsPayments.title")}
          </span>
          <span className="payment-options__available" data-i18n="optionsPayments.available">
            {translate("optionsPayments.available")}
          </span>
        </h2>
        <div className="payment-options__divider" aria-hidden="true" />
      </header>
      <ul className="payment-options__list">
        {paymentOptions.map(({ key, icon }) => (
          <li className="payment-options__item" key={key}>
            <span className="payment-options__icon">{icon}</span>
            <span data-i18n={`optionsPayments.${key}`}>
              {translate(`optionsPayments.${key}`)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default OptionsPayments;