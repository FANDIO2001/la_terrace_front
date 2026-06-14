import { useEffect, useState } from "react";

import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../contexts/AuthContext";

import { LoginModal } from "./LoginModal";

import { SignupModal } from "./SignupModal";

import { ForgotPasswordModal } from "./ForgotPasswordModal";

import "./Header.css";

const navLinks = [
  { to: "/#services", label: "Services" },

  { to: "/#menus", label: "Carte" },

  { to: "/#about", label: "À propos" },

  { to: "/#reviews", label: "Avis" },

  { to: "/#contact", label: "Contact" },
];

export function Header() {
  const navigate = useNavigate();

  const { user, isAuthenticated, logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  const [loginOpen, setLoginOpen] = useState(false);

  const [signupOpen, setSignupOpen] = useState(false);

  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      menuOpen || loginOpen || signupOpen || forgotPasswordOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, loginOpen, signupOpen, forgotPasswordOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const closeMenu = () => setMenuOpen(false);

  const handleOpenLogin = () => {
    setSignupOpen(false);

    setLoginOpen(true);
  };

  const handleOpenSignup = () => {
    setLoginOpen(false);

    setSignupOpen(true);
  };

  const handleOpenForgotPassword = () => {
    setLoginOpen(false);

    setForgotPasswordOpen(true);
  };

  const handleLogout = async () => {
    await logout();

    closeMenu();
  };

  const renderAuthActions = (mobile = false) => {
    if (isAuthenticated && user) {
      return (
        <div className={mobile ? "header__user-mobile" : "header__user"}>
          <button
            type="button"
            className={`btn btn--primary ${mobile ? "" : "header__auth-btn"}`}
            onClick={() => {
              navigate("/dashboard");

              if (mobile) closeMenu();
            }}
          >
            Mon espace
          </button>

          <button
            type="button"
            className={`btn btn--ghost ${mobile ? "" : "header__auth-btn"}`}
            onClick={handleLogout}
          >
            Déconnexion
          </button>
        </div>
      );
    }

    return (
      <>
        <button
          type="button"
          className={`btn btn--ghost ${mobile ? "" : "header__auth-btn"}`}
          onClick={() => {
            handleOpenLogin();

            if (mobile) closeMenu();
          }}
        >
          Se connecter
        </button>

        <button
          type="button"
          className={`btn btn--primary ${mobile ? "" : "header__auth-btn"}`}
          onClick={() => {
            handleOpenSignup();

            if (mobile) closeMenu();
          }}
        >
          Créer un compte
        </button>
      </>
    );
  };

  return (
    <>
      <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
        <div className="container header__inner">
          <Link to="/" className="header__logo">
            <span className="header__logo-mark">LT</span>

            <span className="header__logo-text">
              <strong>La Terrasse</strong>

              <small>Restaurant & Traiteur</small>
            </span>
          </Link>

          <nav className={`header__nav ${menuOpen ? "header__nav--open" : ""}`}>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="header__link"
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}

            <div className="header__auth-mobile">{renderAuthActions(true)}</div>
          </nav>

          <div className="header__auth">{renderAuthActions()}</div>

          <button
            type="button"
            className={`header__burger ${menuOpen ? "header__burger--open" : ""}`}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />

            <span />

            <span />
          </button>
        </div>
      </header>

      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSwitchToSignup={handleOpenSignup}
        onForgotPassword={handleOpenForgotPassword}
      />

      <SignupModal
        isOpen={signupOpen}
        onClose={() => setSignupOpen(false)}
        onSwitchToLogin={handleOpenLogin}
      />

      <ForgotPasswordModal
        isOpen={forgotPasswordOpen}
        onClose={() => setForgotPasswordOpen(false)}
        onSwitchToLogin={handleOpenLogin}
      />
    </>
  );
}
