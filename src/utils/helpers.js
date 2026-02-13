// Generate a random order tracking number
const generateTrackingNumber = () => {
  return "TRK-" + Math.random().toString(36).substr(2, 9).toUpperCase();
};

// Format price to 2 decimal places
const formatPrice = (price) => {
  return parseFloat(price).toFixed(2);
};

// Send success response
const sendSuccess = (res, data, message = "Success", statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

// Send error response
const sendError = (res, message = "Error", statusCode = 400, error = null) => {
  res.status(statusCode).json({
    success: false,
    message,
    ...(error && process.env.NODE_ENV === "development" && { error }),
  });
};

// Calculate pagination
const getPagination = (page = 1, limit = 10) => {
  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
  const skip = (pageNum - 1) * limitNum;

  return { page: pageNum, limit: limitNum, skip };
};

module.exports = {
  generateTrackingNumber,
  formatPrice,
  sendSuccess,
  sendError,
  getPagination,
};
