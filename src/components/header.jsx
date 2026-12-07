import { useState } from "react";
import "../style/header.css";
import Nav from "./Navbar.jsx";
import { useLanguage } from "../useLanguage.js";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { language, translate } = useLanguage();

    return (
        <header className="entete" dir={language === "ar" ? "rtl" : "ltr"}>
            <a
                className="marque"
                href="#accueil"
                aria-label={translate("header.brand")}
                data-i18n-aria-label="header.brand"
            >
                <span className="marque-symbole" aria-hidden="true">ADP</span>
                <span className="marque-nom" dir="ltr" data-i18n="header.brand">
                    {translate("header.brand")}
                </span>
            </a>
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
            <Nav isOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
        </header>
    );
}

export default Header;