const logger = require("../utils/logger");

// 404 Not Found Middleware
// This catches all requests that did not match any defined route
const notFound = (req, res, next) => {
  logger.warn(`Route not found: [${req.method}] ${req.originalUrl}`);

  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
};

module.exports = notFound;
