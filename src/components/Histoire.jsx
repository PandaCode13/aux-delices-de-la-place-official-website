import facadeImage from "../photos/Façade.jpg";
import "../style/histoire.css";

function Histoire() {
  return (
    <section className="histoire" id="histoire">
      <h2>Notre Histoire</h2>
      <div className="histoire__content">
        <figure className="histoire__figure">
          <img
            src={facadeImage}
            alt="Façade de la boulangerie Aux Délices De La Place"
            loading="lazy"
          />
          <figcaption>La façade de notre boulangerie</figcaption>
        </figure>
        <div className="histoire__text">
          <p>
            Depuis la fin de Novembre 2017, Rachid et Doriane crée leur propre
            boulangerie à l'adresse 3 Jean claude Abrioux 93600
            Aulnay-sous-Bois. Ils ont commencé avec un petit local et une équipe
            passionnée, déterminée à offrir des produits de qualité à leurs
            clients.
          </p>
          <p>
            Au fil des années, cette boulangerie vous propose une large gamme de
            produits, allant des pains & venoisseries aux pâtisseries et
            créations gourmandes. Chaque produit est préparé avec soin, en
            utilisant des ingrédients frais et de qualité, pour garantir une
            expérience gustative exceptionnelle.
          </p>
          <p>
            Venez découvrir notre histoire et nos produits, et laissez-vous
            séduire par la passion et le savoir-faire qui se cachent derrière
            chaque création.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Histoire;
