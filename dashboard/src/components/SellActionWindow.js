import React, { useState, useContext } from "react";
import api, { getApiError } from "../api";
import { X } from "lucide-react";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const SellActionWindow = ({ uid }) => {
  const { closeSellWindow } = useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSellClick = async () => {
    setError("");
    setIsSubmitting(true);
    try {
      await api.post("/newOrder", { symbol: uid, quantity: Number(stockQuantity), price: Number(stockPrice), side: "SELL" });
      closeSellWindow();
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelClick = () => {
    closeSellWindow();
  };

  return (
    <div className="modal-backdrop">
      <section className="trade-modal" id="sell-window" role="dialog" aria-modal="true" aria-labelledby="sell-window-title">
        <div className="modal-title-row">
          <div><p className="eyebrow">REGULAR ORDER</p><h2 id="sell-window-title">Sell {uid}</h2></div>
          <button className="modal-close" type="button" onClick={handleCancelClick} aria-label="Close sell dialog"><X size={18} /></button>
        </div>
        <p className="modal-description">Enter the quantity and price for your sell order.</p>
        {error && <div className="auth-error" role="alert">{error}</div>}
        <div className="inputs">
          <label><span>Quantity</span>
            <input
              type="number"
              name="qty"
              id="qty"
              value={stockQuantity}
              onChange={(e) =>
                setStockQuantity(Number(e.target.value))
              }
            />
          </label>
          <label><span>Price</span>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              value={stockPrice}
              onChange={(e) =>
                setStockPrice(Number(e.target.value))
              }
            />
          </label>
        </div>
        <div className="modal-footer"><span>Virtual funds only</span><div><button className="btn btn-secondary" type="button" onClick={handleCancelClick}>Cancel</button><button className="btn btn-danger" type="button" disabled={isSubmitting} onClick={handleSellClick}>{isSubmitting ? "Placing..." : "Sell order"}</button></div></div>
      </section>
    </div>
  );
};

export default SellActionWindow;