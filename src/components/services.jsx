import "../style/services.css";

function Services() {
  const services = [
    {
      title: "À emporter",
      text: "Retirez vos pains, viennoiseries et pâtisseries directement en boutique.",
      icon: "🥡",
    },
    {
      title: "Parking",
      text: "Un parking en libre-service facilite votre passage dans notre quartier.",
      icon: "🅿️",
    },
    {
      title: "Accessibilité PMR",
      text: "Notre établissement accueille les personnes à mobilité réduite.",
      icon: "♿",
    },
    {
      title: "Événements privés",
      text: "Un savoir-faire gourmand pour accompagner vos réunions et moments privés.",
      icon: "🎉",
    },
    {
      title: "Réceptions",
      text: "Pâtisseries, douceurs et pièces montées pour vos réceptions de mariage.",
      icon: "💍",
    },
  ];

  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="services__header">
        <p className="services__eyebrow">À votre service</p>
        <h2 id="services-title">Nos services</h2>
        <p className="services__intro">
          Des services pensés pour vous accueillir simplement,
          vous accompagner au quotidien et rendre vos événements mémorables.
        </p>
      </div>

      <div className="services__grid">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <div className="service-card__icon" aria-hidden="true">
              <span>{service.icon}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;