const { log } = require('../utils/logger');

/**
 * Express middleware to log incoming requests.
 */
const loggingMiddleware = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    const message = `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`;
    
    let level = 'info';
    if (res.statusCode >= 500) {
      level = 'error';
    } else if (res.statusCode >= 400) {
      level = 'warn';
    }

    log('backend', level, 'middleware', message);
  });

  next();
};

module.exports = loggingMiddleware;
