const mongoose = require("mongoose");
const { WalletModel } = require("../model/WalletModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { TradeModel } = require("../model/TradeModel");
const { toPaise } = require("../utils/money");

const validateOrderInput = ({ symbol, quantity, price, side }) => {
  const normalizedSymbol = String(symbol || "").trim().toUpperCase();
  const numericQuantity = Number(quantity);
  if (!normalizedSymbol || !Number.isInteger(numericQuantity) || numericQuantity <= 0) {
    const error = new Error("Symbol and a positive whole-number quantity are required");
    error.statusCode = 422;
    throw error;
  }
  if (!["BUY", "SELL"].includes(side)) {
    const error = new Error("Side must be BUY or SELL");
    error.statusCode = 422;
    throw error;
  }
  return { symbol: normalizedSymbol, quantity: numericQuantity, pricePaise: toPaise(price), side };
};

const executeOrder = async (userId, input) => {
  const orderInput = validateOrderInput(input);
  const session = await mongoose.startSession();

  try {
    let result;
    await session.withTransaction(async () => {
      const wallet = await WalletModel.findOne({ userId }).session(session);
      if (!wallet) {
        const error = new Error("Virtual wallet not found");
        error.statusCode = 404;
        throw error;
      }

      const totalPaise = orderInput.quantity * orderInput.pricePaise;
      let holding = await HoldingsModel.findOne({ userId, name: orderInput.symbol }).session(session);

      if (orderInput.side === "BUY") {
        if (wallet.availableBalancePaise < totalPaise) {
          const error = new Error("Insufficient virtual balance");
          error.statusCode = 422;
          throw error;
        }

        if (holding) {
          const nextQuantity = holding.qty + orderInput.quantity;
          holding.avgBuyPricePaise = Math.round(((holding.avgBuyPricePaise * holding.qty) + totalPaise) / nextQuantity);
          holding.qty = nextQuantity;
          holding.investedPaise += totalPaise;
          holding.currentPricePaise = orderInput.pricePaise;
          holding.currentValuePaise = nextQuantity * orderInput.pricePaise;
          await holding.save({ session });
        } else {
          holding = new HoldingsModel({
            userId,
            name: orderInput.symbol,
            qty: orderInput.quantity,
            avgBuyPricePaise: orderInput.pricePaise,
            currentPricePaise: orderInput.pricePaise,
            investedPaise: totalPaise,
            currentValuePaise: totalPaise,
          });
          await holding.save({ session });
        }

        wallet.balancePaise -= totalPaise;
        wallet.availableBalancePaise -= totalPaise;
        wallet.investedAmountPaise += totalPaise;
      } else {
        if (!holding || holding.qty < orderInput.quantity) {
          const error = new Error("Insufficient holdings for this sale");
          error.statusCode = 422;
          throw error;
        }

        holding.qty -= orderInput.quantity;
        holding.investedPaise = holding.avgBuyPricePaise * holding.qty;
        holding.currentPricePaise = orderInput.pricePaise;
        holding.currentValuePaise = orderInput.pricePaise * holding.qty;
        if (holding.qty === 0) {
          await HoldingsModel.deleteOne({ _id: holding._id }).session(session);
        } else {
          await holding.save({ session });
        }

        wallet.balancePaise += totalPaise;
        wallet.availableBalancePaise += totalPaise;
        wallet.investedAmountPaise = Math.max(0, wallet.investedAmountPaise - (holding.avgBuyPricePaise * orderInput.quantity));
      }

      const order = await OrdersModel.create([{
        userId,
        symbol: orderInput.symbol,
        quantity: orderInput.quantity,
        pricePaise: orderInput.pricePaise,
        side: orderInput.side,
        orderType: "MARKET",
        status: "EXECUTED",
      }], { session });

      const trade = await TradeModel.create([{
        userId,
        orderId: order[0]._id,
        symbol: orderInput.symbol,
        quantity: orderInput.quantity,
        pricePaise: orderInput.pricePaise,
        side: orderInput.side,
      }], { session });

      await PositionsModel.findOneAndUpdate(
        { userId, name: orderInput.symbol },
        {
          userId,
          name: orderInput.symbol,
          product: "CNC",
          qty: orderInput.side === "BUY" ? (holding ? holding.qty : orderInput.quantity) : (holding ? holding.qty : 0),
          avgBuyPricePaise: holding ? holding.avgBuyPricePaise : orderInput.pricePaise,
          currentPricePaise: orderInput.pricePaise,
          isLoss: false,
        },
        { upsert: true, new: true, session }
      );

      if (orderInput.side === "SELL" && holding && holding.qty === 0) {
        await PositionsModel.deleteOne({ userId, name: orderInput.symbol }).session(session);
      }

      await wallet.save({ session });
      result = { order: order[0], trade: trade[0], wallet };
    });
    return result;
  } finally {
    await session.endSession();
  }
};

module.exports = { executeOrder };
