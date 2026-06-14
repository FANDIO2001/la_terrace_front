import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardCart } from '../components/dashboard/DashboardCart'
import { DashboardStatistics } from '../components/dashboard/DashboardStatistics'
import { DashboardTopbarActions } from '../components/dashboard/DashboardTopbarActions'
import { DashboardOverview } from '../components/dashboard/DashboardOverview'
import { DashboardPayments } from '../components/dashboard/DashboardPayments'
import { DashboardProfile } from '../components/dashboard/DashboardProfile'
import { DashboardSettings } from '../components/dashboard/DashboardSettings'
import { DashboardSidebar, type DashboardTab } from '../components/dashboard/DashboardSidebar'
import { useAuth } from '../contexts/AuthContext'
import './Dashboard.css'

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

const TAB_TITLES: Record<DashboardTab, string> = {
  overview: 'Tableau de bord',
  statistics: 'Statistiques',
  cart: 'Mon panier',
  reservations: 'Mes réservations',
  orders: 'Mes commandes',
  payments: 'Mes paiements',
  profile: 'Mon profil',
  settings: 'Paramètres',
}

const TAB_SUBTITLES: Record<DashboardTab, string> = {
  overview: 'Vue d\'ensemble de votre activité',
  statistics: 'Analyses et tendances de consommation',
  cart: 'Vos articles sélectionnés',
  reservations: 'Gérez vos tables et événements',
  orders: 'Suivez vos commandes et factures',
  payments: 'Historique des paiements et factures',
  profile: 'Informations personnelles et sécurité',
  settings: 'Notifications et préférences du compte',
}

const MOCK_RESERVATIONS: Reservation[] = [
  {
    id: 1,
    date: '2026-06-20',
    time: '19:30',
    guests: 4,
    status: 'confirmed',
    service: 'Restaurant',
  },
  {
    id: 2,
    date: '2026-06-15',
    time: '12:00',
    guests: 2,
    status: 'completed',
    service: 'Traiteur',
  },
]

const MOCK_ORDERS: Order[] = [
  {
    id: 101,
    date: '2026-06-10',
    total: 85.5,
    status: 'completed',
    items: 3,
  },
  {
    id: 102,
    date: '2026-06-12',
    total: 120,
    status: 'preparing',
    items: 5,
  },
]

function getStatusBadge(status: string) {
  const statusMap: Record<string, { label: string; color: string }> = {
    confirmed: { label: 'Confirmée', color: 'dash-badge--success' },
    pending: { label: 'En attente', color: 'dash-badge--warning' },
    completed: { label: 'Terminée', color: 'dash-badge--neutral' },
    preparing: { label: 'En préparation', color: 'dash-badge--info' },
    ready: { label: 'Prête', color: 'dash-badge--success' },
  }
  return statusMap[status] ?? { label: status, color: 'dash-badge--neutral' }
}

function ReservationList({ items }: { items: Reservation[] }) {
  if (items.length === 0) {
    return (
      <div className="dash-empty">
        <p>Aucune réservation enregistrée.</p>
        <button type="button" className="btn btn--primary btn--sm">Nouvelle réservation</button>
      </div>
    )
  }

  return (
    <ul className="dash-list dash-list--page">
      {items.map((reservation) => {
        const badge = getStatusBadge(reservation.status)
        return (
          <li key={reservation.id} className="dash-list__item dash-list__item--detailed">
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
                {new Date(reservation.date).toLocaleDateString('fr-FR', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })}{' '}
                · {reservation.time} · {reservation.guests} convives
              </p>
              <div className="dash-list__actions">
                <button type="button" className="btn btn--ghost btn--sm">Voir le détail</button>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function OrderList({ items }: { items: Order[] }) {
  if (items.length === 0) {
    return (
      <div className="dash-empty">
        <p>Aucune commande enregistrée.</p>
      </div>
    )
  }

  return (
    <ul className="dash-list dash-list--page">
      {items.map((order) => {
        const badge = getStatusBadge(order.status)
        return (
          <li key={order.id} className="dash-list__item dash-list__item--detailed">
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
              <div className="dash-list__row">
                <p className="dash-list__amount">{order.total.toFixed(2)} €</p>
                <div className="dash-list__actions">
                  <button type="button" className="btn btn--ghost btn--sm">Détails</button>
                  <button type="button" className="btn btn--ghost btn--sm">Facture</button>
                </div>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function formatTodayDate() {
  return new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function Dashboard() {
  const navigate = useNavigate()
  const { user, isAuthenticated, isLoading } = useAuth()
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/connexion')
    }
  }, [isAuthenticated, isLoading, navigate])

  useEffect(() => {
    document.body.classList.add('dashboard-page')
    return () => document.body.classList.remove('dashboard-page')
  }, [])

  if (isLoading || !isAuthenticated || !user) {
    return (
      <div className="dashboard dashboard--loading">
        <div className="dashboard__loader">
          <span className="dashboard__loader-ring" />
          <p>Chargement de votre espace…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <DashboardSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        mobileOpen={mobileNavOpen}
        onMobileClose={() => setMobileNavOpen(false)}
      />

      <div className="dashboard__main">
        <header className="dashboard__topbar">
          <div className="dashboard__topbar-left">
            <button
              type="button"
              className="dashboard__menu-btn"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <span /><span /><span />
            </button>
            <div>
              <p className="dashboard__date">{formatTodayDate()}</p>
              <h1 className="dashboard__title">{TAB_TITLES[activeTab]}</h1>
              <p className="dashboard__subtitle">{TAB_SUBTITLES[activeTab]}</p>
            </div>
          </div>

          <div className="dashboard__topbar-right">
            <DashboardTopbarActions
              user={user}
              onProfileClick={() => setActiveTab('profile')}
            />
          </div>
        </header>

        <div className="dashboard__content">
          {activeTab === 'overview' && (
            <DashboardOverview
              user={user}
              reservations={MOCK_RESERVATIONS}
              orders={MOCK_ORDERS}
              onNavigate={setActiveTab}
              getStatusBadge={getStatusBadge}
            />
          )}

          {activeTab === 'statistics' && <DashboardStatistics />}

          {activeTab === 'cart' && <DashboardCart />}

          {activeTab === 'reservations' && (
            <section className="dash-panel dash-panel--elevated">
              <header className="dash-panel__header">
                <div>
                  <span className="dash-panel__eyebrow">Réservations</span>
                  <h2>Toutes vos réservations</h2>
                </div>
                <button type="button" className="btn btn--primary btn--sm">Nouvelle réservation</button>
              </header>
              <ReservationList items={MOCK_RESERVATIONS} />
            </section>
          )}

          {activeTab === 'orders' && (
            <section className="dash-panel dash-panel--elevated">
              <header className="dash-panel__header">
                <div>
                  <span className="dash-panel__eyebrow">Commandes</span>
                  <h2>Historique des commandes</h2>
                </div>
                <button type="button" className="btn btn--primary btn--sm">Commander</button>
              </header>
              <OrderList items={MOCK_ORDERS} />
            </section>
          )}

          {activeTab === 'payments' && <DashboardPayments />}

          {activeTab === 'profile' && <DashboardProfile />}

          {activeTab === 'settings' && <DashboardSettings />}
        </div>
      </div>
    </div>
  )
}
