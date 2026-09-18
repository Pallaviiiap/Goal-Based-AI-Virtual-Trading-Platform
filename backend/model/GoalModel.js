const { model } = require("mongoose");
const { GoalSchema } = require("../schemas/GoalSchema");

const GoalModel = model("Goal", GoalSchema);

module.exports = { GoalModel };
