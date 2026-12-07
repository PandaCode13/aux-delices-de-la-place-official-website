import "../style/header.css";
import Nav from "./Navbar.jsx";

function Header() {
    return (
        <header className="entete">
            <a className="marque" href="#accueil" aria-label="Aux Délices De La Place">
                <span className="marque-symbole" aria-hidden="true">ADP</span>
                <span className="marque-nom">Aux Délices<br />De La Place</span>
            </a>
            <Nav />
        </header>
    );
}

export default Header;