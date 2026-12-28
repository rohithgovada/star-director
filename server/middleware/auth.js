const jwt = require('jsonwebtoken');
const config = require('../config');
const db = require('../db');

function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email },
    config.jwtSecret,
    { expiresIn: '7d' }
  );
}

async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : null;
    if (!token) {
      return res.status(401).json({ error: 'Authentication required. Please sign in to continue.' });
    }
    const payload = jwt.verify(token, config.jwtSecret);
    const user = await db.findUserById(payload.sub);
    if (!user) {
      return res.status(401).json({ error: 'Session expired or user no longer exists.' });
    }
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
}

async function optionalAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : null;
    if (token) {
      const payload = jwt.verify(token, config.jwtSecret);
      const user = await db.findUserById(payload.sub);
      if (user) req.user = user;
    }
  } catch {
    // ignore invalid optional token
  }
  next();
}

module.exports = { signToken, requireAuth, optionalAuth };
