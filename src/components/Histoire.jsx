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
            Depuis 1990, Aux Délices de la Place vous accueille avec le sourire
            au cœur d’Aulnay-sous-Bois. 😊
          </p>
          <p>
            Baguette tradition, viennoiseries croustillantes, brioche et
            pâtisseries maison : sans oublier le flan et les créations
            trompe-l’œil qui font plaisir aux gourmands. 🥖🥐🍰
          </p>
          <p>
            Et pour une surprise anti-gaspi, retrouvez aussi nos paniers Too
            Good To Go. 📦
            <br />
            📍 3 place Jean-Claude-Abrioux, 93600 Aulnay-sous-Bois
          </p>
        </div>
      </div>
    </section>
  );
}

export default Histoire;
