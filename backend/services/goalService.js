const mongoose = require("mongoose");
const { GoalModel } = require("../model/GoalModel");
const { GoalTransactionModel } = require("../model/GoalTransactionModel");
const { WalletModel } = require("../model/WalletModel");
const { toPaise, fromPaise } = require("../utils/money");

const categories = ["Emergency Fund", "Education", "Car", "Travel", "Home", "Retirement", "Custom"];
const priorities = ["LOW", "MEDIUM", "HIGH"];
const risks = ["Conservative", "Moderate", "Aggressive"];
const statuses = ["Active", "Completed", "Paused"];

const daysBetween = (date) => Math.max(0, Math.ceil((new Date(date).getTime() - Date.now()) / 86400000));
const monthsRemaining = (date) => Math.max(1, Math.ceil(daysBetween(date) / 30.4375));

const serializeGoal = (goal) => {
  const remainingAmountPaise = Math.max(0, goal.targetAmountPaise - goal.currentAmountPaise);
  const progress = goal.targetAmountPaise ? Math.min(100, (goal.currentAmountPaise / goal.targetAmountPaise) * 100) : 0;
  const months = monthsRemaining(goal.targetDate);
  return {
    id: goal._id,
    name: goal.name,
    category: goal.category,
    targetAmount: fromPaise(goal.targetAmountPaise),
    currentAmount: fromPaise(goal.currentAmountPaise),
    remainingAmount: fromPaise(remainingAmountPaise),
    targetDate: goal.targetDate,
    daysRemaining: daysBetween(goal.targetDate),
    monthsRemaining: months,
    monthlyContribution: fromPaise(goal.monthlyContributionPaise),
    requiredMonthlyContribution: fromPaise(Math.ceil(remainingAmountPaise / months)),
    progress: Number(progress.toFixed(2)),
    priority: goal.priority,
    riskPreference: goal.riskPreference,
    description: goal.description,
    status: goal.status,
    createdAt: goal.createdAt,
    updatedAt: goal.updatedAt,
  };
};

const validateGoalInput = (input, { partial = false } = {}) => {
  const values = {};
  if (!partial || input.name !== undefined) {
    if (!String(input.name || "").trim()) throw Object.assign(new Error("Goal name is required"), { statusCode: 422 });
    values.name = String(input.name).trim();
  }
  if (!partial || input.category !== undefined) {
    if (!categories.includes(input.category)) throw Object.assign(new Error("Choose a valid goal category"), { statusCode: 422 });
    values.category = input.category;
  }
  if (!partial || input.targetAmount !== undefined) {
    values.targetAmountPaise = toPaise(input.targetAmount);
  }
  if (!partial || input.currentAmount !== undefined) {
    const current = input.currentAmount === undefined ? 0 : Number(input.currentAmount);
    if (!Number.isFinite(current) || current < 0) throw Object.assign(new Error("Current amount cannot be negative"), { statusCode: 422 });
    values.currentAmountPaise = Math.round(current * 100);
  }
  if (!partial || input.targetDate !== undefined) {
    const targetDate = new Date(input.targetDate);
    if (Number.isNaN(targetDate.getTime())) throw Object.assign(new Error("Target date is invalid"), { statusCode: 422 });
    if ((!partial || input.status === undefined || input.status === "Active") && targetDate <= new Date()) throw Object.assign(new Error("Active goal target date must be in the future"), { statusCode: 422 });
    values.targetDate = targetDate;
  }
  if (!partial || input.monthlyContribution !== undefined) {
    const monthly = input.monthlyContribution === undefined ? 0 : Number(input.monthlyContribution);
    if (!Number.isFinite(monthly) || monthly < 0) throw Object.assign(new Error("Monthly contribution cannot be negative"), { statusCode: 422 });
    values.monthlyContributionPaise = Math.round(monthly * 100);
  }
  if (input.priority !== undefined) {
    if (!priorities.includes(input.priority)) throw Object.assign(new Error("Priority is invalid"), { statusCode: 422 });
    values.priority = input.priority;
  }
  if (input.riskPreference !== undefined) {
    if (!risks.includes(input.riskPreference)) throw Object.assign(new Error("Risk preference is invalid"), { statusCode: 422 });
    values.riskPreference = input.riskPreference;
  }
  if (input.status !== undefined) {
    if (!statuses.includes(input.status)) throw Object.assign(new Error("Goal status is invalid"), { statusCode: 422 });
    values.status = input.status;
  }
  if (input.description !== undefined) values.description = String(input.description).trim();
  return values;
};

