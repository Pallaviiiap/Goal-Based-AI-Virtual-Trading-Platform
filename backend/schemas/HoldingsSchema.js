const { Schema } = require("mongoose");

const HoldingsSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true, uppercase: true },
    qty: { type: Number, required: true, min: 0 },
    avgBuyPricePaise: { type: Number, required: true, min: 0 },
    currentPricePaise: { type: Number, required: true, min: 0 },
    investedPaise: { type: Number, required: true, min: 0 },
    currentValuePaise: { type: Number, required: true, min: 0 },
    net: { type: String, default: "0.00%" },
    day: { type: String, default: "0.00%" },
  },
  { timestamps: true }
);

HoldingsSchema.index({ userId: 1, name: 1 }, { unique: true });

module.exports = { HoldingsSchema };
