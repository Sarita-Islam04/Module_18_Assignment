const logger = require("../utils/logger");

// Request Logger Middleware
// Logs the HTTP method, URL, IP address and timestamp for every incoming request
const requestLogger = (req, res, next) => {
  const start = Date.now();

  logger.info(
    `Incoming --> Method: [${req.method}] | URL: [${req.originalUrl}] | IP: [${req.ip}]`
  );

  res.on("finish", () => {
    const duration = Date.now() - start;
    logger.info(
      `Result   --> Method: [${req.method}] | URL: [${req.originalUrl}] | Status: [${res.statusCode}] | Duration: ${duration}ms`
    );
  });

  next();
};

module.exports = requestLogger;
