const { model } = require("mongoose");
const { WalletSchema } = require("../schemas/WalletSchema");

const WalletModel = model("Wallet", WalletSchema);

module.exports = { WalletModel };
