const { Schema } = require("mongoose");

const WalletSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
    balancePaise: { type: Number, required: true, min: 0 },
    availableBalancePaise: { type: Number, required: true, min: 0 },
    investedAmountPaise: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

module.exports = { WalletSchema };
