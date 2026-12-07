import "../style/navbar.css";

function Nav() {
    return (
        <nav className="navigation" aria-label="Navigation principale">
            <a href="#accueil">Accueil</a>
            <a href="#histoire">Histoire</a>
            <a href="#products">Produits</a>
            <a href="#payment">Paiement</a>
            <a href="#services">Services</a>
            <a href="#infos-pratiques">Informations pratiques</a>
            <a href="#contact">Contact</a>
        </nav>
    );
}

export default Nav;