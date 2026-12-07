import { useEffect, useRef, useState } from "react";
import "../style/navbar.css";
import { languageOptions } from "../languageResources.js";
import { useLanguage } from "../useLanguage.js";

function Nav({ isOpen, onNavigate }) {
    const { language, changeLanguage, translate } = useLanguage();
    const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
    const languageMenuRef = useRef(null);
    const languageButtonRef = useRef(null);
    const selectedLanguage = languageOptions.find((option) => option.code === language);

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
            className={`navigation${isOpen ? " navigation--open" : ""}`}
            id="navigation-principale"
            aria-label={translate("header.navigationLabel")}
            data-i18n-aria-label="header.navigationLabel"
        >
            <a href="#accueil" onClick={handleNavigate} data-i18n="header.home">{translate("header.home")}</a>
            <a href="#histoire" onClick={handleNavigate} data-i18n="header.history">{translate("header.history")}</a>
            <a href="#services" onClick={handleNavigate} data-i18n="header.services">{translate("header.services")}</a>
            <a href="#products" onClick={handleNavigate} data-i18n="header.products">{translate("header.products")}</a>
            <a href="#payment" onClick={handleNavigate} data-i18n="header.payment">{translate("header.payment")}</a>
            <a href="#testimonials" onClick={handleNavigate} data-i18n="header.testimonials">{translate("header.testimonials")}</a>
            <a href="#infos-pratiques" onClick={handleNavigate} data-i18n="header.practicalInformation">{translate("header.practicalInformation")}</a>
            <a href="#contact" onClick={handleNavigate} data-i18n="header.contact">{translate("header.contact")}</a>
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