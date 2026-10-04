import React from "react";

const TradeFlowWordmark = ({ className = "" }) => {
  return (
    <div className={`tradeflow-brand-container ${className}`} aria-label="tradeFlow">
      {/* Original Futuristic Geometric Emblem */}
      <div className="tradeflow-brand-emblem" aria-hidden="true">
        <svg width="34" height="34" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="tfEmblemGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
            <linearGradient id="tfInnerGrad" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>
          {/* Futuristic geometric outer hex/diamond contour */}
          <path
            d="M 14 2 L 25 8 L 25 20 L 14 26 L 3 20 L 3 8 Z"
            stroke="url(#tfEmblemGrad)"
            strokeWidth="2.2"
            fill="rgba(147, 51, 234, 0.18)"
          />
          {/* Internal stylized dynamic flow paths */}
          <path
            d="M 8 11 L 14 7 L 20 11 M 8 17 L 14 21 L 20 17"
            stroke="url(#tfInnerGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Central geometric pulse node */}
          <circle cx="14" cy="14" r="2.4" fill="#ffffff" />
        </svg>
      </div>

      {/* Futuristic geometric wordmark inspired by NEVERA's wide horizontal aesthetic */}
      <span className="tradeflow-wordmark-text">
        <span className="tradeflow-part-trade">trade</span>
        <span className="tradeflow-part-flow">Flow</span>
      </span>
    </div>
  );
};

export default TradeFlowWordmark;
