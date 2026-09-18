import React, { useEffect, useState } from "react";
import { AlertTriangle, BarChart3, BriefcaseBusiness, CircleDollarSign, Lightbulb, RefreshCw, ShieldCheck, WalletCards } from "lucide-react";
import { Doughnut } from "react-chartjs-2";
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import api, { getApiError } from "../api";

ChartJS.register(ArcElement, Tooltip, Legend);

const formatInr = (value) => `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const PortfolioIntelligence = () => {
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSummary = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await api.get("/portfolio/summary");
      setSummary(response.data);
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  if (isLoading) {
    return <main><div className="page-header"><div><p className="eyebrow">ANALYSIS</p><h2>Portfolio Intelligence</h2></div></div><div className="intelligence-loading" aria-live="polite"><div className="loading-skeleton loading-skeleton-wide" /><div className="loading-skeleton-grid"><div className="loading-skeleton" /><div className="loading-skeleton" /><div className="loading-skeleton" /></div></div></main>;
  }

  if (error) {
    return <main><div className="page-header"><div><p className="eyebrow">ANALYSIS</p><h2>Portfolio Intelligence</h2><p>Understand your portfolio using deterministic insights and indicators.</p></div></div><section className="surface-card intelligence-state"><AlertTriangle size={30} /><h3>Unable to load portfolio intelligence.</h3><p>{error}</p><button className="btn btn-primary" type="button" onClick={loadSummary}><RefreshCw size={15} /> Try again</button></section></main>;
  }

  const hasHoldings = summary.holdingsCount > 0;
  const allocationData = {
    labels: ["Cash allocation", "Invested allocation"],
    datasets: [{ data: [summary.cashPercentage, summary.investedPercentage], backgroundColor: ["#dfe2ea", "#5b5bd6"], borderWidth: 0 }],
  };
  const allocationOptions = { responsive: true, cutout: "72%", plugins: { legend: { display: false }, tooltip: { callbacks: { label: (context) => `${context.label}: ${context.raw}%` } } } };

  return <main>
    <div className="page-header"><div><p className="eyebrow">ANALYSIS</p><h2>Portfolio Intelligence</h2><p>Understand your portfolio using deterministic insights and indicators.</p></div><div className="observation-note"><ShieldCheck size={15} /> Portfolio observations, not financial advice</div></div>
    <div className="stat-grid intelligence-stat-grid">
      <MetricCard icon={<BriefcaseBusiness size={16} />} label="Net worth" value={formatInr(summary.netWorth)} />
      <MetricCard icon={<WalletCards size={16} />} label="Available cash" value={formatInr(summary.wallet?.availableBalance)} />
      <MetricCard icon={<BarChart3 size={16} />} label="Invested value" value={formatInr(summary.investedValue)} />
      <MetricCard icon={<TrendingIcon positive={summary.pnl >= 0} />} label="Unrealized P&L" value={formatInr(summary.pnl)} positive={summary.pnl >= 0} />
      <MetricCard icon={<CircleDollarSign size={16} />} label="Holdings count" value={summary.holdingsCount} />
    </div>
    <div className="intelligence-grid">
      <section className="surface-card allocation-card"><div className="card-heading"><div><h3>Allocation</h3><p>Based on current portfolio summary</p></div></div><div className="allocation-visual"><div className="allocation-chart"><Doughnut data={allocationData} options={allocationOptions} /><strong>{summary.investedPercentage}%</strong></div><div className="allocation-legend"><AllocationRow color="#dfe2ea" label="Cash allocation" value={`${summary.cashPercentage}%`} /><AllocationRow color="#5b5bd6" label="Invested allocation" value={`${summary.investedPercentage}%`} /></div></div></section>
      <section className="surface-card concentration-card"><div className="card-heading"><div><h3>Holdings Concentration</h3><p>Exposure from actual user holdings</p></div></div>{hasHoldings ? <><div className="concentration-symbol"><span>Largest holding</span><strong>{summary.largestHolding}</strong></div><div className="concentration-number"><strong>{summary.largestHoldingPercentage}%</strong><span>of invested value</span></div><div className="concentration-meta"><span>{summary.holdingsCount} holdings</span><span>{formatInr(summary.currentValue)} portfolio value</span></div></> : <div className="intelligence-empty"><BriefcaseBusiness size={24} /><strong>No holdings yet</strong><span>Your portfolio intelligence will appear here after you make virtual trades.</span></div>}</section>
    </div>
    <div className="intelligence-grid">
      <section className="surface-card"><div className="card-heading"><div><h3>Portfolio Indicators</h3><p>Deterministic observations, not recommendations.</p></div><ShieldCheck size={18} /></div><div className="indicator-list">{summary.indicators?.map((indicator) => <div className={`indicator-row ${indicator.level === "Attention" ? "attention" : "info"}`} key={`${indicator.level}-${indicator.label}`}><span className="indicator-icon">{indicator.level === "Attention" ? <AlertTriangle size={16} /> : <ShieldCheck size={16} />}</span><div><strong>{indicator.label}</strong><p>{indicator.detail}</p></div><small>{indicator.level}</small></div>)}</div></section>
      <section className="surface-card"><div className="card-heading"><div><h3>Portfolio Insights</h3><p>Generated from your current portfolio data.</p></div><Lightbulb size={18} /></div><div className="insight-list">{summary.insights?.map((insight) => <div className="insight-line" key={insight}><Lightbulb size={15} /><span>{insight}</span></div>)}</div></section>
    </div>
  </main>;
};

const MetricCard = ({ icon, label, value, positive }) => <article className="stat-card"><div className="stat-card-top"><span>{label}</span><span className="stat-card-icon">{icon}</span></div><div className={positive === undefined ? "stat-card-value" : positive ? "stat-card-value profit" : "stat-card-value loss"}>{value}</div><p className="stat-card-subtitle">From /portfolio/summary</p></article>;
const TrendingIcon = ({ positive }) => <span className={positive ? "profit" : "loss"}><BarChart3 size={16} /></span>;
const AllocationRow = ({ color, label, value }) => <div className="allocation-row"><span><i style={{ background: color }} />{label}</span><strong>{value}</strong></div>;

export default PortfolioIntelligence;
