import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiPost, getFieldError, getGeneralError } from "../lib/api";
import "./ForgotPasswordModal.css";

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

export function ForgotPasswordModal({
  isOpen,
  onClose,
  onSwitchToLogin,
}: ForgotPasswordModalProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const resetForm = () => {
    setEmail("");
    setError(null);
    setIsSubmitted(false);
    setSuccessMessage("");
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

    try {
      const data = await apiPost<{ message: string }>(
        "/password/forgot-password",
        { email },
      );
      setSuccessMessage(data.message);
      setIsSubmitted(true);
    } catch (err) {
      setError(
        getFieldError(err, "email") ??
          getGeneralError(err) ??
          "Une erreur est survenue.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleContinueToCode = () => {
    navigate("/mot-de-passe-oublie/code", { state: { email } });
    handleClose();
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
          <h2>Réinitialiser votre mot de passe</h2>
          <p>Nous vous enverrons un code de vérification par e-mail</p>
        </div>

        {!isSubmitted ? (
          <>
            {error && <p className="modal-alert modal-alert--error">{error}</p>}

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label htmlFor="forgot-email">Email</label>
                <input
                  id="forgot-email"
                  type="email"
                  placeholder="votre@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoFocus
                  autoComplete="email"
                />
              </div>

              <p className="form-hint">
                Entrez l'adresse e-mail associée à votre compte. Nous vous
                enverrons un code à 6 chiffres.
              </p>

              <button
                type="submit"
                className="btn btn--primary btn--full"
                disabled={loading}
              >
                {loading ? "Envoi en cours…" : "Envoyer le code"}
              </button>
            </form>
          </>
        ) : (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Code envoyé !</h3>
            <p>{successMessage}</p>
            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={handleContinueToCode}
            >
              Saisir le code reçu
            </button>
          </div>
        )}

        {!isSubmitted && (
          <>
            <div className="modal-divider">
              <span>Vous vous souvenez de votre mot de passe ?</span>
            </div>

            <button
              type="button"
              className="btn btn--secondary btn--full"
              onClick={() => {
                handleClose();
                onSwitchToLogin();
              }}
            >
              Retour à la connexion
            </button>
          </>
        )}
      </div>
    </div>
  );
}
