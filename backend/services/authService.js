const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/UserModel");
const { WalletModel } = require("../model/WalletModel");

const INITIAL_BALANCE_PAISE = 100000000;

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});

const createToken = (user) => jwt.sign(
  { sub: user._id.toString(), name: user.name, email: user.email },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
);

const signup = async ({ name, email, password }) => {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!name || !normalizedEmail || !password) {
    const error = new Error("Name, email, and password are required");
    error.statusCode = 400;
    throw error;
  }
  if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
    const error = new Error("Enter a valid email address");
    error.statusCode = 422;
    throw error;
  }
  if (String(password).length < 8) {
    const error = new Error("Password must be at least 8 characters");
    error.statusCode = 422;
    throw error;
  }
  if (!process.env.JWT_SECRET) {
    const error = new Error("JWT_SECRET is not configured");
    error.statusCode = 500;
    throw error;
  }

  const existingUser = await UserModel.findOne({ email: normalizedEmail });
  if (existingUser) {
    const error = new Error("An account with that email already exists");
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await UserModel.create({ name: String(name).trim(), email: normalizedEmail, passwordHash });
  await WalletModel.create({
    userId: user._id,
    balancePaise: INITIAL_BALANCE_PAISE,
    availableBalancePaise: INITIAL_BALANCE_PAISE,
    investedAmountPaise: 0,
  });

  return { user: publicUser(user), token: createToken(user) };
};

const login = async ({ email, password }) => {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const user = await UserModel.findOne({ email: normalizedEmail }).select("+passwordHash");
  const validPassword = user && await bcrypt.compare(String(password || ""), user.passwordHash);

  if (!validPassword) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  return { user: publicUser(user), token: createToken(user) };
};

module.exports = { INITIAL_BALANCE_PAISE, signup, login, publicUser };
