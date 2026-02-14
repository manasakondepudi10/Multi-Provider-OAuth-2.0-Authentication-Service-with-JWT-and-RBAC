const Redis = require('ioredis');

const redis = new Redis({
  host: process.env.REDIS_HOST || 'cache',   // docker service name
  port: 6379
});

module.exports = redis;
