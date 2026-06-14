interface Payment {
  id: number
  date: string
  amount: number
  status: 'paid' | 'pending' | 'failed'
  method: 'card' | 'paypal' | 'bank_transfer'
  description: string
  invoice?: string
}

import './DashboardPayments.css'

const MOCK_PAYMENTS: Payment[] = [
  {
    id: 1,
    date: '2026-06-12',
    amount: 120.0,
    status: 'paid',
    method: 'card',
    description: 'Commande #102 - Traiteur',
    invoice: 'INV-2026-102',
  },
  {
    id: 2,
    date: '2026-06-10',
    amount: 85.5,
    status: 'paid',
    method: 'paypal',
    description: 'Commande #101 - Restaurant',
    invoice: 'INV-2026-101',
  },
  {
    id: 3,
    date: '2026-06-08',
    amount: 45.0,
    status: 'pending',
    method: 'bank_transfer',
    description: 'Réservation table 4 personnes',
    invoice: 'INV-2026-100',
  },
  {
    id: 4,
    date: '2026-06-05',
    amount: 220.0,
    status: 'paid',
    method: 'card',
    description: 'Événementiel - 20 personnes',
    invoice: 'INV-2026-99',
  },
]

export function DashboardPayments() {
  const getStatusColor = (status: string) => {
    const statusMap: Record<string, string> = {
      paid: 'dash-badge--success',
      pending: 'dash-badge--warning',
      failed: 'dash-badge--error',
    }
    return statusMap[status] ?? 'dash-badge--neutral'
  }

  const getStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      paid: 'Payé',
      pending: 'En attente',
      failed: 'Échoué',
    }
    return statusMap[status] ?? status
  }

  const getMethodLabel = (method: string) => {
    const methodMap: Record<string, string> = {
      card: 'Carte bancaire',
      paypal: 'PayPal',
      bank_transfer: 'Virement bancaire',
    }
    return methodMap[method] ?? method
  }

  const getTotalPaid = () => {
    return MOCK_PAYMENTS.filter((p) => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0)
  }

  const getTotalPending = () => {
    return MOCK_PAYMENTS.filter((p) => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0)
  }

  return (
    <div className="dash-payments">
      {/* Summary Cards */}
      <div className="dash-payments__summary">
        <div className="dash-payment-card">
          <div className="dash-payment-card__icon">💳</div>
          <div className="dash-payment-card__info">
            <p className="dash-payment-card__label">Total payé</p>
            <p className="dash-payment-card__value">{getTotalPaid().toFixed(2)}€</p>
          </div>
        </div>

        <div className="dash-payment-card">
          <div className="dash-payment-card__icon">⏳</div>
          <div className="dash-payment-card__info">
            <p className="dash-payment-card__label">En attente</p>
            <p className="dash-payment-card__value">{getTotalPending().toFixed(2)}€</p>
          </div>
        </div>

        <div className="dash-payment-card">
          <div className="dash-payment-card__icon">📊</div>
          <div className="dash-payment-card__info">
            <p className="dash-payment-card__label">Nombre de paiements</p>
            <p className="dash-payment-card__value">{MOCK_PAYMENTS.length}</p>
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="dash-table">
        <div className="dash-table__header">
          <h3 className="dash-table__title">Historique des paiements</h3>
          <button className="dash-table__download">📥 Télécharger les factures</button>
        </div>

        <div className="dash-table__container">
          <table className="dash-table__content">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Montant</th>
                <th>Méthode</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_PAYMENTS.map((payment) => (
                <tr key={payment.id}>
                  <td data-label="Date">
                    <span className="dash-table__date">{payment.date}</span>
                  </td>
                  <td data-label="Description">
                    <div className="dash-table__desc">
                      <span className="dash-table__desc-main">{payment.description}</span>
                      <span className="dash-table__desc-invoice">{payment.invoice}</span>
                    </div>
                  </td>
                  <td data-label="Montant">
                    <span className="dash-table__amount">{payment.amount.toFixed(2)}€</span>
                  </td>
                  <td data-label="Méthode">
                    <span className="dash-table__method">{getMethodLabel(payment.method)}</span>
                  </td>
                  <td data-label="Statut">
                    <span className={`dash-badge ${getStatusColor(payment.status)}`}>
                      {getStatusLabel(payment.status)}
                    </span>
                  </td>
                  <td data-label="Actions">
                    <div className="dash-table__actions">
                      <button className="dash-table__action-btn" title="Voir le détail">
                        👁️
                      </button>
                      <button className="dash-table__action-btn" title="Télécharger la facture">
                        📥
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="dash-payment-methods">
        <h3 className="dash-payment-methods__title">Méthodes de paiement</h3>
        <div className="dash-payment-methods__list">
          <div className="dash-payment-method">
            <span className="dash-payment-method__icon">💳</span>
            <span className="dash-payment-method__label">Carte bancaire terminant par 4242</span>
            <button className="dash-payment-method__remove">Supprimer</button>
          </div>
          <button className="dash-payment-method dash-payment-method--add">
            <span className="dash-payment-method__icon">+</span>
            <span className="dash-payment-method__label">Ajouter une méthode de paiement</span>
          </button>
        </div>
      </div>
    </div>
  )
}
