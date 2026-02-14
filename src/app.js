const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const tokenRoutes = require('./routes/token.routes');

const app = express();
const authLimiter = require('./middleware/rateLimit.middleware');

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);

app.use('/api/auth', authRoutes);
app.use('/api/auth', tokenRoutes);
app.use('/api/users', userRoutes);

app.get('/health', (req, res) => res.send('OK'));

module.exports = app;
