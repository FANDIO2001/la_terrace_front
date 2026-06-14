import './AuthSteps.css'

const steps = ['E-mail', 'Code', 'Nouveau mot de passe']

interface AuthStepsProps {
  current: number
}

export function AuthSteps({ current }: AuthStepsProps) {
  return (
    <ol className="auth-steps" aria-label="Étapes de réinitialisation">
      {steps.map((label, index) => {
        const stepNumber = index + 1
        const isActive = stepNumber === current
        const isDone = stepNumber < current

        return (
          <li
            key={label}
            className={`auth-steps__item ${isActive ? 'auth-steps__item--active' : ''} ${isDone ? 'auth-steps__item--done' : ''}`}
          >
            <span className="auth-steps__number">{stepNumber}</span>
            <span className="auth-steps__label">{label}</span>
          </li>
        )
      })}
    </ol>
  )
}
