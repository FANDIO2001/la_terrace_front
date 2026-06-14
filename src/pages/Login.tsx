import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { useAuth } from '../contexts/AuthContext'
import { getFieldError, getGeneralError } from '../lib/api'
import './Auth.css'

export function Login() {
  const navigate = useNavigate()
  const { login, resendVerification } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showResend, setShowResend] = useState(false)
  const [resendMessage, setResendMessage] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setError(null)
    setResendMessage(null)
    setShowResend(false)

    try {
      await login(email, password)
      navigate('/')
    } catch (err) {
      const message = getFieldError(err, 'email') ?? getGeneralError(err) ?? 'Connexion impossible.'
      setError(message)

      if (message.toLowerCase().includes('vérifi')) {
        setShowResend(true)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleResendVerification = async () => {
    if (!email) return

    setLoading(true)
    setResendMessage(null)

    try {
      const message = await resendVerification(email)
      setResendMessage(message)
    } catch (err) {
      setResendMessage(getGeneralError(err) ?? 'Impossible d\'envoyer l\'e-mail de vérification.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <Header />
      <main className="auth-page__main">
        <div className="auth-card">
          <span className="section-tag">Espace client</span>
          <h1>Se connecter</h1>
          <p className="auth-card__intro">
            Accédez à vos réservations, commandes et avantages fidélité.
          </p>

          {error && <p className="auth-alert auth-alert--error">{error}</p>}
          {resendMessage && <p className="auth-alert auth-alert--success">{resendMessage}</p>}

          <form className="auth-form" onSubmit={handleSubmit}>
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
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
            </label>

            <div className="auth-form__actions">
              <Link to="/mot-de-passe-oublie" className="auth-link">Mot de passe oublié ?</Link>
              {showResend && (
                <button
                  type="button"
                  className="auth-link"
                  onClick={handleResendVerification}
                  disabled={loading}
                >
                  Renvoyer l'e-mail de vérification
                </button>
              )}
            </div>

            <button type="submit" className="btn btn--primary auth-form__submit" disabled={loading}>
              {loading ? 'Connexion…' : 'Se connecter'}
            </button>
          </form>

          <p className="auth-card__footer">
            Pas encore de compte ?{' '}
            <Link to="/inscription" className="auth-link auth-link--strong">
              Créer un compte
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
