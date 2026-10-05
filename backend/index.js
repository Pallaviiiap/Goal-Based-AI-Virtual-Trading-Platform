require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { connectDatabase } = require("./config/database");
const authRoutes = require("./routes/authRoutes");
const tradingRoutes = require("./routes/tradingRoutes");
const goalRoutes = require("./routes/goalRoutes");
const assistantRoutes = require("./routes/assistantRoutes");
const { errorHandler } = require("./middleware/errorHandler");

const PORT = Number(process.env.PORT) || 3002;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    database: "connected",
  });
});

app.use("/auth", authRoutes);
app.use("/goals", goalRoutes);
app.use("/assistant", assistantRoutes);
app.use("/", tradingRoutes);
app.use(errorHandler);

const startServer = async () => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is required before starting the API");
    }
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`Virtual trading API listening on port ${PORT}`);
    });
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exitCode = 1;
  }
};

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
