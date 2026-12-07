import { useState } from "react";
import "../style/header.css";
import Nav from "./Navbar.jsx";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="entete">
            <a className="marque" href="#accueil" aria-label="Aux Délices De La Place">
                <span className="marque-symbole" aria-hidden="true">ADP</span>
                <span className="marque-nom">Aux Délices<br />De La Place</span>
            </a>
            <button
                className="menu-toggle"
                type="button"
                aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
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