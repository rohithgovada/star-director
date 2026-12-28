const express = require('express');
const catalog = require('../data/catalogData');

const router = express.Router();

// Return full catalog metadata for SPA hydration
router.get('/', (req, res) => {
  res.json(catalog);
});

// Unified search & filter endpoint
router.get('/search', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  if (!q) {
    return res.json({ results: [] });
  }

  const results = [];

  catalog.INDUSTRIES.forEach((item) => {
    const hay = `${item.name} ${item.alias} ${item.groupLabel} ${item.tagline} ${item.genres.join(' ')} ${item.hub}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({ type: 'Industry', id: item.id, title: `${item.name} (${item.alias})`, subtitle: item.tagline, section: 'industries' });
    }
  });

  catalog.DEPARTMENTS.forEach((item) => {
    const hay = `${item.name} ${item.cluster} ${item.summary} ${item.skills.join(' ')}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({ type: 'Department', id: item.id, title: item.name, subtitle: item.summary, section: 'departments' });
    }
  });

  catalog.LESSONS.forEach((item) => {
    const hay = `${item.title} ${item.module} ${item.summary} ${item.terms.join(' ')}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({ type: 'Lesson', id: item.id, title: item.title, subtitle: item.summary, section: 'education' });
    }
  });

  catalog.REALITY_SHOWS.forEach((item) => {
    const hay = `${item.name} ${item.languages} ${item.format}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({ type: 'Reality Show', id: item.id, title: item.name, subtitle: item.format, section: 'reality' });
    }
  });

  catalog.ANCHORING_TRACKS.forEach((item) => {
    const hay = `${item.title} ${item.focus}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({ type: 'Anchoring', id: item.id, title: item.title, subtitle: item.focus, section: 'anchoring' });
    }
  });

  res.json({ results: results.slice(0, 24) });
});

module.exports = router;
