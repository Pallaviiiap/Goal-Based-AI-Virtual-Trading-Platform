import React, { useState ,useContext } from "react";
import { X } from "lucide-react";

import api, { getApiError } from "../api";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

// BuyActionWindow component to handle the buying of stocks
const BuyActionWindow = ({ uid }) => {
    const { closeBuyWindow } = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Function to handle the "Buy" button click
  const handleBuyClick = async () => {
    setError("");
    setIsSubmitting(true);
    try {
      await api.post("/newOrder", { symbol: uid, quantity: Number(stockQuantity), price: Number(stockPrice), side: "BUY" });
      closeBuyWindow();
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelClick = () => {
    closeBuyWindow();
  };

    return (
    <div className="modal-backdrop">
      <section className="trade-modal" id="buy-window" role="dialog" aria-modal="true" aria-labelledby="buy-window-title">
        <div className="modal-title-row">
          <div><p className="eyebrow">REGULAR ORDER</p><h2 id="buy-window-title">Buy {uid}</h2></div>
          <button className="modal-close" type="button" onClick={handleCancelClick} aria-label="Close buy dialog"><X size={18} /></button>
        </div>
        <p className="modal-description">Enter the quantity and price for your buy order.</p>
        {error && <div className="auth-error" role="alert">{error}</div>}
        <div className="inputs">
          <label><span>Quantity</span><input type="number" name="qty" id="qty" min="1" onChange={(e) => setStockQuantity(e.target.value)} value={stockQuantity} /></label>
          <label><span>Price</span><input type="number" name="price" id="price" min="0" step="0.05" onChange={(e) => setStockPrice(e.target.value)} value={stockPrice} /></label>
        </div>
        <div className="modal-footer"><span>Virtual funds only</span><div><button className="btn btn-secondary" type="button" onClick={handleCancelClick}>Cancel</button><button className="btn btn-primary" type="button" disabled={isSubmitting} onClick={handleBuyClick}>{isSubmitting ? "Placing..." : "Buy order"}</button></div>
        </div>
      </section>
    </div>
  );
};

export default BuyActionWindow;