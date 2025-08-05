


const rateLimit = require('express-rate-limit');

// Create a rate limiter: 10 requests per 20 seconds
const limiter = rateLimit({
  windowMs: 20 * 1000, // 20 seconds
  max: 10,             // Limit each IP to 10 requests
  message: 'Too many requests. Please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = limiter;
