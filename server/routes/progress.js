const express = require('express');
const db = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth);

const ALLOWED_CATEGORIES = ['lesson', 'roadmap', 'department', 'anchoring', 'reality_show', 'portfolio'];

router.get('/', async (req, res) => {
  try {
    const progress = await db.listProgress(req.user.id);
    return res.json({ progress });
  } catch (err) {
    console.error('[PROGRESS LIST]', err);
    return res.status(500).json({ error: 'Unable to load learning progress.' });
  }
});

router.post('/toggle', async (req, res) => {
  try {
    const item_key = String(req.body.item_key || '').trim().slice(0, 120);
    if (!item_key) {
      return res.status(400).json({ error: 'item_key is required.' });
    }
    const category = ALLOWED_CATEGORIES.includes(req.body.category) ? req.body.category : 'lesson';
    const completed = Boolean(req.body.completed);
    const notes = String(req.body.notes || '').trim().slice(0, 1000);
    const record = await db.toggleProgress(req.user.id, { item_key, category, completed, notes });
    return res.json({ record });
  } catch (err) {
    console.error('[PROGRESS TOGGLE]', err);
    return res.status(500).json({ error: 'Unable to update learning progress.' });
  }
});

module.exports = router;
