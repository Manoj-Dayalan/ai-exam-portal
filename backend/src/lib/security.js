const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

function securityMiddleware(app) {
  app.use(helmet());
  app.use(rateLimit({ windowMs: 60 * 1000, max: 100 }));
}

module.exports = { securityMiddleware };
