const toPaise = (rupees) => {
  const value = Number(rupees);
  if (!Number.isFinite(value) || value <= 0) {
    const error = new Error("Price must be greater than zero");
    error.statusCode = 422;
    throw error;
  }
  return Math.round(value * 100);
};

const fromPaise = (paise) => Number((Number(paise || 0) / 100).toFixed(2));

module.exports = { toPaise, fromPaise };
