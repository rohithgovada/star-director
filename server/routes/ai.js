const express = require('express');
const db = require('../db');
const { optionalAuth } = require('../middleware/auth');
const { generateCreative } = require('../services/aiEngine');

const router = express.Router();

const ALLOWED_TOOLS = [
  'story_idea',
  'movie_title',
  'climax',
  'dialogue',
  'screenplay',
  'character',
  'plot_twist',
  'scene',
  'concept',
  'flavour_blend',
  'anchor_script'
];

router.post('/generate', optionalAuth, async (req, res) => {
  try {
    const toolType = ALLOWED_TOOLS.includes(req.body.tool_type) ? req.body.tool_type : 'story_idea';
    const params = {
      industry: String(req.body.industry || 'Telugu').trim().slice(0, 80),
      secondaryIndustry: String(req.body.secondary_industry || '').trim().slice(0, 80),
      language: String(req.body.language || 'English').trim().slice(0, 50),
      genre: String(req.body.genre || req.body.flavour || 'Emotional family drama').trim().slice(0, 100),
      flavour: String(req.body.flavour || req.body.genre || 'Emotional family drama').trim().slice(0, 100),
      scale: String(req.body.scale || 'Medium-budget feature film').trim().slice(0, 80),
      movieType: String(req.body.movie_type || 'Feature Film').trim().slice(0, 80),
      audience: String(req.body.audience || 'Universal theatrical & OTT audience').trim().slice(0, 120),
      anchorFormat: String(req.body.anchor_format || '').trim().slice(0, 100),
      description: String(req.body.description || '').trim().slice(0, 2000)
    };

    const result = await generateCreative(toolType, params);

    try {
      await db.logAiHistory({
        user_id: req.user ? req.user.id : null,
        tool_type: toolType,
        industry: params.industry,
        language: params.language,
        prompt_summary: `${params.industry} | ${params.genre} | ${params.description.slice(0, 150)}`,
        request_json: params,
        output_text: result.output,
        provider: result.provider
      });
    } catch (logErr) {
      console.warn('[AI LOG]', logErr.message);
    }

    return res.json({
      tool_type: toolType,
      output: result.output,
      provider: result.provider,
      generated_at: new Date().toISOString()
    });
  } catch (err) {
    console.error('[AI GENERATE]', err);
    return res.status(500).json({ error: 'Unable to generate creative content right now. Please try again.' });
  }
});

module.exports = router;
