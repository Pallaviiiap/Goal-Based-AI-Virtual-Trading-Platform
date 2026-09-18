import React from "react";
import { useState, useEffect } from "react";
import api, { getApiError } from "../api";
//import { positions } from "../data/data";

const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/allPositions")
      .then((res) => {
        setAllPositions(res.data);
      })
      .catch((error) => {
        setError(getApiError(error));
      });
  }, []);
  return (
    <main>
      <div className="page-header"><div><p className="eyebrow">INVEST</p><h2>Positions</h2><p>Review your open trading positions.</p></div><span className="page-note">{allPositions.length} open positions</span></div>
      {error && <div className="auth-error" role="alert">{error}</div>}
      <div className="surface-card table-scroll">
        <table>
          <thead><tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Chg.</th>
          </tr></thead>
          <tbody>
          {allPositions.map((stock , index) => {
                      const curValue =  stock.price * stock.qty;
                      const isProfit = curValue - stock.avg * stock.qty >= 0.0;
                      const profClass = isProfit ? "profit" : "loss";
                      const dayClass = stock.isLoss ? "loss" : "profit";

            return (
                <tr key={index} >
            <td>{stock.product}</td>
            <td>{stock.name}</td>
            <td>{stock.qty}</td>
            <td>{stock.avg.toFixed(2)}</td>
            <td>{stock.price.toFixed(2)}</td>
            <td className={profClass}>{(curValue - stock.avg * stock.qty).toFixed(2)}</td>
            <td className={dayClass}>{stock.day}</td>
          </tr>
            );
          })}</tbody>
        </table>
      </div>
    </main>
  );
};

export default Positions;