import "./About.css";

const features = [
  { value: "50+", label: "Créations signature" },
  { value: "1000+", label: "Clients fidèles" },
  { value: "15+", label: "Années d'expérience" },
  { value: "4.9/5", label: "Satisfaction" },
];

export function About() {
  return (
    <section id="about" className="about">
      <div className="container about__grid">
        <div className="about__visual">
          <div className="about__image" aria-hidden="true" />
          <div className="about__floating">
            <span className="about__floating-value">★ 4.9</span>
            <span className="about__floating-label">Excellence reconnue</span>
          </div>
        </div>

        <div className="about__content">
          <span className="section-tag section-tag--light">Notre histoire</span>
          <h2>L'art de recevoir, depuis plus de 15 ans</h2>
          <p>
            La Terrasse incarne une gastronomie française authentique et
            généreuse. Chaque assiette raconte une histoire, chaque service est
            pensé pour créer un moment mémorable.
          </p>
          <p>
            Notre chef et son équipe sélectionnent les meilleurs produits pour
            composer des menus qui marient tradition et créativité — en salle
            comme en traiteur.
          </p>

          <div className="about__features">
            {features.map((feature) => (
              <div key={feature.label} className="about__feature">
                <strong>{feature.value}</strong>
                <span>{feature.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
