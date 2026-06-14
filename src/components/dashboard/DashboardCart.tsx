import './DashboardCart.css'

interface CartItem {
  id: number
  name: string
  type: 'menu' | 'plat' | 'traiteur'
  quantity: number
  unitPrice: number
}

const MOCK_CART: CartItem[] = [
  { id: 1, name: 'Menu du jour — Formule Déjeuner', type: 'menu', quantity: 2, unitPrice: 18.5 },
  { id: 2, name: 'Salade César maison', type: 'plat', quantity: 1, unitPrice: 12 },
  { id: 3, name: 'Plateau traiteur 10 personnes', type: 'traiteur', quantity: 1, unitPrice: 89 },
]

const TYPE_LABELS: Record<CartItem['type'], string> = {
  menu: 'Menu',
  plat: 'Plat',
  traiteur: 'Traiteur',
}

export function DashboardCart() {
  const subtotal = MOCK_CART.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
  const delivery = subtotal >= 80 ? 0 : 5.9
  const total = subtotal + delivery

  return (
    <div className="dash-cart">
      <section className="dash-panel dash-panel--elevated dash-cart__main">
        <header className="dash-panel__header">
          <div>
            <span className="dash-panel__eyebrow">Panier</span>
            <h2>{MOCK_CART.length} article{MOCK_CART.length > 1 ? 's' : ''}</h2>
          </div>
          <button type="button" className="btn btn--ghost btn--sm">Vider le panier</button>
        </header>

        {MOCK_CART.length === 0 ? (
          <div className="dash-empty">
            <p>Votre panier est vide.</p>
            <button type="button" className="btn btn--primary btn--sm">Voir la carte</button>
          </div>
        ) : (
          <ul className="dash-cart__list">
            {MOCK_CART.map((item) => (
              <li key={item.id} className="dash-cart__item">
                <div className="dash-cart__item-info">
                  <span className="dash-cart__item-type">{TYPE_LABELS[item.type]}</span>
                  <h3>{item.name}</h3>
                  <p className="dash-cart__item-price">{item.unitPrice.toFixed(2)} € / unité</p>
                </div>
                <div className="dash-cart__item-actions">
                  <div className="dash-cart__qty">
                    <button type="button" aria-label="Diminuer">−</button>
                    <span>{item.quantity}</span>
                    <button type="button" aria-label="Augmenter">+</button>
                  </div>
                  <p className="dash-cart__item-total">{(item.quantity * item.unitPrice).toFixed(2)} €</p>
                  <button type="button" className="dash-cart__remove" aria-label="Retirer">×</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <aside className="dash-panel dash-panel--elevated dash-cart__summary">
        <header className="dash-panel__header dash-panel__header--stacked">
          <div>
            <span className="dash-panel__eyebrow">Récapitulatif</span>
            <h2>Total</h2>
          </div>
        </header>

        <dl className="dash-cart__totals">
          <div>
            <dt>Sous-total</dt>
            <dd>{subtotal.toFixed(2)} €</dd>
          </div>
          <div>
            <dt>Livraison</dt>
            <dd>{delivery === 0 ? 'Gratuite' : `${delivery.toFixed(2)} €`}</dd>
          </div>
          <div className="dash-cart__totals-grand">
            <dt>Total</dt>
            <dd>{total.toFixed(2)} €</dd>
          </div>
        </dl>

        <button type="button" className="btn btn--primary btn--sm dash-cart__checkout">
          Passer la commande
        </button>
        <p className="dash-cart__note">Livraison gratuite à partir de 80 €</p>
      </aside>
    </div>
  )
}
