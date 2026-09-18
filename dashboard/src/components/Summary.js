import React, { useEffect, useState } from "react";
import { BriefcaseBusiness, CircleDollarSign, Landmark, TrendingUp } from "lucide-react";
import api, { getApiError } from "../api";

const Summary = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/portfolio").then((response) => setPortfolio(response.data)).catch((requestError) => setError(getApiError(requestError)));
  }, []);

  return (
    <main>
      <div className="page-header">
        <div><p className="eyebrow">OVERVIEW</p><h2>Dashboard</h2><p>Track your portfolio and market activity at a glance.</p></div>
        <p className="page-note">{portfolio ? "Updated just now" : "Loading portfolio..."}</p>
      </div>
      {error && <div className="auth-error" role="alert">{error}</div>}
      <div className="stat-grid">
        <StatCard icon={<BriefcaseBusiness size={16} />} label="Portfolio value" value={`₹${portfolio?.currentValue?.toFixed(2) || "0.00"}`} note="Current value" />
        <StatCard icon={<Landmark size={16} />} label="Invested amount" value={`₹${portfolio?.investedValue?.toFixed(2) || "0.00"}`} note={`${portfolio?.holdingsCount || 0} holdings`} />
        <StatCard icon={<CircleDollarSign size={16} />} label="Available balance" value={`₹${portfolio?.wallet?.availableBalance?.toFixed(2) || "0.00"}`} note="Virtual funds" />
        <StatCard icon={<TrendingUp size={16} />} label="Portfolio P&L" value={`₹${portfolio?.pnl?.toFixed(2) || "0.00"}`} note="Based on current prices" positive={portfolio?.pnl >= 0} />
      </div>
      <section className="surface-card">
        <div className="card-heading"><div><h3>Portfolio snapshot</h3><p>Equity performance at a glance</p></div><span className={portfolio?.pnl >= 0 ? "profit" : "loss"}>{portfolio ? `₹${portfolio.pnl.toFixed(2)}` : "--"}</span></div>
        <div className="summary-stats">
          <div className="summary-stat"><p>Margin available</p><strong>₹{portfolio?.wallet?.availableBalance?.toFixed(2) || "0.00"}</strong></div>
          <div className="summary-stat"><p>Invested amount</p><strong>₹{portfolio?.investedValue?.toFixed(2) || "0.00"}</strong></div>
          <div className="summary-stat"><p>Virtual balance</p><strong>₹{portfolio?.wallet?.balance?.toFixed(2) || "0.00"}</strong></div>
        </div>
      </section>
      <section className="surface-card"><div className="section-heading"><div><h3>Portfolio health</h3><p>Your current holdings are in positive territory.</p></div></div><div className="portfolio-progress"><span /></div></section>
    </main>
  );
};

const StatCard = ({ icon, label, value, note, positive }) => (
  <article className="stat-card"><div className="stat-card-top"><span>{label}</span><span className="stat-card-icon">{icon}</span></div><div className={positive ? "stat-card-value profit" : "stat-card-value"}>{value}</div><p className="stat-card-subtitle">{note}</p></article>
);

export default Summary;


// import React from "react";

// const Summary = () => {
//   return (
//     <div>
//       <h1 style={{ color: "black" }}>SUMMARY IS WORKING</h1>
//     </div>
//   );
// };

// export default Summary;