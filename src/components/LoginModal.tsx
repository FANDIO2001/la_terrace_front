import { type FormEvent, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getFieldError, getGeneralError } from "../lib/api";
import "./LoginModal.css";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToSignup: () => void;
  onForgotPassword: () => void;
}

export function LoginModal({
  isOpen,
  onClose,
  onSwitchToSignup,
  onForgotPassword,
}: LoginModalProps) {
  const { login, resendVerification } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResend, setShowResend] = useState(false);
  const [resendMessage, setResendMessage] = useState<string | null>(null);

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setError(null);
    setShowResend(false);
    setResendMessage(null);
    setLoading(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setResendMessage(null);
    setShowResend(false);

    try {
      await login(email, password);
      resetForm();
      onClose();
    } catch (err) {
      const message =
        getFieldError(err, "email") ??
        getGeneralError(err) ??
        "Connexion impossible.";
      setError(message);

      if (message.toLowerCase().includes("vérifi")) {
        setShowResend(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!email) return;

    setLoading(true);
    setResendMessage(null);

    try {
      const message = await resendVerification(email);
      setResendMessage(message);
    } catch (err) {
      setResendMessage(
        getGeneralError(err) ??
          "Impossible d'envoyer l'e-mail de vérification.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close"
          onClick={handleClose}
          aria-label="Fermer"
        >
          ✕
        </button>

        <div className="modal-header">
          <h2>Se Connecter</h2>
          <p>Accédez à votre compte</p>
        </div>

        {error && <p className="modal-alert modal-alert--error">{error}</p>}
        {resendMessage && (
          <p className="modal-alert modal-alert--success">{resendMessage}</p>
        )}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              placeholder="votre@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group password-group">
            <label htmlFor="login-password">Mot de passe</label>
            <div className="password-input-wrapper">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
                }
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          <button
            type="button"
            className="modal-link"
            onClick={(e) => {
              e.preventDefault();
              onForgotPassword();
              handleClose();
            }}
          >
            Mot de passe oublié ?
          </button>

          {showResend && (
            <button
              type="button"
              className="modal-link modal-link--block"
              onClick={handleResendVerification}
              disabled={loading}
            >
              Renvoyer l'e-mail de vérification
            </button>
          )}

          <button
            type="submit"
            className="btn btn--primary btn--full"
            disabled={loading}
          >
            {loading ? "Connexion…" : "Se Connecter"}
          </button>
        </form>

        <div className="modal-divider">
          <span>Pas encore de compte ?</span>
        </div>

        <button
          type="button"
          className="btn btn--secondary btn--full"
          onClick={() => {
            handleClose();
            onSwitchToSignup();
          }}
        >
          Créer un compte
        </button>
      </div>
    </div>
  );
}
