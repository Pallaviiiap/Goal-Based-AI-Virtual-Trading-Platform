const { model } = require("mongoose");
const { TradeSchema } = require("../schemas/TradeSchema");

const TradeModel = model("Trade", TradeSchema);

module.exports = { TradeModel };
