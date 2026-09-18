const { model } = require("mongoose");
const { GoalTransactionSchema } = require("../schemas/GoalTransactionSchema");

const GoalTransactionModel = model("GoalTransaction", GoalTransactionSchema);

module.exports = { GoalTransactionModel };
