const express = require('express');
const db = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth);

const ALLOWED_STATUSES = ['Concept', 'Scripting', 'Pre-Production', 'Production', 'Post-Production', 'Completed'];
const ALLOWED_ITEM_TYPES = [
  'story_idea', 'movie_title', 'climax', 'dialogue', 'screenplay',
  'character', 'plot_twist', 'scene', 'concept', 'flavour_blend',
  'anchor_script', 'note'
];

// List all projects + saved items for current user
router.get('/', async (req, res) => {
  try {
    const projects = await db.listProjects(req.user.id);
    const items = await db.listProjectItems(req.user.id);
    return res.json({ projects, items });
  } catch (err) {
    console.error('[PROJECTS LIST]', err);
    return res.status(500).json({ error: 'Unable to load workspace projects.' });
  }
});

// Create a movie project
router.post('/', async (req, res) => {
  try {
    const title = String(req.body.title || '').trim().slice(0, 180);
    if (!title) {
      return res.status(400).json({ error: 'Project title is required.' });
    }
    const status = ALLOWED_STATUSES.includes(req.body.status) ? req.body.status : 'Concept';
    const project = await db.createProject(req.user.id, {
      title,
      industry: String(req.body.industry || 'Telugu').trim().slice(0, 80),
      language: String(req.body.language || 'English').trim().slice(0, 50),
      genre: String(req.body.genre || 'Emotional family drama').trim().slice(0, 80),
      scale: String(req.body.scale || 'Medium-budget feature film').trim().slice(0, 80),
      status,
      logline: String(req.body.logline || '').trim().slice(0, 1500),
      synopsis: String(req.body.synopsis || '').trim().slice(0, 5000),
      notes: String(req.body.notes || '').trim().slice(0, 5000),
      blend_industries: String(req.body.blend_industries || '').trim().slice(0, 255)
    });
    return res.status(201).json({ project });
  } catch (err) {
    console.error('[PROJECT CREATE]', err);
    return res.status(500).json({ error: 'Unable to create project.' });
  }
});

// Update a movie project
router.put('/:id', async (req, res) => {
  try {
    const projectId = Number(req.params.id);
    if (!projectId) return res.status(400).json({ error: 'Invalid project id.' });
    const data = {};
    if (req.body.title !== undefined) {
      const t = String(req.body.title).trim().slice(0, 180);
      if (!t) return res.status(400).json({ error: 'Project title cannot be empty.' });
      data.title = t;
    }
    if (req.body.industry !== undefined) data.industry = String(req.body.industry).trim().slice(0, 80);
    if (req.body.language !== undefined) data.language = String(req.body.language).trim().slice(0, 50);
    if (req.body.genre !== undefined) data.genre = String(req.body.genre).trim().slice(0, 80);
    if (req.body.scale !== undefined) data.scale = String(req.body.scale).trim().slice(0, 80);
    if (req.body.status !== undefined && ALLOWED_STATUSES.includes(req.body.status)) data.status = req.body.status;
    if (req.body.logline !== undefined) data.logline = String(req.body.logline).trim().slice(0, 1500);
    if (req.body.synopsis !== undefined) data.synopsis = String(req.body.synopsis).trim().slice(0, 5000);
    if (req.body.notes !== undefined) data.notes = String(req.body.notes).trim().slice(0, 5000);
    if (req.body.blend_industries !== undefined) data.blend_industries = String(req.body.blend_industries).trim().slice(0, 255);

    const project = await db.updateProject(req.user.id, projectId, data);
    if (!project) return res.status(404).json({ error: 'Project not found.' });
    return res.json({ project });
  } catch (err) {
    console.error('[PROJECT UPDATE]', err);
    return res.status(500).json({ error: 'Unable to update project.' });
  }
});

// Delete a movie project
router.delete('/:id', async (req, res) => {
  try {
    const projectId = Number(req.params.id);
    if (!projectId) return res.status(400).json({ error: 'Invalid project id.' });
    const deleted = await db.deleteProject(req.user.id, projectId);
    if (!deleted) return res.status(404).json({ error: 'Project not found.' });
    return res.json({ deleted: true });
  } catch (err) {
    console.error('[PROJECT DELETE]', err);
    return res.status(500).json({ error: 'Unable to delete project.' });
  }
});

