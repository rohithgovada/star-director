const express = require('express');
const db = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth);

router.get('/', async (req, res) => {
  try {
    const portfolios = await db.listPortfolios(req.user.id);
    return res.json({ portfolios });
  } catch (err) {
    console.error('[PORTFOLIO LIST]', err);
    return res.status(500).json({ error: 'Unable to load portfolios.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const display_name = String(req.body.display_name || '').trim().slice(0, 140);
    const profession = String(req.body.profession || '').trim().slice(0, 100);
    if (!display_name || !profession) {
      return res.status(400).json({ error: 'Display name and profession are required.' });
    }
    const sanitizeUrl = (u) => {
      const s = String(u || '').trim().slice(0, 500);
      if (!s) return '';
      if (/^https?:\/\//i.test(s)) return s;
      return '';
    };
    const sampleLinks = Array.isArray(req.body.sample_links)
      ? req.body.sample_links
          .slice(0, 10)
          .map((l) => ({
            label: String(l.label || 'Work Sample').trim().slice(0, 100),
            url: sanitizeUrl(l.url)
          }))
          .filter((l) => l.url)
      : [];

    const saved = await db.savePortfolio(req.user.id, {
      id: req.body.id ? Number(req.body.id) : null,
      display_name,
      profession,
      city: String(req.body.city || '').trim().slice(0, 100),
      languages: String(req.body.languages || '').trim().slice(0, 200),
      industries: String(req.body.industries || '').trim().slice(0, 255),
      self_intro: String(req.body.self_intro || '').trim().slice(0, 3000),
      skills: String(req.body.skills || '').trim().slice(0, 1000),
      experience_summary: String(req.body.experience_summary || '').trim().slice(0, 3000),
      showreel_url: sanitizeUrl(req.body.showreel_url),
      headshot_url: sanitizeUrl(req.body.headshot_url),
      sample_links: sampleLinks,
      checklist: req.body.checklist && typeof req.body.checklist === 'object' ? req.body.checklist : {}
    });

    if (!saved) return res.status(404).json({ error: 'Portfolio not found.' });
    return res.status(req.body.id ? 200 : 201).json({ portfolio: saved });
  } catch (err) {
    console.error('[PORTFOLIO SAVE]', err);
    return res.status(500).json({ error: 'Unable to save portfolio.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid portfolio id.' });
    const deleted = await db.deletePortfolio(req.user.id, id);
    if (!deleted) return res.status(404).json({ error: 'Portfolio not found.' });
    return res.json({ deleted: true });
  } catch (err) {
    console.error('[PORTFOLIO DELETE]', err);
    return res.status(500).json({ error: 'Unable to delete portfolio.' });
  }
});

module.exports = router;
