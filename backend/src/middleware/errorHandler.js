const logger = require('../utils/logger');

function errorHandler(err, req, res, next) {
  logger.error(err);
  const message = err.isOperational ? err.message : 'Something went wrong. Please try again.';
  res.status(err.statusCode || 500).json({ message });
}

module.exports = errorHandler;
