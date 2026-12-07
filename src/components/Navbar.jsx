import "../style/navbar.css";

function Nav({ isOpen, onNavigate }) {
    return (
        <nav
            className={`navigation${isOpen ? " navigation--open" : ""}`}
            id="navigation-principale"
            aria-label="Navigation principale"
        >
            <a href="#accueil" onClick={onNavigate}>Accueil</a>
            <a href="#histoire" onClick={onNavigate}>Histoire</a>
            <a href="#services" onClick={onNavigate}>Services</a>
            <a href="#products" onClick={onNavigate}>Produits</a>
            <a href="#payment" onClick={onNavigate}>Paiement</a>
            <a href="#testimonials" onClick={onNavigate}>Avis Clients</a>
            <a href="#infos-pratiques" onClick={onNavigate}>Informations pratiques</a>
            <a href="#contact" onClick={onNavigate}>Contact</a>
        </nav>
    );
}

export default Nav;