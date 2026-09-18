const { Schema } = require("mongoose");

const GoalTransactionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    goalId: { type: Schema.Types.ObjectId, ref: "Goal", required: true, index: true },
    type: { type: String, enum: ["CONTRIBUTION", "WITHDRAWAL"], required: true },
    amountPaise: { type: Number, required: true, min: 1 },
  },
  { timestamps: true }
);

module.exports = { GoalTransactionSchema };
