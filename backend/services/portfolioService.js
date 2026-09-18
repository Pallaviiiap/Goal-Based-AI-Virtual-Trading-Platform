const { HoldingsModel } = require("../model/HoldingsModel");
const { WalletModel } = require("../model/WalletModel");
const { fromPaise } = require("../utils/money");

const getPortfolioSummary = async (userId) => {
  const [wallet, holdings] = await Promise.all([
    WalletModel.findOne({ userId }),
    HoldingsModel.find({ userId }).sort({ currentValuePaise: -1 }),
  ]);

  if (!wallet) {
    const error = new Error("Virtual wallet not found");
    error.statusCode = 404;
    throw error;
  }

  const investedValuePaise = holdings.reduce((total, holding) => total + holding.investedPaise, 0);
  const currentValuePaise = holdings.reduce((total, holding) => total + holding.currentValuePaise, 0);
  const cashPaise = wallet.balancePaise;
  const netWorthPaise = cashPaise + currentValuePaise;
  const largestHoldingPaise = holdings[0]?.currentValuePaise || 0;
  const cashPercentage = netWorthPaise ? (cashPaise / netWorthPaise) * 100 : 0;
  const investedPercentage = netWorthPaise ? (currentValuePaise / netWorthPaise) * 100 : 0;
  const largestHoldingPercentage = currentValuePaise ? (largestHoldingPaise / currentValuePaise) * 100 : 0;
  const insights = [];

  if (holdings.length === 0) insights.push("Your virtual wallet is currently uninvested.");
  else insights.push(`You currently have ${holdings.length} holding${holdings.length === 1 ? "" : "s"}.`);
  if (cashPaise > currentValuePaise) insights.push(`${fromPaise(cashPaise)} of your virtual wallet is currently uninvested.`);
  if (largestHoldingPercentage >= 40) insights.push(`Your largest holding represents ${largestHoldingPercentage.toFixed(1)}% of your invested portfolio.`);

  const indicators = [];
  if (largestHoldingPercentage >= 40) indicators.push({ level: "Attention", label: "High concentration", detail: "One holding represents a large share of invested value." });
  if (cashPercentage >= 70) indicators.push({ level: "Info", label: "Large cash allocation", detail: "Most of your virtual net worth is not invested." });
  if (holdings.length > 0 && holdings.length < 4) indicators.push({ level: "Attention", label: "Low diversification", detail: "Your portfolio contains fewer than four holdings." });
  if (indicators.length === 0) indicators.push({ level: "Info", label: "Balanced allocation", detail: "No deterministic concentration indicator is currently triggered." });

  return {
    wallet: {
      balance: fromPaise(wallet.balancePaise),
      availableBalance: fromPaise(wallet.availableBalancePaise),
      investedAmount: fromPaise(wallet.investedAmountPaise),
    },
    investedValue: fromPaise(investedValuePaise),
    currentValue: fromPaise(currentValuePaise),
    pnl: fromPaise(currentValuePaise - investedValuePaise),
    netWorth: fromPaise(netWorthPaise),
    holdingsCount: holdings.length,
    cashPercentage: Number(cashPercentage.toFixed(2)),
    investedPercentage: Number(investedPercentage.toFixed(2)),
    largestHolding: holdings[0]?.name || null,
    largestHoldingPercentage: Number(largestHoldingPercentage.toFixed(2)),
    insights,
    indicators,
  };
};

module.exports = { getPortfolioSummary };
