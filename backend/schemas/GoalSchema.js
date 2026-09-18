const { Schema } = require("mongoose");

const GoalSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    category: { type: String, enum: ["Emergency Fund", "Education", "Car", "Travel", "Home", "Retirement", "Custom"], required: true },
    targetAmountPaise: { type: Number, required: true, min: 1 },
    currentAmountPaise: { type: Number, required: true, min: 0, default: 0 },
    targetDate: { type: Date, required: true },
    monthlyContributionPaise: { type: Number, required: true, min: 0, default: 0 },
    priority: { type: String, enum: ["LOW", "MEDIUM", "HIGH"], default: "MEDIUM" },
    riskPreference: { type: String, enum: ["Conservative", "Moderate", "Aggressive"], default: "Moderate" },
    description: { type: String, trim: true, maxlength: 500, default: "" },
    status: { type: String, enum: ["Active", "Completed", "Paused"], default: "Active" },
  },
  { timestamps: true }
);

GoalSchema.index({ userId: 1, status: 1 });

module.exports = { GoalSchema };
