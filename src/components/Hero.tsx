import "./Hero.css";

const stats = [
  { value: "15+", label: "Années d'excellence" },
  { value: "4.9", label: "Note clients" },
  { value: "2", label: "Services premium" },
];

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__content">
        <div className="hero__text">
          <span className="hero__badge">
            Cuisine française · Traiteur événementiel
          </span>
          <p className="hero__eyebrow">Bienvenue à</p>
          <h1 className="hero__title">La Terrasse</h1>
          <p className="hero__description">
            Une table où l'élégance rencontre la générosité. Restaurant
            gastronomique et service traiteur pour vos moments les plus
            précieux.
          </p>
          <div className="hero__actions">
            <a href="#menus" className="btn btn--primary">
              Découvrir la carte
            </a>
            <a href="#contact" className="btn btn--outline">
              Réserver
            </a>
          </div>
        </div>

        <div className="hero__card">
          <div className="hero__card-image" aria-hidden="true" />
          <div className="hero__card-body">
            <span className="hero__card-tag">Chef's selection</span>
            <h3>Menu du jour</h3>
            <p>Foie gras poêlé · Magret de canard · Mousse au chocolat</p>
            <a href="#menus" className="hero__card-link">
              Voir les menus →
            </a>
          </div>
        </div>
      </div>

      <div className="container hero__stats">
        {stats.map((stat) => (
          <div key={stat.label} className="hero__stat">
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
