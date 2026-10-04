import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ShieldCheck, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AuthBackground from "./AuthBackground";
import TradeFlowWordmark from "./TradeFlowWordmark";
import "./AuthPages.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await login(form);
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      kicker="WELCOME BACK"
      title="Welcome back"
      copy="Sign in to manage your virtual portfolio."
      badgeText="Welcome back"
      leadTitle="Practice. Learn. Trade smarter."
      leadDesc="Build confidence in a risk-free virtual trading environment before real capital is on the line."
      quoteStatement="“ A calm strategy beats a rushed trade. Master market dynamics with virtual capital. ”"
      quoteTag="/ TradeFlow Philosophy"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        {error && (
          <div className="auth-error" role="alert">
            <AlertCircle size={17} className="auth-error-icon" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div className="auth-field">
          <label htmlFor="login-email">Email</label>
          <div className="auth-input-wrapper">
            <Mail className="auth-input-icon" size={18} aria-hidden="true" />
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              placeholder="name@tradeflow.com"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </div>
        </div>

        <div className="auth-field">
          <label htmlFor="login-password">Password</label>
          <div className="auth-input-wrapper">
            <Lock className="auth-input-icon" size={18} aria-hidden="true" />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              placeholder="••••••••"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
            />
            <button
              type="button"
              className="auth-visibility-btn"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              tabIndex={0}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button className="auth-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
      <p className="auth-switch">
        New to TradeFlow? <Link to="/signup">Create an account</Link>
      </p>
    </AuthLayout>
  );
};

export const AuthLayout = ({
  kicker = "WELCOME BACK",
  title,
  copy,
  badgeText = "Welcome back",
  leadTitle = "Practice. Learn. Trade smarter.",
  leadDesc = "Build confidence in a risk-free virtual trading environment before real capital is on the line.",
  quoteStatement = "“ A calm strategy beats a rushed trade. Master market dynamics with virtual capital. ”",
  quoteTag = "/ TradeFlow Philosophy",
  children,
}) => {
  const [zoomState, setZoomState] = useState({ isZoomedOut: false, percent: 100 });

  useEffect(() => {
    const handleZoomCheck = () => {
      const dpr = window.devicePixelRatio || 1;
      // In Chromium / Edge, when zoomed out significantly (e.g. 25%, 33%, 50%), dpr is < 0.85
      if (dpr < 0.85) {
        setZoomState({ isZoomedOut: true, percent: Math.round(dpr * 100) });
      } else {
        setZoomState({ isZoomedOut: false, percent: 100 });
      }
    };
    handleZoomCheck();
    const timer = setInterval(handleZoomCheck, 600);
    window.addEventListener("resize", handleZoomCheck);
    return () => {
      clearInterval(timer);
      window.removeEventListener("resize", handleZoomCheck);
    };
  }, []);

  return (
    <main className="auth-shell">
      {zoomState.isZoomedOut && (
        <aside className="auth-zoom-alert" role="status" aria-live="polite">
          <span className="auth-zoom-alert-icon" aria-hidden="true">🔍</span>
          <span>
            Browser Zoom is currently set to <strong>~{zoomState.percent}%</strong> (shrinking all page elements). Press{" "}
            <kbd>Ctrl</kbd> + <kbd>0</kbd> (or <kbd>Cmd</kbd> + <kbd>0</kbd>) to reset to <strong>100%</strong> standard view.
          </span>
        </aside>
      )}

      <AuthBackground />

      <section className="auth-panel" aria-label="TradeFlow Authentication Panel">
        <div className="auth-panel-left">
        <TradeFlowWordmark className="auth-brand-header" />

        <div className="auth-kicker">{kicker}</div>
        <h1 className="auth-panel-title">{title}</h1>
        <div className="auth-accent-bar" aria-hidden="true" />
        <p className="auth-copy">{copy}</p>

        {children}
      </div>

      <aside className="auth-panel-right" aria-label="TradeFlow Welcome & Philosophy">
        <div className="auth-top-badge">
          <span className="auth-top-badge-text">{badgeText}</span>
          <span className="auth-top-badge-icon" aria-hidden="true">
            <Lock size={13} strokeWidth={2.5} />
          </span>
        </div>

        <div className="auth-right-content">
          <h2 className="auth-right-lead">{leadTitle}</h2>
          <p className="auth-right-desc">{leadDesc}</p>

          <div className="auth-quote-card">
            <p className="auth-quote-statement">{quoteStatement}</p>
            <div className="auth-quote-tag">{quoteTag}</div>
          </div>
        </div>

        <div className="auth-secure-pill">
          <ShieldCheck size={16} className="auth-secure-icon" aria-hidden="true" />
          <span>Secure & Encrypted</span>
        </div>
      </aside>
    </section>
  </main>
  );
};

export default Login;
