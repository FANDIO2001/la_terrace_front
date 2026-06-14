import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { getUserFirstName, type AuthUser } from '../../lib/auth-storage'
import {
  IconLogout,
  IconSettings,
  IconUser,
  NAV_ICONS,
} from './DashboardIcons'
import './DashboardSidebar.css'

export type DashboardTab = 'overview' | 'statistics' | 'cart' | 'reservations' | 'orders' | 'payments' | 'profile' | 'settings'

type NavTab = 'overview' | 'statistics' | 'cart' | 'reservations' | 'orders' | 'payments'

interface DashboardSidebarProps {
  activeTab: DashboardTab
  onTabChange: (tab: DashboardTab) => void
  mobileOpen: boolean
  onMobileClose: () => void
}

const NAV_ITEMS: { id: NavTab; label: string; description: string }[] = [
  { id: 'overview', label: 'Aperçu', description: 'Vue d\'ensemble' },
  { id: 'statistics', label: 'Statistiques', description: 'Analyses & tendances' },
  { id: 'cart', label: 'Mon panier', description: 'Articles en cours' },
  { id: 'reservations', label: 'Réservations', description: 'Tables & événements' },
  { id: 'orders', label: 'Commandes', description: 'Historique & suivi' },
  { id: 'payments', label: 'Paiements', description: 'Factures & historique' },
]

function getUserRoleLabel(user: AuthUser): string {
  const roleLabels: Record<string, string> = {
    client: 'Client',
    admin: 'Administrateur',
    delivery_driver: 'Livreur',
    manager: 'Manager',
    hr: 'Ressources humaines',
  }

  const categoryLabels: Record<string, string> = {
    simple: 'Membre',
    standard: 'Membre Standard',
    vip: 'Membre VIP',
  }

  if (user.role && user.role !== 'client') {
    return roleLabels[user.role] ?? user.role
  }

  if (user.client_category) {
    return categoryLabels[user.client_category] ?? 'Client'
  }

  return 'Client'
}

function IconChevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`dash-sidebar__chevron ${open ? 'dash-sidebar__chevron--open' : ''}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

export function DashboardSidebar({
  activeTab,
  onTabChange,
  mobileOpen,
  onMobileClose,
}: DashboardSidebarProps) {
  const { user, logout } = useAuth()
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!userMenuOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [userMenuOpen])

  useEffect(() => {
    setUserMenuOpen(false)
  }, [activeTab, mobileOpen])

  const handleTab = (tab: DashboardTab) => {
    onTabChange(tab)
    onMobileClose()
    setUserMenuOpen(false)
  }

  const handleLogout = async () => {
    setUserMenuOpen(false)
    await logout()
    onMobileClose()
  }

  const isAccountTab = activeTab === 'profile' || activeTab === 'settings'

  return (
    <>
      <div
        className={`dash-sidebar__backdrop ${mobileOpen ? 'dash-sidebar__backdrop--visible' : ''}`}
        onClick={onMobileClose}
        aria-hidden="true"
      />

      <aside className={`dash-sidebar ${mobileOpen ? 'dash-sidebar--open' : ''}`}>
        <div className="dash-sidebar__inner">
          <div className="dash-sidebar__brand">
            <Link to="/" className="dash-sidebar__logo" onClick={onMobileClose}>
              <span className="dash-sidebar__logo-mark">LT</span>
              <span className="dash-sidebar__logo-text">
                <strong>La Terrasse</strong>
                <small>Restaurant & Traiteur</small>
              </span>
            </Link>
            <button
              type="button"
              className="dash-sidebar__close"
              onClick={onMobileClose}
              aria-label="Fermer le menu"
            >
              ×
            </button>
          </div>

          <div className="dash-sidebar__section">
            <p className="dash-sidebar__section-label">Navigation</p>
            <nav className="dash-sidebar__nav">
              {NAV_ITEMS.map((item) => {
                const Icon = NAV_ICONS[item.id]
                if (!Icon) return null
                const isActive = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`dash-sidebar__link ${isActive ? 'dash-sidebar__link--active' : ''}`}
                    onClick={() => handleTab(item.id)}
                  >
                    <span className="dash-sidebar__link-icon">
                      <Icon />
                    </span>
                    <span className="dash-sidebar__link-text">
                      <span className="dash-sidebar__link-label">{item.label}</span>
                      <span className="dash-sidebar__link-desc">{item.description}</span>
                    </span>
                    {isActive && <span className="dash-sidebar__link-indicator" />}
                  </button>
                )
              })}
            </nav>
          </div>

          {user && (
            <div className="dash-sidebar__bottom" ref={menuRef}>
              <div className={`dash-sidebar__dropdown ${userMenuOpen ? 'dash-sidebar__dropdown--open' : ''}`}>
                <button
                  type="button"
                  className={`dash-sidebar__dropdown-item ${activeTab === 'profile' ? 'dash-sidebar__dropdown-item--active' : ''}`}
                  onClick={() => handleTab('profile')}
                >
                  <IconUser />
                  <span>Mon profil</span>
                </button>
                <button
                  type="button"
                  className={`dash-sidebar__dropdown-item ${activeTab === 'settings' ? 'dash-sidebar__dropdown-item--active' : ''}`}
                  onClick={() => handleTab('settings')}
                >
                  <IconSettings />
                  <span>Paramètres</span>
                </button>
                <button
                  type="button"
                  className="dash-sidebar__dropdown-item dash-sidebar__dropdown-item--danger"
                  onClick={handleLogout}
                >
                  <IconLogout />
                  <span>Déconnexion</span>
                </button>
              </div>

              <button
                type="button"
                className={`dash-sidebar__profile-trigger ${userMenuOpen || isAccountTab ? 'dash-sidebar__profile-trigger--active' : ''}`}
                onClick={() => setUserMenuOpen((open) => !open)}
                aria-expanded={userMenuOpen}
                aria-haspopup="true"
              >
                <div className="dash-sidebar__avatar" aria-hidden="true">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="dash-sidebar__profile-info">
                  <p className="dash-sidebar__user-name">{getUserFirstName(user.name)}</p>
                  <p className="dash-sidebar__user-role">{getUserRoleLabel(user)}</p>
                </div>
                <IconChevron open={userMenuOpen} />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
