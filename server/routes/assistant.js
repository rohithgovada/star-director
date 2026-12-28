const express = require('express');
const crypto = require('crypto');
const db = require('../db');
const { optionalAuth } = require('../middleware/auth');
const { generateAssistantReply } = require('../services/aiEngine');

const router = express.Router();

router.post('/chat', optionalAuth, async (req, res) => {
  try {
    const message = String(req.body.message || '').trim().slice(0, 1500);
    if (!message) {
      return res.status(400).json({ error: 'Please type a question for the Star Director Assistant.' });
    }
    const sessionId = String(req.body.session_id || crypto.randomUUID()).trim().slice(0, 100);
    const history = Array.isArray(req.body.history) ? req.body.history : [];

    const { reply, provider } = await generateAssistantReply(message, history);

    try {
      await db.logAssistantMessage({
        user_id: req.user ? req.user.id : null,
        session_id: sessionId,
        sender: 'user',
        message,
        topic: 'career_guidance'
      });
      await db.logAssistantMessage({
        user_id: req.user ? req.user.id : null,
        session_id: sessionId,
        sender: 'assistant',
        message: reply,
        topic: 'career_guidance'
      });
    } catch (logErr) {
      console.warn('[ASSISTANT LOG]', logErr.message);
    }

    return res.json({ session_id: sessionId, reply, provider });
  } catch (err) {
    console.error('[ASSISTANT CHAT]', err);
    return res.status(500).json({ error: 'Assistant is temporarily busy. Please retry.' });
  }
});

module.exports = router;
