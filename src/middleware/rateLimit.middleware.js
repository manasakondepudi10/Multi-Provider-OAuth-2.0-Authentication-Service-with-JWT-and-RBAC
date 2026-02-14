const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // 10 requests allowed
  standardHeaders: true, // sends RateLimit headers
  legacyHeaders: false, // disables old headers
  message: {
    message: 'Too many requests, please try again later'
  }
});

module.exports = authLimiter;
