import "./App.css";
import Header from "./components/header";
import HeroPage from "./components/hero-section.jsx";
import Histoire from "./components/Histoire.jsx";
import Services from "./components/services.jsx";
import InfosPratiques from "./components/infos-pratiques.jsx";
import Products from "./components/products.jsx";
import Testimonials from "./components/testimonials.jsx";
import Contact from "./components/Contact.jsx";
import OptionsPayments from "./components/options-payments.jsx";
import Footer from "./components/footer.jsx";
import CataloguePage from "./components/CataloguePage.jsx";
import { LanguageProvider } from "./i18n.jsx";

function App({ isCataloguePage: prerenderedCataloguePage } = {}) {
  const pathname =
    typeof window === "undefined" ? "/" : window.location.pathname;
  const isCataloguePage =
    prerenderedCataloguePage ?? pathname.replace(/\/+$/, "") === "/catalogue";

  return (
    <LanguageProvider>
      <div className="App">
        {isCataloguePage ? (
          <CataloguePage />
        ) : (
          <>
            <Header />
            <HeroPage />
            <Histoire />
            <Services />
            <OptionsPayments />
            <Products />
            <Testimonials />
            <InfosPratiques />
            <Contact />
            <Footer />
          </>
        )}
      </div>
    </LanguageProvider>
  );
}

export default App;
