import { createContext, useContext, useEffect, useRef, useState } from "react";

const LANGUES = [
  { code: "cs", nom: "Čeština", pays: "cz" },
  { code: "de", nom: "Deutsch", pays: "de" },
  { code: "en", nom: "English", pays: "gb" },
  { code: "es", nom: "Español", pays: "es" },
  { code: "fr", nom: "Français", pays: "fr" },
  { code: "hr", nom: "Hrvatski", pays: "hr" },
  { code: "it", nom: "Italiano", pays: "it" },
  { code: "hu", nom: "Magyar", pays: "hu" },
  { code: "nl", nom: "Nederlands", pays: "nl" },
  { code: "pl", nom: "Polski", pays: "pl" },
  { code: "pt", nom: "Português", pays: "pt" },
  { code: "ro", nom: "Română", pays: "ro" },
  { code: "ru", nom: "Русский", pays: "ru" },
  { code: "sk", nom: "Slovensky", pays: "sk" },
  { code: "tr", nom: "Türkçe", pays: "tr" },
  { code: "uk", nom: "Українська", pays: "ua" },
];

// Une entrée par clé. Si une langue n'a pas la clé, on retombe sur le français.
const TEXTES = {
  fr: {
    titre: "Bienvenue",
    surtitre: "Boulangerie artisanale",
    description: "Aux Délices De La Place, le goût des bonnes choses préparées avec passion.",
    acces: "Accès",
    paiement: "Moyens de paiement",
    services: "Services",
    contact: "Nous contacter",
  },
  en: {
    titre: "Welcome",
    surtitre: "Artisan bakery",
    description: "Aux Délices De La Place — a taste of good things, made with passion.",
    acces: "Directions",
    paiement: "Payment options",
    services: "Services",
    contact: "Contact us",
  },
};

const LangueContext = createContext(null);

function useLangue() {
  return useContext(LangueContext);
}

function drapeau(pays) {
  return `https://flagcdn.com/w40/${pays}.png`;
}

function SelecteurLangue() {
  const { langue, setLangue } = useLangue();
  const [ouvert, setOuvert] = useState(false);
  const ref = useRef(null);
  const courante = LANGUES.find((l) => l.code === langue) ?? LANGUES[4];

  // Fermer en cliquant à l'extérieur ou avec Échap
  useEffect(() => {
    const clic = (e) => ref.current && !ref.current.contains(e.target) && setOuvert(false);
    const touche = (e) => e.key === "Escape" && setOuvert(false);
    document.addEventListener("mousedown", clic);
    document.addEventListener("keydown", touche);
    return () => {
      document.removeEventListener("mousedown", clic);
      document.removeEventListener("keydown", touche);
    };
  }, []);

  return (
    <div className="langue" ref={ref}>
      <button
        type="button"
        className="langue-bouton"
        aria-haspopup="listbox"
        aria-expanded={ouvert}
        onClick={() => setOuvert(!ouvert)}
      >
        <img src={drapeau(courante.pays)} alt="" width="28" height="19" />
        <span>{courante.nom.toUpperCase()}</span>
        <span className="fleche" aria-hidden="true">▾</span>
      </button>

      {ouvert && (
        <ul className="langue-liste" role="listbox">
          {LANGUES.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === langue}>
              <button
                type="button"
                onClick={() => {
                  setLangue(l.code);
                  setOuvert(false);
                }}
              >
                <img src={drapeau(l.pays)} alt="" width="28" height="19" />
                {l.nom}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function System() {
  const [langue, setLangue] = useState(() => localStorage.getItem("langue") || "fr");

  useEffect(() => {
    localStorage.setItem("langue", langue);
    document.documentElement.lang = langue;
  }, [langue]);

  const t = (cle) => TEXTES[langue]?.[cle] ?? TEXTES.fr[cle] ?? cle;

  return (
    <LangueContext.Provider value={{ langue, setLangue, t }}>
      <header className="entete">
        <a className="marque" href="#accueil" aria-label="Aux Délices De La Place">
          <span className="marque-symbole" aria-hidden="true">ADP</span>
          <span className="marque-nom">Aux Délices<br />De La Place</span>
        </a>
        <nav aria-label={langue === "en" ? "Main navigation" : "Navigation principale"}>
          <a href="#map">{t("acces")}</a>
          <a href="#payment">{t("paiement")}</a>
          <a href="#services">{t("services")}</a>
          <a href="#contact">{t("contact")}</a>
        </nav>
        <SelecteurLangue />
      </header>

      <main className="contenu" id="accueil">
        <section className="accueil" aria-labelledby="titre-accueil">
          <p className="accueil-surtitre">{t("surtitre")}</p>
          <h1 id="titre-accueil">{t("titre")}</h1>
          <p className="accueil-description">{t("description")}</p>
        </section>
      </main>
    </LangueContext.Provider>
  );
}