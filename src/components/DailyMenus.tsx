import "./DailyMenus.css";

interface MenuItem {
  name: string;
  description: string;
}

interface Menu {
  id: number;
  title: string;
  type: string;
  price: string;
  items: MenuItem[];
  featured?: boolean;
}

const menus: Menu[] = [
  {
    id: 1,
    title: "Menu Découverte",
    type: "Entrée · Plat · Dessert",
    price: "42 €",
    featured: true,
    items: [
      {
        name: "Foie gras poêlé",
        description: "Sur brioche toastée et confit d'oignons",
      },
      {
        name: "Magret de canard",
        description: "Sauce aux cerises, légumes de saison",
      },
      {
        name: "Mousse au chocolat noir",
        description: "Coulis de fruits rouges",
      },
    ],
  },
  {
    id: 2,
    title: "Menu Gastronomique",
    type: "Entrée · 2 Plats · Dessert",
    price: "68 €",
    featured: true,
    items: [
      {
        name: "Huîtres du jour",
        description: "Accompagnement citron & pain beurre",
      },
      { name: "Turbot rôti", description: "Beurre blanc, asperges vertes" },
      { name: "Homard Thermidor", description: "Gratiné au comté" },
      { name: "Crème brûlée vanille", description: "Vanille de Tahiti" },
    ],
  },
  {
    id: 3,
    title: "Menu Végétal",
    type: "Formule 100 % végétarienne",
    price: "38 €",
    items: [
      {
        name: "Tarte fine aux légumes",
        description: "Chèvre frais et herbes du jardin",
      },
      {
        name: "Risotto aux champignons",
        description: "Cèpes, girolles et huile de truffe",
      },
      { name: "Soufflé Grand Marnier", description: "Sauce passion" },
    ],
  },
];

export function DailyMenus() {
  return (
    <section id="menus" className="menus">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Carte du jour</span>
          <h2>Nos menus de saison</h2>
          <p>
            Des compositions renouvelées régulièrement, élaborées à partir de
            produits frais et de fournisseurs de confiance.
          </p>
        </div>

        <div className="menus__grid">
          {menus.map((menu) => (
            <article
              key={menu.id}
              className={`menu-card ${menu.featured ? "menu-card--featured" : ""}`}
            >
              <div className="menu-card__head">
                <div>
                  <h3>{menu.title}</h3>
                  <p className="menu-card__type">{menu.type}</p>
                </div>
                <span className="menu-card__price">{menu.price}</span>
              </div>

              {menu.featured ? (
                <span className="menu-card__badge">Sélection du chef</span>
              ) : (
                <span
                  className="menu-card__badge menu-card__badge--placeholder"
                  aria-hidden="true"
                />
              )}

              <ul className="menu-card__items">
                {menu.items.map((item) => (
                  <li key={item.name} className="menu-card__item">
                    <span className="menu-card__item-name">{item.name}</span>
                    <span className="menu-card__item-desc">
                      {item.description}
                    </span>
                  </li>
                ))}
              </ul>

              <button type="button" className="btn btn--dark menu-card__btn">
                Commander
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
