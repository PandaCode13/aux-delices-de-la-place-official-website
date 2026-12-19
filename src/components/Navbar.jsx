import { useEffect, useRef, useState } from "react";
import "../style/navbar.css";
import { languageOptions } from "../languageResources.js";
import { useLanguage } from "../useLanguage.js";

const appearanceOptions = [
  { value: "light", label: "Clair" },
  { value: "dark", label: "Sombre" },
  { value: "contrast", label: "Noir et blanc" },
];

function AppearancePicker() {
  const [appearance, setAppearance] = useState("light");

  useEffect(() => {
    const savedAppearance = window.localStorage.getItem("site-appearance");
    if (appearanceOptions.some(({ value }) => value === savedAppearance)) {
      setAppearance(savedAppearance);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = appearance;
    window.localStorage.setItem("site-appearance", appearance);
  }, [appearance]);

  return (
    <fieldset className="navigation__appearance">
      <legend>Apparence</legend>
      <select
        className="navigation__appearance-select"
        aria-label="Apparence"
        value={appearance}
        onChange={(event) => setAppearance(event.target.value)}
      >
        {appearanceOptions.map(({ value, label }) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
      <div className="navigation__appearance-options">
        {appearanceOptions.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={appearance === value}
            onClick={() => setAppearance(value)}
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Nav({ isOpen, isCataloguePage = false, onNavigate }) {
  const { language, changeLanguage, translate } = useLanguage();
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const languageMenuRef = useRef(null);
  const languageButtonRef = useRef(null);
  const selectedLanguage = languageOptions.find(
    (option) => option.code === language,
  );
  const homeAnchor = (anchor) =>
    isCataloguePage ? `/?lang=${language}#${anchor}` : `#${anchor}`;

  useEffect(() => {
    if (!languageMenuOpen) {
      return undefined;
    }

    function closeOnOutsideClick(event) {
      if (!languageMenuRef.current?.contains(event.target)) {
        setLanguageMenuOpen(false);
      }
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setLanguageMenuOpen(false);
        languageButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [languageMenuOpen]);

  function handleNavigate() {
    setLanguageMenuOpen(false);
    onNavigate();
  }

  return (
    <nav
      className={`navigation${isOpen ? " navigation--open" : ""}${isCataloguePage ? " navigation--catalogue" : ""}`}
      id="navigation-principale"
      aria-label={translate("header.navigationLabel")}
      data-i18n-aria-label="header.navigationLabel"
    >
      {isCataloguePage ? (
        <a
          href={homeAnchor("accueil")}
          onClick={handleNavigate}
          data-i18n="header.returnHome"
        >
          {translate("header.returnHome")}
        </a>
      ) : (
        <>
          <a href={homeAnchor("accueil")} onClick={handleNavigate} data-i18n="header.home">
            {translate("header.home")}
          </a>
          <a href={homeAnchor("histoire")} onClick={handleNavigate} data-i18n="header.history">
            {translate("header.history")}
          </a>
          <a href={homeAnchor("services")} onClick={handleNavigate} data-i18n="header.services">
            {translate("header.services")}
          </a>
          <a href={homeAnchor("payment")} onClick={handleNavigate} data-i18n="header.payment">
            {translate("header.payment")}
          </a>
          <a href={homeAnchor("products")} onClick={handleNavigate} data-i18n="header.products">
            {translate("header.products")}
          </a>
          <a href={homeAnchor("avis")} onClick={handleNavigate} data-i18n="header.testimonials">
            {translate("header.testimonials")}
          </a>
          <a
            href={homeAnchor("infos-pratiques")}
            onClick={handleNavigate}
            data-i18n="header.practicalInformation"
          >
            {translate("header.practicalInformation")}
          </a>
          <a href={homeAnchor("contact")} onClick={handleNavigate} data-i18n="header.contact">
            {translate("header.contact")}
          </a>
        </>
      )}
      <AppearancePicker />
      <div className="navigation__language">
        <span
          className="navigation__language-label"
          id="language-picker-label"
          data-i18n="header.selectLanguage"
        >
          {translate("header.selectLanguage")}
        </span>
        <div className="navigation__language-menu" ref={languageMenuRef}>
          <button
            className="navigation__language-toggle"
            type="button"
            ref={languageButtonRef}
            aria-labelledby="language-picker-label language-current-name"
            aria-expanded={languageMenuOpen}
            aria-controls="language-options"
            onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
          >
            <img
              className="navigation__language-flag"
              src={selectedLanguage.flag}
              alt=""
              width="32"
              height="24"
            />
            <span id="language-current-name">{selectedLanguage.name}</span>
            <span className="navigation__language-chevron" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </button>
          <ul
            className="navigation__language-options"
            id="language-options"
            hidden={!languageMenuOpen}
          >
            {languageOptions.map(({ code, name, flag }) => (
              <li key={code}>
                <button
                  type="button"
                  className="navigation__language-option"
                  aria-pressed={language === code}
                  onClick={() => {
                    changeLanguage(code);
                    setLanguageMenuOpen(false);
                    languageButtonRef.current?.focus();
                  }}
                >
                  <img
                    className="navigation__language-flag"
                    src={flag}
                    alt=""
                    width="32"
                    height="24"
                  />
                  <span>{name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
