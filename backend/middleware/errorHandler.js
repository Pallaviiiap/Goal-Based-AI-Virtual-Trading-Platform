const errorHandler = (error, req, res, next) => {
  console.error(error);

  if (error.code === 11000) {
    return res.status(409).json({ message: "A record with those details already exists" });
  }

  if (error.name === "ValidationError") {
    return res.status(422).json({ message: "The submitted data is invalid" });
  }

  if (error.name === "MongoServerSelectionError" || error.name === "MongoNetworkError") {
    return res.status(503).json({ message: "Database is unavailable" });
  }

  return res.status(error.statusCode || 500).json({
    message: error.statusCode ? error.message : "An unexpected server error occurred",
  });
};

module.exports = { errorHandler };
