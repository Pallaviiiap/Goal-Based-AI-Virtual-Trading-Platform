import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  return <AuthLayout title="Welcome back" copy="Sign in to manage your virtual portfolio.">
    <form className="auth-form" onSubmit={handleSubmit}>
      {error && <div className="auth-error" role="alert">{error}</div>}
      <label>Email<input type="email" required autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
      <label>Password<input type="password" required autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></label>
      <button className="auth-submit" disabled={isSubmitting}>{isSubmitting ? "Signing in..." : "Sign in"}</button>
    </form>
    <p className="auth-switch">New to Tradeflow? <Link to="/signup">Create an account</Link></p>
  </AuthLayout>;
};

export const AuthLayout = ({ title, copy, children }) => <main className="auth-shell">
  <header className="auth-nav">
    <Link className="auth-brand" to="/"><span className="brand-symbol">T</span><span>tradeflow</span></Link>
    <nav className="auth-links" aria-label="Product navigation"><span>Stocks</span><span>Portfolio</span><span>Goals</span><span>Market</span><span>More</span></nav>
    <div className="auth-nav-actions"><div className="auth-search"><span>⌕</span><span>Search stocks, symbols...</span><kbd>⌘ K</kbd></div><Link className="auth-nav-cta" to={title === "Welcome back" ? "/signup" : "/login"}>{title === "Welcome back" ? "Sign up" : "Sign in"}</Link></div>
  </header>
  <div className="auth-market-strip" aria-label="Tracked instruments"><span>NIFTY 50</span><span>SENSEX</span><span>RELIANCE</span><span>TCS</span><span>INFY</span><span>HDFCBANK</span><span>ICICIBANK</span><span>ITC</span></div>
  <section className="auth-hero"><div className="auth-orbit auth-orbit-one" /><div className="auth-orbit auth-orbit-two" /><div className="auth-graph" aria-hidden="true"><span className="auth-graph-line" /><i className="auth-graph-point point-one" /><i className="auth-graph-point point-two" /><i className="auth-graph-point point-three" /></div><p className="auth-kicker">VIRTUAL TRADING PLATFORM</p><h1>Build Your Trading Skills<br /><strong>Before You Invest</strong></h1><p>Practice stock trading in a virtual environment.<br />Build confidence, explore strategies, and learn risk-free.</p><Link className="auth-hero-cta" to={title === "Welcome back" ? "/signup" : "/login"}>{title === "Welcome back" ? "Get started" : "Sign in to Tradeflow"}<span>→</span></Link><div className="auth-terminal" aria-hidden="true"><div className="terminal-top"><span /><span /><span /><b>Tradeflow terminal</b></div><div className="terminal-grid"><div className="terminal-chart"><i /><i /><i /><i /><i /><i /><em /></div><div className="terminal-panel"><b>Portfolio</b><span /><span /><span /></div><div className="terminal-bars"><i /><i /><i /><i /></div></div></div></section>
  <section className="auth-access"><div className="auth-card"><div className="auth-card-top"><Link className="auth-brand" to="/"><span className="brand-symbol">T</span><span>tradeflow</span></Link><span className="auth-mode">VIRTUAL TRADING</span></div><div className="auth-heading"><p className="auth-kicker">PREMIUM FINTECH TERMINAL</p><h2 className="auth-title">{title}</h2><p className="auth-copy">{copy}</p></div>{children}</div></section>
</main>;

export default Login;
