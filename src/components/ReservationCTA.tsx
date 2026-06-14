import "./ReservationCTA.css";

const contactInfo = [
  { label: "Téléphone", value: "+33 1 42 00 00 00", icon: "📞" },
  { label: "E-mail", value: "contact@laterasse.fr", icon: "✉️" },
  {
    label: "Adresse",
    value: "123 Rue de la Gastronomie, 75000 Paris",
    icon: "📍",
  },
  { label: "Horaires", value: "Lun – Dim · 12h – 23h", icon: "🕐" },
];

export function ReservationCTA() {
  return (
    <section id="contact" className="contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          <span className="section-tag">Contact & réservation</span>
          <h2>Prêt à vivre l'expérience La Terrasse ?</h2>
          <p>
            Réservez votre table ou demandez un devis traiteur. Notre équipe
            vous répond sous 24 heures.
          </p>
          <div className="contact__actions">
            <a href="#contact" className="btn btn--primary">
              Réserver maintenant
            </a>
            <a href="mailto:contact@laterasse.fr" className="btn btn--ghost">
              Nous écrire
            </a>
          </div>
        </div>

        <div className="contact__cards">
          {contactInfo.map((item) => (
            <div key={item.label} className="contact__card">
              <span className="contact__icon" aria-hidden="true">
                {item.icon}
              </span>
              <div>
                <h4>{item.label}</h4>
                <p>{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
