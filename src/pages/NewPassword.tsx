import { type FormEvent, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { AuthSteps } from '../components/AuthSteps'
import { apiPost, getFieldError, getGeneralError } from '../lib/api'
import './Auth.css'

export function NewPassword() {
  const navigate = useNavigate()
  const location = useLocation()
  const state = (location.state as { email?: string; resetToken?: string } | null) ?? {}
  const email = state.email ?? ''
  const resetToken = state.resetToken ?? ''
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  useEffect(() => {
    if (!email || !resetToken) {
      navigate('/mot-de-passe-oublie', { replace: true })
    }
  }, [email, resetToken, navigate])

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const data = await apiPost<{ message: string }>('/password/reset-password', {
        email,
        reset_token: resetToken,
        password,
        password_confirmation: passwordConfirmation,
      })

      setSuccess(data.message)
      setTimeout(() => navigate('/connexion'), 2000)
    } catch (err) {
      setError(
        getFieldError(err, 'password')
        ?? getFieldError(err, 'reset_token')
        ?? getGeneralError(err)
        ?? 'Impossible de réinitialiser le mot de passe.',
      )
    } finally {
      setLoading(false)
    }
  }

  if (!email || !resetToken) {
    return null
  }

  return (
    <div className="auth-page">
      <Header />
      <main className="auth-page__main">
        <div className="auth-card">
          <AuthSteps current={3} />
          <span className="section-tag">Nouveau mot de passe</span>
          <h1>Définir un nouveau mot de passe</h1>
          <p className="auth-card__intro">
            Choisissez un mot de passe sécurisé d'au moins 8 caractères pour votre compte.
          </p>

          {error && <p className="auth-alert auth-alert--error">{error}</p>}
          {success && <p className="auth-alert auth-alert--success">{success}</p>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="auth-field">
              <span>Nouveau mot de passe</span>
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
                placeholder="Répétez le mot de passe"
                required
                minLength={8}
                autoComplete="new-password"
              />
            </label>

            <button type="submit" className="btn btn--primary auth-form__submit" disabled={loading || !!success}>
              {loading ? 'Enregistrement…' : 'Enregistrer le mot de passe'}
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
