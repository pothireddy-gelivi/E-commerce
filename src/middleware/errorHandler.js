const errorHandler = (error, req, res, next) => {
  error.statusCode = error.statusCode || 500;
  error.message = error.message || "Internal Server Error";

  // Mongoose duplicate key error
  if (error.code === 11000) {
    const field = Object.keys(error.keyValue)[0];
    error.message = `${field} already exists`;
    error.statusCode = 400;
  }

  // JWT errors
  if (error.name === "JsonWebTokenError") {
    error.message = "JWT is invalid";
    error.statusCode = 401;
  }

  if (error.name === "TokenExpiredError") {
    error.message = "JWT has expired";
    error.statusCode = 401;
  }

  // Validation errors
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors)
      .map((err) => err.message)
      .join(", ");
    error.message = messages;
    error.statusCode = 400;
  }

  res.status(error.statusCode).json({
    success: false,
    message: error.message,
    ...(process.env.NODE_ENV === "development" && { error: error }),
  });
};

module.exports = errorHandler;
