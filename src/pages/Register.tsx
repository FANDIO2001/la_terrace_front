import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import { useAuth } from '../contexts/AuthContext'
import { getFieldError, getGeneralError } from '../lib/api'
import './Auth.css'

export function Register() {
  const { register, resendVerification } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [registeredEmail, setRegisteredEmail] = useState('')

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setError(null)
    setSuccessMessage(null)

    try {
      const data = await register(name, email, password, passwordConfirmation)
      setRegisteredEmail(data.email)
      setSuccessMessage(data.message)
    } catch (err) {
      setError(
        getFieldError(err, 'email')
        ?? getFieldError(err, 'password')
        ?? getFieldError(err, 'name')
        ?? getGeneralError(err)
        ?? 'Impossible de créer le compte.',
      )
    } finally {
      setLoading(false)
    }
  }

  const handleResendVerification = async () => {
    if (!registeredEmail) return

    setLoading(true)

    try {
      const message = await resendVerification(registeredEmail)
      setSuccessMessage(message)
    } catch (err) {
      setError(getGeneralError(err) ?? 'Impossible d\'envoyer l\'e-mail de vérification.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <Header />
      <main className="auth-page__main">
        <div className="auth-card">
          <span className="section-tag">Rejoignez-nous</span>
          <h1>Créer un compte</h1>
          <p className="auth-card__intro">
            Inscrivez-vous pour réserver en ligne, suivre vos commandes et profiter de nos offres.
          </p>

          {error && <p className="auth-alert auth-alert--error">{error}</p>}
          {successMessage && (
            <>
              <p className="auth-alert auth-alert--success">{successMessage}</p>
              <button
                type="button"
                className="auth-link auth-link--strong"
                onClick={handleResendVerification}
                disabled={loading}
              >
                Renvoyer l'e-mail de vérification
              </button>
            </>
          )}

          {!successMessage && (
            <form className="auth-form" onSubmit={handleSubmit}>
              <label className="auth-field">
                <span>Nom complet</span>
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jean Dupont"
                  required
                  autoComplete="name"
                />
              </label>

              <label className="auth-field">
                <span>Adresse e-mail</span>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@exemple.com"
                  required
                  autoComplete="email"
                />
              </label>

              <label className="auth-field">
                <span>Mot de passe</span>
                <input
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="8 caractères minimum"
                  required
                  minLength={8}
                  autoComplete="new-password"
                />
              </label>

              <label className="auth-field">
                <span>Confirmer le mot de passe</span>
                <input
                  type="password"
                  name="password_confirmation"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={8}
                  autoComplete="new-password"
                />
              </label>

              <button type="submit" className="btn btn--primary auth-form__submit" disabled={loading}>
                {loading ? 'Création…' : 'Créer mon compte'}
              </button>
            </form>
          )}

          <p className="auth-card__footer">
            Déjà inscrit ?{' '}
            <Link to="/connexion" className="auth-link auth-link--strong">
              Se connecter
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
