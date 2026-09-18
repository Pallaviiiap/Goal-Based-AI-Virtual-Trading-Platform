const express = require("express");
const { requireAuth } = require("../middleware/auth");
const {
  contribute,
  createGoal,
  getGoalSummary,
  getOwnedGoal,
  serializeGoal,
  updateGoal,
} = require("../services/goalService");

const router = express.Router();
router.use(requireAuth);

router.get("/summary", async (req, res, next) => {
  try {
    return res.json(await getGoalSummary(req.user.id));
  } catch (error) {
    return next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    return res.status(201).json(await createGoal(req.user.id, req.body));
  } catch (error) {
    return next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const summary = await getGoalSummary(req.user.id);
    return res.json(summary.goals);
  } catch (error) {
    return next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const goal = await getOwnedGoal(req.user.id, req.params.id);
    if (!goal) return res.status(404).json({ message: "Goal not found" });
    return res.json(serializeGoal(goal));
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const goal = await updateGoal(req.user.id, req.params.id, req.body);
    if (!goal) return res.status(404).json({ message: "Goal not found" });
    return res.json(goal);
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const goal = await getOwnedGoal(req.user.id, req.params.id);
    if (!goal) return res.status(404).json({ message: "Goal not found" });
    await goal.deleteOne();
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
});

router.post("/:id/contribute", async (req, res, next) => {
  try {
    return res.json(await contribute(req.user.id, req.params.id, req.body.amount, "CONTRIBUTION"));
  } catch (error) {
    return next(error);
  }
});

router.post("/:id/withdraw", async (req, res, next) => {
  try {
    return res.json(await contribute(req.user.id, req.params.id, req.body.amount, "WITHDRAWAL"));
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