// Save a creative item
router.post('/items', async (req, res) => {
  try {
    const title = String(req.body.title || '').trim().slice(0, 200);
    const content = String(req.body.content || '').trim().slice(0, 30000);
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required to save an item.' });
    }
    const item_type = ALLOWED_ITEM_TYPES.includes(req.body.item_type) ? req.body.item_type : 'note';
    const item = await db.createProjectItem(req.user.id, {
      project_id: req.body.project_id ? Number(req.body.project_id) : null,
      item_type,
      title,
      industry: req.body.industry ? String(req.body.industry).trim().slice(0, 80) : null,
      language: req.body.language ? String(req.body.language).trim().slice(0, 50) : null,
      content,
      metadata: req.body.metadata && typeof req.body.metadata === 'object' ? req.body.metadata : null
    });
    return res.status(201).json({ item });
  } catch (err) {
    console.error('[ITEM CREATE]', err);
    return res.status(500).json({ error: 'Unable to save creative item.' });
  }
});

// Update a creative item
router.put('/items/:itemId', async (req, res) => {
  try {
    const itemId = Number(req.params.itemId);
    if (!itemId) return res.status(400).json({ error: 'Invalid item id.' });
    const updated = await db.updateProjectItem(req.user.id, itemId, {
      title: req.body.title !== undefined ? String(req.body.title).trim().slice(0, 200) : undefined,
      content: req.body.content !== undefined ? String(req.body.content).trim().slice(0, 30000) : undefined,
      project_id: req.body.project_id
    });
    if (!updated) return res.status(404).json({ error: 'Creative item not found.' });
    return res.json({ item: updated });
  } catch (err) {
    console.error('[ITEM UPDATE]', err);
    return res.status(500).json({ error: 'Unable to update item.' });
  }
});

// Delete a creative item
router.delete('/items/:itemId', async (req, res) => {
  try {
    const itemId = Number(req.params.itemId);
    if (!itemId) return res.status(400).json({ error: 'Invalid item id.' });
    const deleted = await db.deleteProjectItem(req.user.id, itemId);
    if (!deleted) return res.status(404).json({ error: 'Creative item not found.' });
    return res.json({ deleted: true });
  } catch (err) {
    console.error('[ITEM DELETE]', err);
    return res.status(500).json({ error: 'Unable to delete item.' });
  }
});

// Export a project (Markdown or JSON)
router.get('/:id/export', async (req, res) => {
  try {
    const projectId = Number(req.params.id);
    const format = String(req.query.format || 'md').toLowerCase();
    const project = await db.getProjectById(req.user.id, projectId);
    if (!project) return res.status(404).json({ error: 'Project not found.' });
    const items = await db.listProjectItems(req.user.id, projectId);

    const safeName = project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'star-director-project';

    if (format === 'json') {
      res.setHeader('Content-Disposition', `attachment; filename="${safeName}.json"`);
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      return res.send(JSON.stringify({ platform: 'STAR DIRECTOR', exported_at: new Date().toISOString(), project, items }, null, 2));
    }

    const lines = [
      `# ${project.title}`,
      '',
      `> Exported from **STAR DIRECTOR** — *Your Vision. Your Story. Your Cinema.*`,
      '',
      `- **Cinema Industry:** ${project.industry}`,
      `- **Language:** ${project.language}`,
      `- **Genre / Flavour:** ${project.genre}`,
      `- **Scale:** ${project.scale}`,
      `- **Stage:** ${project.status}`,
      project.blend_industries ? `- **Cross-Industry Blend:** ${project.blend_industries}` : null,
      '',
      '## Logline',
      project.logline || '_Not added yet._',
      '',
      '## Synopsis',
      project.synopsis || '_Not added yet._',
      '',
      '## Director Notes',
      project.notes || '_Not added yet._',
      '',
      `## Saved Creative Assets (${items.length})`,
      ''
    ].filter((l) => l !== null);

    items.forEach((item, idx) => {
      lines.push(`### ${idx + 1}. ${item.title} (${item.item_type})`);
      lines.push(item.content);
      lines.push('');
    });

    res.setHeader('Content-Disposition', `attachment; filename="${safeName}.md"`);
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    return res.send(lines.join('\n'));
  } catch (err) {
    console.error('[PROJECT EXPORT]', err);
    return res.status(500).json({ error: 'Unable to export project.' });
  }
});

module.exports = router;
