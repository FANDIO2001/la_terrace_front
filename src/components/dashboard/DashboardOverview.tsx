import type { AuthUser } from '../../lib/auth-storage'
import { IconCalendar, IconOrders, IconSparkle } from './DashboardIcons'
import './DashboardOverview.css'

interface Reservation {
  id: number
  date: string
  time: string
  guests: number
  status: 'confirmed' | 'pending' | 'completed'
  service: string
}

interface Order {
  id: number
  date: string
  total: number
  status: 'pending' | 'preparing' | 'ready' | 'completed'
  items: number
}

interface DashboardOverviewProps {
  user: AuthUser
  reservations: Reservation[]
  orders: Order[]
  onNavigate: (tab: 'reservations' | 'orders') => void
  getStatusBadge: (status: string) => { label: string; color: string }
}

const CATEGORY_LABELS: Record<string, string> = {
  simple: 'Membre',
  standard: 'Standard',
  vip: 'VIP',
}

export function DashboardOverview({
  user,
  reservations,
  orders,
  onNavigate,
  getStatusBadge,
}: DashboardOverviewProps) {
  const upcoming = reservations.filter((r) => r.status !== 'completed')
  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0)
  const category = user.client_category ? CATEGORY_LABELS[user.client_category] ?? user.client_category : 'Membre'
  const firstName = user.name.trim().split(/\s+/)[0]

  return (
    <div className="dash-overview">
      <section className="dash-welcome">
        <div className="dash-welcome__content">
          <span className="dash-welcome__eyebrow">Espace personnel</span>
          <h2 className="dash-welcome__title">
            Bonjour, {firstName}
          </h2>
          <p className="dash-welcome__text">
            Retrouvez vos réservations, commandes et avantages fidélité en un seul endroit.
          </p>
        </div>
        <div className="dash-welcome__badge">
          <IconSparkle />
          <div>
            <span>Programme fidélité</span>
            <strong>{category}</strong>
          </div>
        </div>
      </section>

      <div className="dash-overview__stats">
        <article className="dash-stat dash-stat--forest">
          <div className="dash-stat__icon"><IconCalendar /></div>
          <div>
            <span className="dash-stat__label">Réservations</span>
            <strong className="dash-stat__value">{reservations.length}</strong>
          </div>
        </article>
        <article className="dash-stat dash-stat--terracotta">
          <div className="dash-stat__icon"><IconOrders /></div>
          <div>
            <span className="dash-stat__label">Commandes</span>
            <strong className="dash-stat__value">{orders.length}</strong>
          </div>
        </article>
        <article className="dash-stat dash-stat--gold">
          <div className="dash-stat__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M12 3v18M7 8h10a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h10" />
            </svg>
          </div>
          <div>
            <span className="dash-stat__label">Total dépensé</span>
            <strong className="dash-stat__value">{totalSpent.toFixed(2)} €</strong>
          </div>
        </article>
        <article className="dash-stat dash-stat--vip">
          <div className="dash-stat__icon"><IconSparkle /></div>
          <div>
            <span className="dash-stat__label">Statut</span>
            <strong className="dash-stat__value">{category}</strong>
          </div>
        </article>
      </div>

      <div className="dash-overview__grid">
        <section className="dash-panel dash-panel--elevated">
          <header className="dash-panel__header">
            <div>
              <span className="dash-panel__eyebrow">Agenda</span>
              <h2>Prochaines réservations</h2>
            </div>
            <button type="button" className="dash-panel__link" onClick={() => onNavigate('reservations')}>
              Voir tout
              <span aria-hidden="true">→</span>
            </button>
          </header>

          {upcoming.length === 0 ? (
            <div className="dash-empty">
              <p>Aucune réservation à venir.</p>
              <button type="button" className="btn btn--primary btn--sm">Réserver une table</button>
            </div>
          ) : (
            <ul className="dash-list">
              {upcoming.map((reservation) => {
                const badge = getStatusBadge(reservation.status)
                return (
                  <li key={reservation.id} className="dash-list__item">
                    <div className="dash-list__date">
                      <span className="dash-list__day">
                        {new Date(reservation.date).toLocaleDateString('fr-FR', { day: '2-digit' })}
                      </span>
                      <span className="dash-list__month">
                        {new Date(reservation.date).toLocaleDateString('fr-FR', { month: 'short' })}
                      </span>
                    </div>
                    <div className="dash-list__body">
                      <div className="dash-list__top">
                        <h3>{reservation.service}</h3>
                        <span className={`dash-badge ${badge.color}`}>{badge.label}</span>
                      </div>
                      <p className="dash-list__meta">
                        {reservation.time} · {reservation.guests} convives
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <section className="dash-panel dash-panel--elevated">
          <header className="dash-panel__header">
            <div>
              <span className="dash-panel__eyebrow">Historique</span>
              <h2>Dernières commandes</h2>
            </div>
            <button type="button" className="dash-panel__link" onClick={() => onNavigate('orders')}>
              Voir tout
              <span aria-hidden="true">→</span>
            </button>
          </header>

          {orders.length === 0 ? (
            <div className="dash-empty">
              <p>Vous n&apos;avez pas encore passé de commande.</p>
            </div>
          ) : (
            <ul className="dash-list">
              {orders.slice(0, 3).map((order) => {
                const badge = getStatusBadge(order.status)
                return (
                  <li key={order.id} className="dash-list__item">
                    <div className="dash-list__date dash-list__date--order">
                      <span className="dash-list__order-id">#{order.id}</span>
                    </div>
                    <div className="dash-list__body">
                      <div className="dash-list__top">
                        <h3>Commande traiteur</h3>
                        <span className={`dash-badge ${badge.color}`}>{badge.label}</span>
                      </div>
                      <p className="dash-list__meta">
                        {new Date(order.date).toLocaleDateString('fr-FR')} · {order.items} article
                        {order.items > 1 ? 's' : ''}
                      </p>
                      <p className="dash-list__amount">{order.total.toFixed(2)} €</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
