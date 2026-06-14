import { type FormEvent, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getFieldError, getGeneralError } from "../lib/api";
import "./SignupModal.css";

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

export function SignupModal({
  isOpen,
  onClose,
  onSwitchToLogin,
}: SignupModalProps) {
  const { register, resendVerification } = useAuth();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [registeredEmail, setRegisteredEmail] = useState("");

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setError(null);
    setSuccessMessage(null);
    setRegisteredEmail("");
    setLoading(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    const name =
      `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();

    try {
      const data = await register(
        name,
        formData.email,
        formData.password,
        formData.confirmPassword,
      );
      setRegisteredEmail(data.email);
      setSuccessMessage(data.message);
    } catch (err) {
      setError(
        getFieldError(err, "email") ??
          getFieldError(err, "password") ??
          getFieldError(err, "name") ??
          getGeneralError(err) ??
          "Impossible de créer le compte.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!registeredEmail) return;

    setLoading(true);

    try {
      const message = await resendVerification(registeredEmail);
      setSuccessMessage(message);
    } catch (err) {
      setError(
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
          <h2>Créer un Compte</h2>
          <p>Rejoignez notre communauté</p>
        </div>

        {successMessage ? (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Compte créé !</h3>
            <p>{successMessage}</p>
            <button
              type="button"
              className="modal-link modal-link--block"
              onClick={handleResendVerification}
              disabled={loading}
            >
              Renvoyer l'e-mail de vérification
            </button>
            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={() => {
                handleClose();
                onSwitchToLogin();
              }}
            >
              Se connecter
            </button>
          </div>
        ) : (
          <>
            {error && <p className="modal-alert modal-alert--error">{error}</p>}

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="signup-firstName">Prénom</label>
                  <input
                    id="signup-firstName"
                    type="text"
                    name="firstName"
                    placeholder="Jean"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    autoComplete="given-name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="signup-lastName">Nom</label>
                  <input
                    id="signup-lastName"
                    type="text"
                    name="lastName"
                    placeholder="Dupont"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    autoComplete="family-name"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="signup-email">Email</label>
                <input
                  id="signup-email"
                  type="email"
                  name="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="form-group password-group">
                <label htmlFor="signup-password">Mot de passe</label>
                <div className="password-input-wrapper">
                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                    autoComplete="new-password"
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

              <div className="form-group password-group">
                <label htmlFor="signup-confirmPassword">
                  Confirmer le mot de passe
                </label>
                <div className="password-input-wrapper">
                  <input
                    id="signup-confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    minLength={8}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={
                      showConfirmPassword
                        ? "Masquer le mot de passe"
                        : "Afficher le mot de passe"
                    }
                  >
                    {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
                  </button>
                </div>
              </div>

              <div className="form-checkbox">
                <input type="checkbox" id="terms" required />
                <label htmlFor="terms">
                  J'accepte les conditions d'utilisation
                </label>
              </div>

              <button
                type="submit"
                className="btn btn--primary btn--full"
                disabled={loading}
              >
                {loading ? "Création…" : "Créer mon compte"}
              </button>
            </form>

            <div className="modal-divider">
              <span>Vous avez déjà un compte ?</span>
            </div>

            <button
              type="button"
              className="btn btn--secondary btn--full"
              onClick={() => {
                handleClose();
                onSwitchToLogin();
              }}
            >
              Se connecter
            </button>
          </>
        )}
      </div>
    </div>
  );
}
