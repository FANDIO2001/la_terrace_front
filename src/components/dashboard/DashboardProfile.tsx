import { type FormEvent, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { apiPatch, apiPut, getFieldError, getGeneralError } from '../../lib/api'
import { getUserFirstName, storeAuth, type AuthUser } from '../../lib/auth-storage'
import './DashboardProfile.css'

interface ProfileResponse {
  message: string
  user: AuthUser
  requires_verification?: boolean
}

export function DashboardProfile() {
  const navigate = useNavigate()
  const { user, token, logout, refreshUser } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [profileLoading, setProfileLoading] = useState(false)
  const [profileMessage, setProfileMessage] = useState<string | null>(null)
  const [profileError, setProfileError] = useState<string | null>(null)

  const [currentPassword, setCurrentPassword] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)

  useEffect(() => {
    if (!user) return
    setName(user.name)
    setEmail(user.email)
    setPhone(user.phone ?? '')
    setAddress(user.address ?? '')
  }, [user])

  if (!user) return null

  const handleProfileSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setProfileLoading(true)
    setProfileMessage(null)
    setProfileError(null)

    try {
      const data = await apiPatch<ProfileResponse>('/profile', {
        name,
        email,
        phone: phone || null,
        address: address || null,
      }, true)

      if (data.requires_verification) {
        setProfileMessage(data.message)
        await logout()
        navigate('/connexion')
        return
      }

      if (token) {
        storeAuth(token, data.user)
      }
      await refreshUser()
      setProfileMessage(data.message)
    } catch (err) {
      setProfileError(
        getFieldError(err, 'email')
        ?? getFieldError(err, 'name')
        ?? getFieldError(err, 'phone')
        ?? getGeneralError(err)
        ?? 'Impossible de mettre à jour le profil.',
      )
    } finally {
      setProfileLoading(false)
    }
  }

  const handlePasswordSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setPasswordLoading(true)
    setPasswordMessage(null)
    setPasswordError(null)

    try {
      const data = await apiPut<{ message: string }>('/profile/password', {
        current_password: currentPassword,
        password,
        password_confirmation: passwordConfirmation,
      }, true)

      setPasswordMessage(data.message)
      setCurrentPassword('')
      setPassword('')
      setPasswordConfirmation('')
    } catch (err) {
      setPasswordError(
        getFieldError(err, 'current_password')
        ?? getFieldError(err, 'password')
        ?? getGeneralError(err)
        ?? 'Impossible de modifier le mot de passe.',
      )
    } finally {
      setPasswordLoading(false)
    }
  }

  return (
    <div className="dash-profile">
      <header className="dash-profile__hero">
        <div className="dash-profile__avatar">{getUserFirstName(user.name).charAt(0).toUpperCase()}</div>
        <div>
          <span className="dash-panel__eyebrow">Compte</span>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      </header>

      <div className="dash-profile__grid">
        <section className="dash-panel dash-panel--elevated">
          <header className="dash-panel__header dash-panel__header--stacked">
            <div>
              <span className="dash-panel__eyebrow">Profil</span>
              <h3>Informations personnelles</h3>
              <p>Mettez à jour vos coordonnées et votre adresse de livraison.</p>
            </div>
          </header>

          {profileError && <p className="dash-alert dash-alert--error">{profileError}</p>}
          {profileMessage && <p className="dash-alert dash-alert--success">{profileMessage}</p>}

          <form className="dash-form" onSubmit={handleProfileSubmit}>
            <label className="dash-field">
              <span>Nom complet</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </label>

            <label className="dash-field">
              <span>Adresse e-mail</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>

            <label className="dash-field">
              <span>Téléphone</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="06 12 34 56 78"
              />
            </label>

            <label className="dash-field">
              <span>Adresse</span>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Rue, code postal, ville"
                rows={3}
              />
            </label>

            <button type="submit" className="btn btn--primary" disabled={profileLoading}>
              {profileLoading ? 'Enregistrement…' : 'Enregistrer les modifications'}
            </button>
          </form>
        </section>

        <section className="dash-panel dash-panel--elevated">
          <header className="dash-panel__header dash-panel__header--stacked">
            <div>
              <span className="dash-panel__eyebrow">Sécurité</span>
              <h3>Mot de passe</h3>
              <p>Choisissez un mot de passe d&apos;au moins 8 caractères.</p>
            </div>
          </header>

          {passwordError && <p className="dash-alert dash-alert--error">{passwordError}</p>}
          {passwordMessage && <p className="dash-alert dash-alert--success">{passwordMessage}</p>}

          <form className="dash-form" onSubmit={handlePasswordSubmit}>
            <label className="dash-field">
              <span>Mot de passe actuel</span>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </label>

            <label className="dash-field">
              <span>Nouveau mot de passe</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                autoComplete="new-password"
              />
            </label>

            <label className="dash-field">
              <span>Confirmer le mot de passe</span>
              <input
                type="password"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                required
                minLength={8}
                autoComplete="new-password"
              />
            </label>

            <button type="submit" className="btn btn--ghost" disabled={passwordLoading}>
              {passwordLoading ? 'Mise à jour…' : 'Changer le mot de passe'}
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}
