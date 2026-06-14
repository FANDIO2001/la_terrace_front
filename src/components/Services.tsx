import "./Services.css";

interface Service {
  id: number;
  title: string;
  description: string;
  details: string[];
  accent: string;
}

const services: Service[] = [
  {
    id: 1,
    title: "Restauration",
    description:
      "Une cuisine raffinée servie sur place ou à emporter, dans un cadre chaleureux.",
    details: ["Menu gastronomique", "Chef expérimenté", "Produits frais"],
    accent: "01",
  },
  {
    id: 2,
    title: "Traiteur",
    description:
      "Buffets, cocktails et formules sur mesure pour vos événements privés ou professionnels.",
    details: ["Menus personnalisés", "Livraison & service", "Équipe dédiée"],
    accent: "02",
  },
  {
    id: 3,
    title: "Événementiel",
    description:
      "Mariages, séminaires et réceptions orchestrés avec soin, du menu à la logistique.",
    details: ["Mariages & fêtes", "Entreprises", "Formules VIP"],
    accent: "03",
  },
  {
    id: 4,
    title: "Cave & pairings",
    description:
      "Une sélection de vins soigneusement choisie pour sublimer chaque plat.",
    details: ["Conseils sommelier", "Dégustations", "Accords mets-vins"],
    accent: "04",
  },
];

export function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Nos expertises</span>
          <h2>Des expériences culinaires sur mesure</h2>
          <p>
            Restaurant, traiteur et événementiel : un même savoir-faire au
            service de vos envies, du déjeuner du quotidien au grand banquet.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service) => (
            <article key={service.id} className="service-card">
              <span className="service-card__number">{service.accent}</span>
              <h3>{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>
              <ul className="service-card__list">
                {service.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <a href="#contact" className="service-card__link">
                En savoir plus
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
