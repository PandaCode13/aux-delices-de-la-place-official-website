import logoPath from "../photos/Logo/Logo official.jpeg";
import { useState } from "react";
import "../style/header.css";
import Nav from "./Navbar.jsx";
import { useLanguage } from "../useLanguage.js";

function Header({ isCataloguePage = false }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const { language, translate } = useLanguage();

    return (
        <header
            className={`entete${isCataloguePage ? " entete--catalogue" : ""}`}
            id={isCataloguePage ? "top" : undefined}
            dir={language === "ar" ? "rtl" : "ltr"}
        >
            <a
                className="marque"
                href={isCataloguePage ? `/?lang=${language}#accueil` : "#accueil"}
                aria-label={translate("header.brand")}
                data-i18n-aria-label="header.brand"
            >
                <img className="marque-symbole" src={logoPath} alt="" />
                <span className="marque-nom" dir="ltr" data-i18n="header.brand">
                    {translate("header.brand")}
                </span>
            </a>
            {!isCataloguePage && (
                <button
                    className="menu-toggle"
                    type="button"
                    aria-label={translate(menuOpen ? "header.closeMenu" : "header.openMenu")}
                    data-i18n-aria-label={menuOpen ? "header.closeMenu" : "header.openMenu"}
                    aria-expanded={menuOpen}
                    aria-controls="navigation-principale"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span className="menu-toggle__line" />
                    <span className="menu-toggle__line" />
                    <span className="menu-toggle__line" />
                </button>
            )}
            <Nav
                isOpen={menuOpen}
                isCataloguePage={isCataloguePage}
                onNavigate={() => setMenuOpen(false)}
            />
        </header>
    );
}

export default Header;