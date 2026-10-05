const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { processAssistantMessage } = require("../services/assistantService");

const router = express.Router();

router.use(requireAuth);

router.post("/chat", async (req, res, next) => {
  try {
    const message = req.body?.message;
    const response = await processAssistantMessage({
      userId: req.user.id,
      message,
    });
    return res.json(response);
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
