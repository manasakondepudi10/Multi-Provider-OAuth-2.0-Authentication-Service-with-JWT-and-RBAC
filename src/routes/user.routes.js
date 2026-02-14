const express = require('express');
const { PrismaClient } = require('@prisma/client');
const auth = require('../middleware/auth.middleware');
const requireRole = require('../middleware/rbac.middleware');

const prisma = new PrismaClient();
const router = express.Router();

/* ================= GET CURRENT USER ================= */

router.get('/me', auth, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      }
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch profile' });
  }
});

/* ================= UPDATE PROFILE ================= */

router.patch('/me', auth, async (req, res) => {
  try {
    const { name } = req.body;

    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: { name },
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      }
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Profile update failed' });
  }
});

/* ================= ADMIN: LIST USERS ================= */

router.get('/', auth, requireRole('admin'), async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      }
    });

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

module.exports = router;