const getOwnedGoal = async (userId, goalId) => {
  if (!mongoose.isValidObjectId(goalId)) return null;
  return GoalModel.findOne({ _id: goalId, userId });
};

const createGoal = async (userId, input) => {
  const values = validateGoalInput(input);
  const goal = await GoalModel.create({ userId, ...values });
  return serializeGoal(goal);
};

const updateGoal = async (userId, goalId, input) => {
  const goal = await getOwnedGoal(userId, goalId);
  if (!goal) return null;
  const values = validateGoalInput(input, { partial: true });
  Object.assign(goal, values);
  await goal.save();
  return serializeGoal(goal);
};

const contribute = async (userId, goalId, amount, type) => {
  const amountPaise = toPaise(amount);
  const session = await mongoose.startSession();
  let result;
  try {
    await session.withTransaction(async () => {
      const goal = await GoalModel.findOne({ _id: goalId, userId }).session(session);
      const wallet = await WalletModel.findOne({ userId }).session(session);
      if (!goal) throw Object.assign(new Error("Goal not found"), { statusCode: 404 });
      if (!wallet) throw Object.assign(new Error("Virtual wallet not found"), { statusCode: 404 });
      if (type === "CONTRIBUTION") {
        if (wallet.availableBalancePaise < amountPaise) throw Object.assign(new Error("Insufficient virtual wallet balance"), { statusCode: 422 });
        wallet.balancePaise -= amountPaise;
        wallet.availableBalancePaise -= amountPaise;
        goal.currentAmountPaise += amountPaise;
      } else {
        if (goal.currentAmountPaise < amountPaise) throw Object.assign(new Error("Withdrawal exceeds the goal allocation"), { statusCode: 422 });
        wallet.balancePaise += amountPaise;
        wallet.availableBalancePaise += amountPaise;
        goal.currentAmountPaise -= amountPaise;
        if (goal.status === "Completed" && goal.currentAmountPaise < goal.targetAmountPaise) goal.status = "Active";
      }
      if (goal.currentAmountPaise >= goal.targetAmountPaise) goal.status = "Completed";
      await goal.save({ session });
      await wallet.save({ session });
      const transaction = await GoalTransactionModel.create([{ userId, goalId, type, amountPaise }], { session });
      result = { goal, transaction: transaction[0] };
    });
    return { goal: serializeGoal(result.goal), transaction: { id: result.transaction._id, type: result.transaction.type, amount: fromPaise(result.transaction.amountPaise) } };
  } finally {
    await session.endSession();
  }
};

const getGoalSummary = async (userId) => {
  const goals = await GoalModel.find({ userId }).sort({ targetDate: 1 });
  const serialized = goals.map(serializeGoal);
  const active = serialized.filter((goal) => goal.status === "Active");
  const completed = serialized.filter((goal) => goal.status === "Completed");
  const totalTargetAmount = serialized.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const totalCurrentAmount = serialized.reduce((sum, goal) => sum + goal.currentAmount, 0);
  return {
    totalGoals: serialized.length,
    activeGoals: active.length,
    completedGoals: completed.length,
    totalTargetAmount: Number(totalTargetAmount.toFixed(2)),
    totalCurrentAmount: Number(totalCurrentAmount.toFixed(2)),
    overallProgress: totalTargetAmount ? Number(Math.min(100, (totalCurrentAmount / totalTargetAmount) * 100).toFixed(2)) : 0,
    upcomingGoal: active[0] || null,
    goals: serialized,
  };
};

module.exports = { createGoal, updateGoal, getOwnedGoal, serializeGoal, contribute, getGoalSummary, validateGoalInput };
