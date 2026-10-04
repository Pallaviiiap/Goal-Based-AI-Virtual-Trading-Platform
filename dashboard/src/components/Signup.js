import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { AuthLayout } from "./Login";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await signup(form);
      navigate("/", { replace: true });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      kicker="START TRADING VIRTUALLY"
      title="Create your account"
      copy="Start with ₹10,00,000 in virtual funds and practice with confidence."
      badgeText="Virtual Trading"
      leadTitle="Master the Markets."
      leadDesc="Zero financial risk, institutional execution, and real-time portfolio analytics."
      quoteStatement="“ Practice discipline before real capital is on the line. Build your edge safely. ”"
      quoteTag="/ Risk-Free Sandbox"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        {error && (
          <div className="auth-error" role="alert">
            <AlertCircle size={17} className="auth-error-icon" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div className="auth-field">
          <label htmlFor="signup-name">Full Name</label>
          <div className="auth-input-wrapper">
            <User className="auth-input-icon" size={18} aria-hidden="true" />
            <input
              id="signup-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </div>
        </div>

        <div className="auth-field">
          <label htmlFor="signup-email">Email</label>
          <div className="auth-input-wrapper">
            <Mail className="auth-input-icon" size={18} aria-hidden="true" />
            <input
              id="signup-email"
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
          <label htmlFor="signup-password">Password</label>
          <div className="auth-input-wrapper">
            <Lock className="auth-input-icon" size={18} aria-hidden="true" />
            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              required
              minLength={8}
              autoComplete="new-password"
              placeholder="At least 8 characters"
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
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>
      <p className="auth-switch">
        Already registered? <Link to="/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
};

export default Signup;
