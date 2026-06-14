import './DashboardSettings.css'

export function DashboardSettings() {
  return (
    <div className="dash-settings">
      <section className="dash-panel dash-panel--elevated">
        <header className="dash-panel__header dash-panel__header--stacked">
          <div>
            <span className="dash-panel__eyebrow">Préférences</span>
            <h2>Notifications</h2>
            <p>Gérez la façon dont nous vous contactons.</p>
          </div>
        </header>

        <ul className="dash-settings__list">
          <li className="dash-settings__item">
            <div>
              <h3>Confirmations par e-mail</h3>
              <p>Réservations, commandes et rappels de rendez-vous.</p>
            </div>
            <label className="dash-settings__toggle">
              <input type="checkbox" defaultChecked />
              <span className="dash-settings__toggle-track" />
            </label>
          </li>
          <li className="dash-settings__item">
            <div>
              <h3>Newsletter</h3>
              <p>Menus de saison, événements et offres exclusives.</p>
            </div>
            <label className="dash-settings__toggle">
              <input type="checkbox" defaultChecked />
              <span className="dash-settings__toggle-track" />
            </label>
          </li>
          <li className="dash-settings__item">
            <div>
              <h3>SMS promotionnels</h3>
              <p>Alertes ponctuelles sur nos promotions.</p>
            </div>
            <label className="dash-settings__toggle">
              <input type="checkbox" />
              <span className="dash-settings__toggle-track" />
            </label>
          </li>
        </ul>
      </section>

      <section className="dash-panel dash-panel--elevated dash-settings__danger">
        <header className="dash-panel__header dash-panel__header--stacked">
          <div>
            <span className="dash-panel__eyebrow">Compte</span>
            <h2>Zone sensible</h2>
            <p>Actions irréversibles sur votre compte.</p>
          </div>
        </header>
        <button type="button" className="btn btn--ghost btn--sm dash-settings__delete">
          Supprimer mon compte
        </button>
      </section>
    </div>
  )
}
