const express = require('express');
const jwt = require('jsonwebtoken');
const redis = require('../config/redis');
const { generateAccessToken, generateRefreshToken } = require('../utils/jwt');

const router = express.Router();

/* ================= REFRESH ================= */

router.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken)
    return res.status(401).json({ message: 'Missing refresh token' });

  try {
    const payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    const storedToken = await redis.get(`refresh:${payload.id}`);
    if (storedToken !== refreshToken)
      return res.status(403).json({ message: 'Invalid refresh token' });

    const newAccess = generateAccessToken(payload);
    const newRefresh = generateRefreshToken(payload);

    await redis.set(`refresh:${payload.id}`, newRefresh, 'EX', 7 * 24 * 60 * 60);

    res.json({ accessToken: newAccess, refreshToken: newRefresh });

  } catch {
    res.status(403).json({ message: 'Token expired' });
  }
});

/* ================= LOGOUT ================= */

router.post('/logout', async (req, res) => {
  const { userId } = req.body;
  await redis.del(`refresh:${userId}`);
  res.json({ message: 'Logged out' });
});

module.exports = router;
