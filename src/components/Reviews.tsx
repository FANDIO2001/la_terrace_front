import "./Reviews.css";

interface Review {
  id: number;
  name: string;
  role: string;
  content: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Marie Dupont",
    role: "Cliente régulière",
    content:
      "Une expérience gastronomique mémorable. Le service est attentionné, les plats sublimes et l'ambiance parfaite pour un dîner en amoureux.",
  },
  {
    id: 2,
    name: "Pierre Bernard",
    role: "Passionné de gastronomie",
    content:
      "La Terrasse figure parmi mes adresses favorites. Produits d'exception, créativité au rendez-vous et équipe d'une grande professionnalité.",
  },
  {
    id: 3,
    name: "Sophie Moreau",
    role: "Organisatrice d'événements",
    content:
      "Notre mariage a été un succès grâce à leur service traiteur. Cuisine raffinée, présentation soignée — nos invités en parlent encore.",
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="reviews">
      <div className="container">
        <div className="section-header section-header--light">
          <span className="section-tag section-tag--light">Témoignages</span>
          <h2>Ce que disent nos clients</h2>
          <p>
            La confiance de ceux qui partagent notre table est notre plus belle
            récompense.
          </p>
        </div>

        <div className="reviews__grid">
          {reviews.map((review) => (
            <blockquote key={review.id} className="review-card">
              <div className="review-card__stars" aria-label="5 étoiles sur 5">
                {"★★★★★"}
              </div>
              <p className="review-card__text">« {review.content} »</p>
              <footer className="review-card__author">
                <span className="review-card__avatar" aria-hidden="true">
                  {review.name.charAt(0)}
                </span>
                <div>
                  <cite>{review.name}</cite>
                  <span>{review.role}</span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="reviews__cta">
          <p>Vous aussi, partagez votre expérience à La Terrasse</p>
          <button type="button" className="btn btn--primary">
            Laisser un avis
          </button>
        </div>
      </div>
    </section>
  );
}
