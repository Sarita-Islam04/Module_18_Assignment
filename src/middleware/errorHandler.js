const logger = require("../utils/logger");

// Global Error Handling Middleware
// Must have 4 parameters (err, req, res, next) for Express to treat it as error middleware
const errorHandler = (err, req, res, next) => {
  logger.error(`Error: ${err.message}`);
  logger.error(err.stack);

  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};

module.exports = errorHandler;
