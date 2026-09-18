import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardList } from "lucide-react";
import api, { getApiError } from "../api";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/orders").then((response) => setOrders(response.data)).catch((requestError) => setError(getApiError(requestError)));
  }, []);

  return (
    <main>
      <div className="page-header"><div><p className="eyebrow">INVEST</p><h2>Orders</h2><p>Review your virtual trading activity.</p></div></div>
      {error && <div className="auth-error" role="alert">{error}</div>}
      {orders.length === 0 ? <section className="surface-card empty-state">
        <div><ClipboardList className="empty-state-icon" size={34} strokeWidth={1.5} /><h3>No orders today</h3><p>Your new virtual orders will appear here.</p><Link to="/" className="btn btn-primary">Open dashboard</Link></div>
      </section> : <section className="surface-card table-scroll"><table className="order-table"><thead><tr><th>Symbol</th><th>Side</th><th>Quantity</th><th>Price</th><th>Status</th><th>Time</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td className="instrument-cell"><strong>{order.symbol}</strong><span>{order.orderType}</span></td><td className={order.side === "BUY" ? "profit" : "loss"}>{order.side}</td><td>{order.quantity}</td><td>₹{order.price.toFixed(2)}</td><td>{order.status}</td><td>{new Date(order.createdAt).toLocaleString()}</td></tr>)}</tbody></table></section>}
    </main>
  );
};

export default Orders;