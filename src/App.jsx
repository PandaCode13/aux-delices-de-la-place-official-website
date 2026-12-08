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
import { LanguageProvider } from "./i18n.jsx";

function App() {
  return (
    <LanguageProvider>
      <div className="App">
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
      </div>
    </LanguageProvider>
  );
}

export default App;
