const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');
const { signToken, requireAuth } = require('../middleware/auth');

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/register', async (req, res) => {
  try {
    const full_name = String(req.body.full_name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    const preferred_industry = String(req.body.preferred_industry || 'Telugu').trim();
    const preferred_language = String(req.body.preferred_language || 'English').trim();
    const primary_role = String(req.body.primary_role || 'Film Director').trim();

    if (full_name.length < 2) {
      return res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    const existing = await db.findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists. Please sign in.' });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const user = await db.createUser({
      full_name,
      email,
      password_hash,
      preferred_industry,
      preferred_language,
      primary_role
    });
    const token = signToken(user);
    return res.status(201).json({ user, token });
  } catch (err) {
    console.error('[AUTH REGISTER]', err);
    return res.status(500).json({ error: 'Unable to create account right now. Please try again.' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!EMAIL_RE.test(email) || !password) {
      return res.status(400).json({ error: 'Please enter both email and password.' });
    }

    const userRow = await db.findUserByEmail(email);
    if (!userRow) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const match = await bcrypt.compare(password, userRow.password_hash);
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const { password_hash, ...user } = userRow;
    const token = signToken(user);
    return res.json({ user, token });
  } catch (err) {
    console.error('[AUTH LOGIN]', err);
    return res.status(500).json({ error: 'Unable to sign in right now. Please try again.' });
  }
});

router.get('/me', requireAuth, async (req, res) => {
  return res.json({ user: req.user });
});

router.put('/profile', requireAuth, async (req, res) => {
  try {
    const full_name = String(req.body.full_name || req.user.full_name).trim();
    const preferred_industry = String(req.body.preferred_industry || req.user.preferred_industry || 'Telugu').trim();
    const preferred_language = String(req.body.preferred_language || req.user.preferred_language || 'English').trim();
    const primary_role = String(req.body.primary_role || req.user.primary_role || 'Film Director').trim();
    const bio = String(req.body.bio || '').trim().slice(0, 1000);

    if (full_name.length < 2) {
      return res.status(400).json({ error: 'Full name must be at least 2 characters.' });
    }

    const updated = await db.updateUserProfile(req.user.id, {
      full_name,
      preferred_industry,
      preferred_language,
      primary_role,
      bio
    });
    return res.json({ user: updated });
  } catch (err) {
    console.error('[AUTH PROFILE]', err);
    return res.status(500).json({ error: 'Unable to update profile.' });
  }
});

module.exports = router;
