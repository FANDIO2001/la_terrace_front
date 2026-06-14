import './DashboardStatistics.css'

const MONTHLY_DATA = [
  { month: 'Jan', reservations: 2, orders: 1, spent: 45 },
  { month: 'Fév', reservations: 3, orders: 2, spent: 120 },
  { month: 'Mar', reservations: 1, orders: 3, spent: 95 },
  { month: 'Avr', reservations: 4, orders: 2, spent: 180 },
  { month: 'Mai', reservations: 2, orders: 4, spent: 210 },
  { month: 'Juin', reservations: 3, orders: 2, spent: 165 },
]

export function DashboardStatistics() {
  const totalReservations = MONTHLY_DATA.reduce((s, m) => s + m.reservations, 0)
  const totalOrders = MONTHLY_DATA.reduce((s, m) => s + m.orders, 0)
  const totalSpent = MONTHLY_DATA.reduce((s, m) => s + m.spent, 0)
  const maxSpent = Math.max(...MONTHLY_DATA.map((m) => m.spent))

  return (
    <div className="dash-stats-page">
      <div className="dash-stats-page__kpis">
        <article className="dash-stat dash-stat--forest">
          <span className="dash-stat__label">Réservations (6 mois)</span>
          <strong className="dash-stat__value">{totalReservations}</strong>
        </article>
        <article className="dash-stat dash-stat--terracotta">
          <span className="dash-stat__label">Commandes (6 mois)</span>
          <strong className="dash-stat__value">{totalOrders}</strong>
        </article>
        <article className="dash-stat dash-stat--gold">
          <span className="dash-stat__label">Dépenses totales</span>
          <strong className="dash-stat__value">{totalSpent.toFixed(0)} €</strong>
        </article>
        <article className="dash-stat dash-stat--vip">
          <span className="dash-stat__label">Panier moyen</span>
          <strong className="dash-stat__value">{(totalSpent / totalOrders).toFixed(0)} €</strong>
        </article>
      </div>

      <section className="dash-panel dash-panel--elevated">
        <header className="dash-panel__header dash-panel__header--stacked">
          <div>
            <span className="dash-panel__eyebrow">Tendances</span>
            <h2>Dépenses mensuelles</h2>
            <p>Évolution de vos dépenses sur les 6 derniers mois.</p>
          </div>
        </header>

        <div className="dash-stats-chart">
          {MONTHLY_DATA.map((item) => (
            <div key={item.month} className="dash-stats-chart__col">
              <div className="dash-stats-chart__bar-wrap">
                <div
                  className="dash-stats-chart__bar"
                  style={{ height: `${(item.spent / maxSpent) * 100}%` }}
                  title={`${item.spent} €`}
                />
              </div>
              <span className="dash-stats-chart__label">{item.month}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="dash-panel dash-panel--elevated">
        <header className="dash-panel__header dash-panel__header--stacked">
          <div>
            <span className="dash-panel__eyebrow">Détail</span>
            <h2>Récapitulatif par mois</h2>
          </div>
        </header>

        <div className="dash-stats-table-wrap">
          <table className="dash-stats-table">
            <thead>
              <tr>
                <th>Mois</th>
                <th>Réservations</th>
                <th>Commandes</th>
                <th>Dépenses</th>
              </tr>
            </thead>
            <tbody>
              {MONTHLY_DATA.map((item) => (
                <tr key={item.month}>
                  <td>{item.month}</td>
                  <td>{item.reservations}</td>
                  <td>{item.orders}</td>
                  <td>{item.spent.toFixed(2)} €</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
