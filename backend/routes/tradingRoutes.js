const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { TradeModel } = require("../model/TradeModel");
const { WalletModel } = require("../model/WalletModel");
const { executeOrder } = require("../services/tradingService");
const { getPortfolioSummary } = require("../services/portfolioService");
const { fromPaise } = require("../utils/money");

const router = express.Router();
router.use(requireAuth);

const walletResponse = (wallet) => ({
  id: wallet._id,
  balance: fromPaise(wallet.balancePaise),
  availableBalance: fromPaise(wallet.availableBalancePaise),
  investedAmount: fromPaise(wallet.investedAmountPaise),
  balancePaise: wallet.balancePaise,
  availableBalancePaise: wallet.availableBalancePaise,
  investedAmountPaise: wallet.investedAmountPaise,
});

const holdingResponse = (holding) => ({
  id: holding._id,
  name: holding.name,
  qty: holding.qty,
  avg: fromPaise(holding.avgBuyPricePaise),
  price: fromPaise(holding.currentPricePaise),
  investedValue: fromPaise(holding.investedPaise),
  currentValue: fromPaise(holding.currentValuePaise),
  pnl: fromPaise(holding.currentValuePaise - holding.investedPaise),
  net: holding.net,
  day: holding.day,
});

const positionResponse = (position) => ({
  id: position._id,
  product: position.product,
  name: position.name,
  qty: position.qty,
  avg: fromPaise(position.avgBuyPricePaise),
  price: fromPaise(position.currentPricePaise),
  pnl: fromPaise((position.currentPricePaise - position.avgBuyPricePaise) * position.qty),
  net: position.net,
  day: position.day,
  isLoss: position.isLoss,
});

const orderResponse = (order) => ({
  id: order._id,
  symbol: order.symbol,
  name: order.symbol,
  quantity: order.quantity,
  qty: order.quantity,
  price: fromPaise(order.pricePaise),
  side: order.side,
  orderType: order.orderType,
  status: order.status,
  createdAt: order.createdAt,
});

router.get("/wallet", async (req, res, next) => {
  try {
    const wallet = await WalletModel.findOne({ userId: req.user.id });
    if (!wallet) return res.status(404).json({ message: "Virtual wallet not found" });
    return res.json(walletResponse(wallet));
  } catch (error) {
    return next(error);
  }
});

router.get(["/allHoldings", "/holdings"], async (req, res, next) => {
  try {
    const holdings = await HoldingsModel.find({ userId: req.user.id }).sort({ name: 1 });
    return res.json(holdings.map(holdingResponse));
  } catch (error) {
    return next(error);
  }
});

router.get(["/allPositions", "/positions"], async (req, res, next) => {
  try {
    const positions = await PositionsModel.find({ userId: req.user.id }).sort({ name: 1 });
    return res.json(positions.filter((position) => position.qty > 0).map(positionResponse));
  } catch (error) {
    return next(error);
  }
});

router.get("/orders", async (req, res, next) => {
  try {
    const orders = await OrdersModel.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return res.json(orders.map(orderResponse));
  } catch (error) {
    return next(error);
  }
});

router.get("/trades", async (req, res, next) => {
  try {
    const trades = await TradeModel.find({ userId: req.user.id }).sort({ executedAt: -1 });
    return res.json(trades.map((trade) => ({
      id: trade._id,
      symbol: trade.symbol,
      quantity: trade.quantity,
      price: fromPaise(trade.pricePaise),
      side: trade.side,
      executedAt: trade.executedAt,
    })));
  } catch (error) {
    return next(error);
  }
});

router.get(["/portfolio", "/portfolio/summary"], async (req, res, next) => {
  try {
    return res.json(await getPortfolioSummary(req.user.id));
  } catch (error) {
    return next(error);
  }
});

router.post(["/newOrder", "/orders"], async (req, res, next) => {
  try {
    const side = req.body.side || req.body.mode;
    const symbol = req.body.symbol || req.body.name;
    const quantity = req.body.quantity || req.body.qty;
    const result = await executeOrder(req.user.id, {
      symbol,
      quantity,
      price: req.body.price,
      side: String(side || "").toUpperCase(),
    });
    return res.status(201).json({
      message: "Virtual order executed successfully",
      order: orderResponse(result.order),
      trade: {
        id: result.trade._id,
        symbol: result.trade.symbol,
        quantity: result.trade.quantity,
        price: fromPaise(result.trade.pricePaise),
        side: result.trade.side,
      },
      wallet: walletResponse(result.wallet),
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
