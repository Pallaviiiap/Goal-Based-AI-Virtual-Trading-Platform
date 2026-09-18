import React, { useState, useEffect } from "react";

import api, { getApiError } from "../api";

// useEffect to fetch data from the backend API and update the state with the fetched data
// useState to store the fetched data in the component's state
import {VerticalGraph } from "./VerticalGraph";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const [portfolioSummary, setPortfolioSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/allHoldings"), api.get("/portfolio/summary")])
      .then(([holdingsResponse, summaryResponse]) => {
        setAllHoldings(holdingsResponse.data);
        setPortfolioSummary(summaryResponse.data);
      })
      .catch((requestError) => setError(getApiError(requestError)))
      .finally(() => setIsLoading(false));
  }, []);

  const labels = allHoldings.map((subArray) => subArray.name);
  const data = {
    labels,
    datasets: [
      {
        label: "Current value",
        data: allHoldings.map((stock) => stock.currentValue),
        backgroundColor: "rgba(91, 91, 214, 0.65)",
      },
    ],
  };

  const formatInr = (value) => `₹${Number(value || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  if (isLoading) {
    return <main><div className="page-header"><div><p className="eyebrow">INVEST</p><h2>Portfolio</h2><p>Your long-term portfolio positions.</p></div></div><div className="loading-state">Loading your portfolio...</div></main>;
  }

  if (error) {
    return <main><div className="page-header"><div><p className="eyebrow">INVEST</p><h2>Portfolio</h2><p>Your long-term portfolio positions.</p></div></div><div className="auth-error" role="alert">{error}</div></main>;
  }

  return (
    <main>
      <div className="page-header"><div><p className="eyebrow">INVEST</p><h2>Portfolio</h2><p>Your long-term portfolio positions.</p></div><span className="page-note">{allHoldings.length} instruments</span></div>
      <div className="summary-stats"><div className="summary-stat"><p>Total investment</p><strong>{formatInr(portfolioSummary.investedValue)}</strong></div><div className="summary-stat"><p>Current value</p><strong>{formatInr(portfolioSummary.currentValue)}</strong></div><div className="summary-stat"><p>Unrealized P&amp;L</p><strong className={portfolioSummary.pnl >= 0 ? "profit" : "loss"}>{formatInr(portfolioSummary.pnl)}</strong></div></div>
      <div className="surface-card table-scroll">
        <table>
          <thead><tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Cur. val</th>
            <th>P&L</th>
            <th>Net chg.</th>
            <th>Day chg.</th>
          </tr></thead>
          <tbody>
          {allHoldings.map((stock , index) => {
            const curValue =  stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";

            return (
                <tr key={index} >
            <td className="instrument-cell"><strong>{stock.name}</strong><span>Equity</span></td>
            <td>{stock.qty}</td>
            <td>{formatInr(stock.avg)}</td>
            <td>{formatInr(stock.price)}</td>
            <td>{formatInr(stock.currentValue ?? curValue)}</td>
            <td className={profClass}>{formatInr(stock.pnl ?? (curValue - stock.avg * stock.qty))}</td>
            <td className={profClass}>{stock.net}</td>
            <td className={stock.isLoss ? "loss" : "profit"}>{stock.day}</td>
          </tr>
            );
          })}</tbody>
        </table>
      </div>
      {allHoldings.length > 0 ? <section className="surface-card"><div className="card-heading"><div><h3>Holdings distribution</h3><p>Current value across your actual portfolio</p></div></div><VerticalGraph data={data} /></section> : <section className="surface-card empty-state"><div><h3>Your portfolio is currently empty.</h3><p>Make a virtual trade to see holdings distribution here.</p></div></section>}
    </main>
  );
};

export default Holdings;