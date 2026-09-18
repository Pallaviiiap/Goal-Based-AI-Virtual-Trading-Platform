const { Schema } = require("mongoose");

const TradeSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    orderId: { type: Schema.Types.ObjectId, ref: "Order", required: true },
    symbol: { type: String, required: true, trim: true, uppercase: true },
    quantity: { type: Number, required: true, min: 1 },
    pricePaise: { type: Number, required: true, min: 1 },
    side: { type: String, enum: ["BUY", "SELL"], required: true },
    executedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = { TradeSchema };
