// ============================================================================
// STAR DIRECTOR — AI Creative Studio, Flavour Blender, Hollywood Fusion & Anchor AI
// ============================================================================

window.SD = window.SD || {};

SD.studioState = {
  tool: 'story_idea',
  rawOutput: '',
  isEditing: false,
  blendRaw: '',
  hwRaw: '',
  anchorRaw: ''
};

SD.TOOL_LABELS = {
  story_idea: 'Story Idea Generator',
  flavour_blend: 'Cinema Flavour Generator',
  movie_title: 'Movie Title Generator',
  climax: 'Climax Generator',
  dialogue: 'Dialogue Writer',
  screenplay: 'Screenplay Assistant',
  character: 'Character Creator',
  plot_twist: 'Plot Twist Generator',
  scene: 'Scene Generator',
  concept: 'Movie Concept Developer'
};

SD.initStudioControls = () => {
  const c = SD.state.catalog;
  if (!c) return;

  const industryOptions = ['Telugu', 'Tamil', 'Malayalam', 'Kannada', 'Hindi', 'Punjabi', 'Marathi', 'Bengali', 'Hollywood', 'International'];
  const indianOnly = ['Telugu', 'Tamil', 'Malayalam', 'Kannada', 'Hindi', 'Punjabi', 'Marathi', 'Bengali'];

  const fillSelect = (id, items, defaultVal) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = items.map((v) => `<option value="${SD.escapeHtml(v)}">${SD.escapeHtml(v)}</option>`).join('');
    if (defaultVal && items.includes(defaultVal)) el.value = defaultVal;
  };

  fillSelect('studioIndustry', industryOptions, 'Telugu');
  fillSelect('studioSecondary', industryOptions, 'Malayalam');
  fillSelect('studioLanguage', c.LANGUAGES, 'English');
  fillSelect('studioFlavour', c.STORY_FLAVOURS, 'Emotional family drama');
  fillSelect('studioScale', c.STORY_SCALES, 'Medium-budget feature film');

  fillSelect('blendPrimary', indianOnly, 'Telugu');
  fillSelect('blendSecondary', indianOnly, 'Malayalam');
  fillSelect('blendFlavour', c.STORY_FLAVOURS, 'Emotional family drama');
  fillSelect('blendLanguage', c.LANGUAGES, 'English');

  fillSelect('hwIndianBase', indianOnly, 'Telugu');
  fillSelect('hwGlobalGenre', c.HOLLYWOOD_GENRES, 'Science fiction');

  fillSelect('anchorFormatSelect', c.ANCHORING_TRACKS.map((t) => t.title), 'Entertainment Show Host');
  fillSelect('anchorLangSelect', c.LANGUAGES, 'English');

  fillSelect('authIndustry', industryOptions, 'Telugu');
  fillSelect('profIndustry', industryOptions, 'Telugu');
  fillSelect('profLanguage', c.LANGUAGES, 'English');
  fillSelect('projIndustry', industryOptions, 'Telugu');
  fillSelect('projLanguage', c.LANGUAGES, 'English');
  fillSelect('projGenre', c.STORY_FLAVOURS, 'Emotional family drama');
  fillSelect('projScale', c.STORY_SCALES, 'Medium-budget feature film');
  fillSelect('pfProfession', c.PORTFOLIO_TEMPLATES.map((p) => p.profession), 'Actor');

  // Tool tab switching
  const toolTabs = document.getElementById('studioToolTabs');
  toolTabs.querySelectorAll('[data-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toolTabs.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const tool = btn.getAttribute('data-tool');
      SD.studioState.tool = tool;
      document.getElementById('studioCurrentLabel').textContent = SD.TOOL_LABELS[tool] || tool;
      document.getElementById('studioSecondaryWrap').style.display = tool === 'flavour_blend' ? 'block' : 'none';
    });
  });

  // Main Studio generate
  const runStudio = async () => {
    const btn = document.getElementById('studioGenerateBtn');
    const origText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Creating original concept...';
    document.getElementById('studioMetaLabel').textContent = 'Synthesizing...';

    try {
      const payload = {
        tool_type: SD.studioState.tool,
        industry: document.getElementById('studioIndustry').value,
        secondary_industry: SD.studioState.tool === 'flavour_blend' ? document.getElementById('studioSecondary').value : '',
        language: document.getElementById('studioLanguage').value,
        flavour: document.getElementById('studioFlavour').value,
        genre: document.getElementById('studioFlavour').value,
        scale: document.getElementById('studioScale').value,
        movie_type: document.getElementById('studioMovieType').value,
        audience: document.getElementById('studioAudience').value,
        description: document.getElementById('studioDescription').value
      };

      const data = await SD.api('/api/ai/generate', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      SD.studioState.rawOutput = data.output;
      SD.studioState.isEditing = false;
      document.getElementById('studioOutputEdit').style.display = 'none';
      document.getElementById('studioOutputView').style.display = 'block';
      document.getElementById('studioEditToggleBtn').textContent = 'Edit';
      document.getElementById('studioOutputView').innerHTML = SD.renderMarkdown(data.output);
      document.getElementById('studioOutputEdit').value = data.output;
      document.getElementById('studioMetaLabel').textContent = `Engine: ${data.provider === 'builtin' ? 'Original Cinema Engine' : data.provider}`;
      SD.toast('Original creative draft generated!', 'success');
    } catch (err) {
      SD.toast(err.message, 'error');
      document.getElementById('studioMetaLabel').textContent = 'Generation failed';
    } finally {
      btn.disabled = false;
      btn.textContent = origText;
    }
  };

  document.getElementById('studioForm').addEventListener('submit', (e) => {
    e.preventDefault();
    runStudio();
  });

  document.getElementById('studioRegenerateBtn').addEventListener('click', runStudio);

  document.getElementById('studioCopyBtn').addEventListener('click', () => {
    const content = SD.studioState.isEditing
      ? document.getElementById('studioOutputEdit').value
      : SD.studioState.rawOutput;
    if (!content) return SD.toast('Generate content first before copying.', 'info');
    SD.copyText(content);
  });

  document.getElementById('studioEditToggleBtn').addEventListener('click', () => {
    if (!SD.studioState.rawOutput) return SD.toast('Generate content first to edit it.', 'info');
    const view = document.getElementById('studioOutputView');
    const editor = document.getElementById('studioOutputEdit');
    const toggle = document.getElementById('studioEditToggleBtn');
    if (!SD.studioState.isEditing) {
      editor.value = SD.studioState.rawOutput;
      view.style.display = 'none';
      editor.style.display = 'block';
      toggle.textContent = 'Preview';
      SD.studioState.isEditing = true;
    } else {
      SD.studioState.rawOutput = editor.value;
      view.innerHTML = SD.renderMarkdown(SD.studioState.rawOutput);
      editor.style.display = 'none';
      view.style.display = 'block';
      toggle.textContent = 'Edit';
      SD.studioState.isEditing = false;
    }
  });

  document.getElementById('studioSaveBtn').addEventListener('click', () => {
    const content = SD.studioState.isEditing
      ? document.getElementById('studioOutputEdit').value
      : SD.studioState.rawOutput;
    if (!content) return SD.toast('Generate a draft before saving.', 'info');
    SD.promptSaveItem({
      item_type: SD.studioState.tool,
      title: `${SD.TOOL_LABELS[SD.studioState.tool]} — ${document.getElementById('studioIndustry').value}`,
      industry: document.getElementById('studioIndustry').value,
      language: document.getElementById('studioLanguage').value,
      content
    });
  });

  // Cross-Industry Regional Blender
  const runBlend = async () => {
    const out = document.getElementById('blendOutput');
    out.textContent = 'Blending storytelling traditions...';
    try {
      const p1 = document.getElementById('blendPrimary').value;
      const p2 = document.getElementById('blendSecondary').value;
      const lang = document.getElementById('blendLanguage').value;
      const flavour = document.getElementById('blendFlavour').value;
      const brief = document.getElementById('blendBrief').value;
      const data = await SD.api('/api/ai/generate', {
        method: 'POST',
        body: JSON.stringify({
          tool_type: 'flavour_blend',
          industry: p1,
          secondary_industry: p2,
          language: lang,
          flavour,
          scale: 'Medium-budget feature film',
          description: brief || `Combine ${p1} emotional signature with ${p2} narrative approach.`
        })
      });
      SD.studioState.blendRaw = data.output;
      out.innerHTML = SD.renderMarkdown(data.output);
      document.getElementById('blendActions').style.display = 'flex';
    } catch (err) {
      SD.toast(err.message, 'error');
    }
  };
  document.getElementById('runBlendBtn').addEventListener('click', runBlend);
  document.getElementById('presetTeluguMalBtn').addEventListener('click', () => {
    document.getElementById('blendPrimary').value = 'Telugu';
    document.getElementById('blendSecondary').value = 'Malayalam';
    document.getElementById('blendFlavour').value = 'Emotional family drama';
    document.getElementById('blendBrief').value = 'A Telugu family drama with a grounded, Malayalam-style realistic narrative approach.';
    runBlend();
  });
  document.getElementById('presetHindiTamilBtn').addEventListener('click', () => {
    document.getElementById('blendPrimary').value = 'Hindi';
    document.getElementById('blendSecondary').value = 'Tamil';
    document.getElementById('blendFlavour').value = 'Crime investigation';
    document.getElementById('blendBrief').value = 'A Hindi crime thriller with a sharp Tamil-inspired investigative clue structure.';
    runBlend();
  });
  document.getElementById('copyBlendBtn').addEventListener('click', () => SD.copyText(SD.studioState.blendRaw));
  document.getElementById('saveBlendBtn').addEventListener('click', () => {
    SD.promptSaveItem({
      item_type: 'flavour_blend',
      title: `Blend: ${document.getElementById('blendPrimary').value} × ${document.getElementById('blendSecondary').value}`,
      industry: document.getElementById('blendPrimary').value,
      language: document.getElementById('blendLanguage').value,
      content: SD.studioState.blendRaw
    });
  });

  // Hollywood Indo-Global Fusion
  document.getElementById('generateHwFusionBtn').addEventListener('click', async () => {
    const out = document.getElementById('hwFusionOutput');
    out.textContent = 'Building original Indo-Global concept...';
    const base = document.getElementById('hwIndianBase').value;
    const genre = document.getElementById('hwGlobalGenre').value;
    const brief = document.getElementById('hwIdeaPrompt').value;
    try {
      const data = await SD.api('/api/ai/generate', {
        method: 'POST',
        body: JSON.stringify({
          tool_type: 'flavour_blend',
          industry: base,
          secondary_industry: 'Hollywood',
          language: 'English',
          flavour: genre,
          scale: 'Big-budget commercial film',
          description: brief || `An original Indian ${genre.toLowerCase()} film with deep family emotions and Hollywood-inspired world-building.`
        })
      });
      SD.studioState.hwRaw = data.output;
      out.innerHTML = SD.renderMarkdown(data.output);
      document.getElementById('hwFusionActions').style.display = 'flex';
    } catch (err) {
      SD.toast(err.message, 'error');
    }
  });
  document.getElementById('copyHwBtn').addEventListener('click', () => SD.copyText(SD.studioState.hwRaw));
  document.getElementById('saveHwBtn').addEventListener('click', () => {
    SD.promptSaveItem({
      item_type: 'flavour_blend',
      title: `Indo-Global Fusion: ${document.getElementById('hwIndianBase').value} × Hollywood`,
      industry: document.getElementById('hwIndianBase').value,
      language: 'English',
      content: SD.studioState.hwRaw
    });
  });

  // Anchoring Script AI Toolkit
  document.getElementById('generateAnchorBtn').addEventListener('click', async () => {
    const out = document.getElementById('anchorOutput');
    out.textContent = 'Crafting your anchoring pack...';
    const format = document.getElementById('anchorFormatSelect').value;
    const lang = document.getElementById('anchorLangSelect').value;
    const topic = document.getElementById('anchorTopicInput').value;
    try {
      const data = await SD.api('/api/ai/generate', {
        method: 'POST',
        body: JSON.stringify({
          tool_type: 'anchor_script',
          industry: lang === 'English' ? 'Hollywood' : lang,
          language: lang,
          anchor_format: format,
          description: topic
        })
      });
      SD.studioState.anchorRaw = data.output;
      out.innerHTML = SD.renderMarkdown(data.output);
      document.getElementById('anchorActions').style.display = 'flex';
    } catch (err) {
      SD.toast(err.message, 'error');
    }
  });
  document.getElementById('copyAnchorBtn').addEventListener('click', () => SD.copyText(SD.studioState.anchorRaw));
  document.getElementById('saveAnchorBtn').addEventListener('click', () => {
    SD.promptSaveItem({
      item_type: 'anchor_script',
      title: `Anchor Script — ${document.getElementById('anchorFormatSelect').value}`,
      industry: document.getElementById('anchorLangSelect').value,
      language: document.getElementById('anchorLangSelect').value,
      content: SD.studioState.anchorRaw
    });
  });
};
