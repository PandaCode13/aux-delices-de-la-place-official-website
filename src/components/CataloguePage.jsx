import { useEffect } from "react";
import "../style/products.css";
import Header from "./header.jsx";
import Catalogue from "./catalogue.jsx";
import Footer from "./footer.jsx";
import { useLanguage } from "../useLanguage.js";

function CataloguePage() {
  const { language, translate } = useLanguage();

  useEffect(() => {
    document.title = `${translate("products.cataloguePageTitle")} | Aux Délices De La Place`;
  }, [translate]);

  return (
    <>
      <Header isCataloguePage />
      <main>
        <section
          className="products products--catalogue-page"
          aria-labelledby="catalogue-page-title"
          dir={language === "ar" ? "rtl" : "ltr"}
        >
          <Catalogue showPrompt={false} />
        </section>
      </main>
      <Footer isCataloguePage />
    </>
  );
}

export default CataloguePage;
