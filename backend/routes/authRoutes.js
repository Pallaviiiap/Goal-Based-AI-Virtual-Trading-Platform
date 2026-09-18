const express = require("express");
const { signup, login, publicUser } = require("../services/authService");
const { requireAuth } = require("../middleware/auth");
const { UserModel } = require("../model/UserModel");

const router = express.Router();

router.post("/signup", async (req, res, next) => {
  try {
    res.status(201).json(await signup(req.body));
  } catch (error) {
    next(error);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    res.json(await login(req.body));
  } catch (error) {
    next(error);
  }
});

router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const user = await UserModel.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json({ user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
