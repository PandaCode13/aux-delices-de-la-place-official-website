import "./App.css";
import Header from "./components/header";
import HeroPage from "./components/hero-section.jsx";
import Histoire from "./components/Histoire.jsx";
import Services from "./components/services.jsx";
import Footer from "./components/footer.jsx";

function App() {
  return (
    <div className="App">
      <Header />
      <HeroPage />
      <Histoire />
      <Services />
      <Footer />
    </div>
  );
}

export default App;
