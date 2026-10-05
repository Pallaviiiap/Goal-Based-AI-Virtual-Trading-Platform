const MOCK_ASSISTANT_REPLY =
  "TradeFlow Assistant (Mock Mode): Your virtual portfolio assistant is connected. Portfolio-aware responses will be enabled in the next phase.";

const processAssistantMessage = async ({ userId, message }) => {
  if (typeof message !== "string" || !message.trim()) {
    const error = new Error("A non-empty text message is required");
    error.statusCode = 400;
    throw error;
  }

  return {
    success: true,
    message: MOCK_ASSISTANT_REPLY,
    mode: "mock",
    data: {
      message: MOCK_ASSISTANT_REPLY,
      mode: "mock",
    },
  };
};

module.exports = {
  MOCK_ASSISTANT_REPLY,
  processAssistantMessage,
};
