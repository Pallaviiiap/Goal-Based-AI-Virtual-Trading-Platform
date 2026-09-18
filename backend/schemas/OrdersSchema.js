const { Schema } = require("mongoose");

const OrdersSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    symbol: { type: String, required: true, trim: true, uppercase: true },
    quantity: { type: Number, required: true, min: 1 },
    pricePaise: { type: Number, required: true, min: 1 },
    side: { type: String, enum: ["BUY", "SELL"], required: true },
    orderType: { type: String, enum: ["MARKET"], default: "MARKET" },
    status: { type: String, enum: ["EXECUTED", "REJECTED"], required: true },
    rejectionReason: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = { OrdersSchema };
