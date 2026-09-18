import React from "react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api, { getApiError } from "../api";

const Funds = () => {
  const [wallet, setWallet] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/wallet").then((response) => setWallet(response.data)).catch((requestError) => setError(getApiError(requestError)));
  }, []);

  return (
      <main>
      <div className="page-header"><div><p className="eyebrow">ACCOUNT</p><h2>Funds</h2><p>Monitor your available equity and margin.</p></div></div>
      {error && <div className="auth-error" role="alert">{error}</div>}
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI</p>
        <div className="funds-actions"><Link className="btn btn-success">Add funds</Link><Link className="btn btn-primary">Withdraw</Link></div>
      </div>
      <div className="funds-grid"><div className="surface-card fund-card"><p>Available balance</p><strong className="profit">₹{wallet?.availableBalance?.toFixed(2) || "0.00"}</strong></div><div className="surface-card fund-card"><p>Invested amount</p><strong>₹{wallet?.investedAmount?.toFixed(2) || "0.00"}</strong></div><div className="surface-card fund-card"><p>Total balance</p><strong>₹{wallet?.balance?.toFixed(2) || "0.00"}</strong></div></div>
      <section className="surface-card"><div className="card-heading"><div><h3>Virtual equity account</h3><p>All values are simulated virtual funds.</p></div></div><div className="fund-breakdown">{[["Starting balance", "₹10,00,000.00"], ["Available balance", `₹${wallet?.availableBalance?.toFixed(2) || "0.00"}`], ["Invested amount", `₹${wallet?.investedAmount?.toFixed(2) || "0.00"}`], ["Currency", "INR"]].map(([label, value]) => <div className="fund-line" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></section>
      <section className="surface-card"><div className="empty-state"><div><h3>No commodity account</h3><p>Commodity trading is not enabled for this account.</p><Link className="btn btn-secondary">Open account</Link></div></div></section>
    </main>
  );
};

export default Funds;