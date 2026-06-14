import { type ClipboardEvent, type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { AuthSteps } from '../components/AuthSteps'
import { apiPost, getFieldError, getGeneralError } from '../lib/api'
import './Auth.css'

export function VerifyResetCode() {
  const navigate = useNavigate()
  const location = useLocation()
  const email = (location.state as { email?: string } | null)?.email ?? ''
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!email) {
      navigate('/mot-de-passe-oublie', { replace: true })
    }
  }, [email, navigate])

  const code = digits.join('')

  const updateDigit = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[index] = digit
    setDigits(next)

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (event: ClipboardEvent) => {
    event.preventDefault()
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!pasted) return

    const next = [...digits]
    pasted.split('').forEach((char, index) => {
      next[index] = char
    })
    setDigits(next)
    inputRefs.current[Math.min(pasted.length, 5)]?.focus()
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (code.length !== 6) {
      setError('Veuillez saisir les 6 chiffres du code.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const data = await apiPost<{ message: string; reset_token: string }>('/password/verify-code', {
        email,
        code,
      })

      navigate('/mot-de-passe-oublie/nouveau', {
        state: { email, resetToken: data.reset_token },
      })
    } catch (err) {
      setError(getFieldError(err, 'code') ?? getGeneralError(err) ?? 'Code invalide.')
    } finally {
      setLoading(false)
    }
  }

  if (!email) {
    return null
  }

  return (
    <div className="auth-page">
      <Header />
      <main className="auth-page__main">
        <div className="auth-card">
          <AuthSteps current={2} />
          <span className="section-tag">Vérification</span>
          <h1>Entrez le code reçu</h1>
          <p className="auth-card__intro">
            Un code à 6 chiffres a été envoyé à <strong>{email}</strong>. Il expire dans 15 minutes.
          </p>

          {error && <p className="auth-alert auth-alert--error">{error}</p>}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="otp-inputs" onPaste={handlePaste}>
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  className="otp-inputs__box"
                  value={digit}
                  aria-label={`Chiffre ${index + 1}`}
                  onChange={(e) => updateDigit(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  required
                />
              ))}
            </div>

            <button type="submit" className="btn btn--primary auth-form__submit" disabled={loading}>
              {loading ? 'Vérification…' : 'Vérifier le code'}
            </button>
          </form>

          <p className="auth-card__footer">
            <Link to="/mot-de-passe-oublie" state={{ email }} className="auth-link">
              Renvoyer un code
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
