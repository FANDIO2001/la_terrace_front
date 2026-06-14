import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { AuthSteps } from '../components/AuthSteps'
import { apiPost, getFieldError, getGeneralError } from '../lib/api'
import './Auth.css'

export function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const data = await apiPost<{ message: string }>('/password/forgot-password', { email })
      setSuccess(data.message)
      setTimeout(() => {
        navigate('/mot-de-passe-oublie/code', { state: { email } })
      }, 1200)
    } catch (err) {
      setError(getFieldError(err, 'email') ?? getGeneralError(err) ?? 'Une erreur est survenue.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <Header />
      <main className="auth-page__main">
        <div className="auth-card">
          <AuthSteps current={1} />
          <span className="section-tag">Mot de passe oublié</span>
          <h1>Réinitialiser le mot de passe</h1>
          <p className="auth-card__intro">
            Entrez votre adresse e-mail. Nous vous enverrons un code à 6 chiffres pour vérifier votre identité.
          </p>

          {error && <p className="auth-alert auth-alert--error">{error}</p>}
          {success && <p className="auth-alert auth-alert--success">{success}</p>}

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

            <button type="submit" className="btn btn--primary auth-form__submit" disabled={loading}>
              {loading ? 'Envoi en cours…' : 'Envoyer le code'}
            </button>
          </form>

          <p className="auth-card__footer">
            <Link to="/connexion" className="auth-link auth-link--strong">
              ← Retour à la connexion
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
