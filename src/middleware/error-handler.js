const logger = require('../utils/logger');

// eslint-disable-next-line no-unused-vars
function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500;

  logger.error({
    message: err.message || 'Erro interno no servidor',
    statusCode,
    stack: err.stack,
    details: err.details
  });

  const responseBody = {
    message: err.message || 'Internal server error'
  };

  if (err.details) {
    responseBody.details = err.details;
  }

  res.status(statusCode).json(responseBody);
}

module.exports = errorHandler;

