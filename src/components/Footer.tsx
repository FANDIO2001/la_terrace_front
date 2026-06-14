import "./Footer.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#" className="footer__logo">
            <span className="footer__logo-mark">LT</span>
            <strong>La Terrasse</strong>
          </a>
          <p>
            Restaurant gastronomique & service traiteur. L'excellence au cœur de
            chaque assiette.
          </p>
        </div>

        <div className="footer__col">
          <h4>Services</h4>
          <ul>
            <li>
              <a href="#services">Restauration</a>
            </li>
            <li>
              <a href="#services">Traiteur</a>
            </li>
            <li>
              <a href="#services">Événementiel</a>
            </li>
            <li>
              <a href="#menus">Carte du jour</a>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Entreprise</h4>
          <ul>
            <li>
              <a href="#about">À propos</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
            <li>
              <a href="#">Mentions légales</a>
            </li>
            <li>
              <a href="#">Confidentialité</a>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Suivez-nous</h4>
          <div className="footer__social">
            <a href="#" aria-label="Facebook">
              Fb
            </a>
            <a href="#" aria-label="Instagram">
              Ig
            </a>
            <a href="#" aria-label="LinkedIn">
              In
            </a>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>&copy; {year} La Terrasse. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
