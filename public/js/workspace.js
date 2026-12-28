// ============================================================================
// STAR DIRECTOR — Auth, My Movie Workspace & Audition Portfolio Builder
// ============================================================================

window.SD = window.SD || {};

SD.authMode = 'login';
SD.pendingSaveItem = null;
SD.activeItemFilter = 'all';

SD.updateAuthUI = () => {
  const btn = document.getElementById('authActionBtn');
  const guest = document.getElementById('workspaceGuestNotice');
  const dash = document.getElementById('workspaceDashboard');

  if (SD.state.user) {
    const first = (SD.state.user.full_name || 'Creator').split(' ')[0];
    btn.textContent = `★ ${first}`;
    guest.style.display = 'none';
    dash.style.display = 'block';
    document.getElementById('wsWelcomeName').textContent = `Welcome back, ${SD.state.user.full_name}`;
  } else {
    btn.textContent = 'Sign In';
    guest.style.display = 'block';
    dash.style.display = 'none';
  }
};

SD.loadUserData = async () => {
  if (!SD.state.user) return;
  try {
    const [wsData, pfData, progData] = await Promise.all([
      SD.api('/api/projects'),
      SD.api('/api/portfolios'),
      SD.api('/api/progress')
    ]);
    SD.state.projects = wsData.projects || [];
    SD.state.items = wsData.items || [];
    SD.state.portfolios = pfData.portfolios || [];
    SD.state.progressMap = {};
    (progData.progress || []).forEach((r) => {
      if (r.completed) SD.state.progressMap[r.item_key] = true;
    });
    SD.renderWorkspace();
    SD.renderSavedPortfolios();
    SD.renderEducation();
  } catch (err) {
    if (err.status === 401) {
      SD.setToken('');
      SD.state.user = null;
      SD.updateAuthUI();
    } else {
      SD.toast(err.message, 'error');
    }
  }
};

SD.renderWorkspace = () => {
  if (!SD.state.user) return;
  const projects = SD.state.projects || [];
  const items = SD.state.items || [];
  document.getElementById('wsStatsLine').textContent = `${projects.length} movie project${projects.length === 1 ? '' : 's'} • ${items.length} saved creative asset${items.length === 1 ? '' : 's'}`;

  // Projects grid
  const pg = document.getElementById('wsProjectsGrid');
  if (!projects.length) {
    pg.innerHTML = '<div class="empty-state" style="grid-column:1/-1;">No movie projects yet. Click <strong>+ New Movie Project</strong> to launch your first film bible.</div>';
  } else {
    pg.innerHTML = projects.map((p) => `
      <div class="card card-gold">
        <div class="flex-between">
          <span class="pill pill-gold">${SD.escapeHtml(p.status)}</span>
          <span class="muted">${p.item_count || 0} saved items</span>
        </div>
        <h3 class="card-title">${SD.escapeHtml(p.title)}</h3>
        <div class="muted mb-1">${SD.escapeHtml(p.industry)} • ${SD.escapeHtml(p.language)} • ${SD.escapeHtml(p.genre)}</div>
        <p class="card-text">${SD.escapeHtml(p.logline || p.notes || 'No logline added yet.')}</p>
        <div class="flex-wrap mt-2">
          <button class="btn btn-sm btn-ghost" data-edit-proj="${p.id}" type="button">Edit</button>
          <button class="btn btn-sm btn-outline" data-export-proj="${p.id}" data-fmt="md" type="button">Export MD</button>
          <button class="btn btn-sm btn-outline" data-export-proj="${p.id}" data-fmt="json" type="button">JSON</button>
          <button class="btn btn-sm btn-danger" data-del-proj="${p.id}" type="button">Delete</button>
        </div>
      </div>
    `).join('');

    pg.querySelectorAll('[data-edit-proj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const proj = projects.find((x) => x.id === Number(btn.getAttribute('data-edit-proj')));
        if (proj) SD.openProjectModal(proj);
      });
    });

    pg.querySelectorAll('[data-del-proj]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!confirm('Delete this project? Linked drafts will remain in your General Vault.')) return;
        try {
          await SD.api(`/api/projects/${btn.getAttribute('data-del-proj')}`, { method: 'DELETE' });
          SD.toast('Project deleted.', 'info');
          SD.loadUserData();
        } catch (err) { SD.toast(err.message, 'error'); }
      });
    });

    pg.querySelectorAll('[data-export-proj]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-export-proj');
        const fmt = btn.getAttribute('data-fmt');
        try {
          const res = await fetch(`/api/projects/${id}/export?format=${fmt}`, {
            headers: { Authorization: `Bearer ${SD.getToken()}` }
          });
          if (!res.ok) throw new Error('Export failed.');
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `star-director-project-${id}.${fmt}`;
          a.click();
          URL.revokeObjectURL(url);
          SD.toast(`Exported project as ${fmt.toUpperCase()}.`, 'success');
        } catch (err) { SD.toast(err.message, 'error'); }
      });
    });
  }

  // Items grid
  const filteredItems = SD.activeItemFilter === 'all'
    ? items
    : items.filter((i) => i.item_type === SD.activeItemFilter);

  const ig = document.getElementById('wsItemsGrid');
  if (!filteredItems.length) {
    ig.innerHTML = '<div class="empty-state" style="grid-column:1/-1;">No saved creative items in this category yet. Generate something in the <strong>AI Studio</strong> and click <strong>Save to Workspace</strong>!</div>';
  } else {
    ig.innerHTML = filteredItems.map((item) => `
      <div class="card">
        <div class="flex-between">
          <span class="pill pill-gold">${SD.escapeHtml(item.item_type.replace('_', ' '))}</span>
          <span class="muted">${SD.escapeHtml(item.industry || '')} ${SD.escapeHtml(item.language || '')}</span>
        </div>
        <h3 class="card-title">${SD.escapeHtml(item.title)}</h3>
        <div class="muted" style="max-height:110px;overflow:hidden;font-size:0.84rem;white-space:pre-line;">${SD.escapeHtml(item.content.slice(0, 320))}${item.content.length > 320 ? '…' : ''}</div>
        <div class="flex-wrap mt-2">
          <button class="btn btn-sm btn-outline" data-edit-item="${item.id}" type="button">View / Edit</button>
          <button class="btn btn-sm btn-ghost" data-copy-item="${item.id}" type="button">Copy Full</button>
          <button class="btn btn-sm btn-danger" data-del-item="${item.id}" type="button">Delete</button>
        </div>
      </div>
    `).join('');

    ig.querySelectorAll('[data-edit-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const it = items.find((x) => x.id === Number(btn.getAttribute('data-edit-item')));
        if (!it) return;
        document.getElementById('editItemId').value = it.id;
        document.getElementById('editItemTitle').value = it.title;
        document.getElementById('editItemContent').value = it.content;
        const projSel = document.getElementById('editItemProject');
        projSel.innerHTML = `<option value="">General Creative Vault</option>` +
          (SD.state.projects || []).map((p) => `<option value="${p.id}">${SD.escapeHtml(p.title)}</option>`).join('');
        projSel.value = it.project_id ? String(it.project_id) : '';
        SD.openModal('editItemModal');
      });
    });

    ig.querySelectorAll('[data-copy-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const it = items.find((x) => x.id === Number(btn.getAttribute('data-copy-item')));
        if (it) SD.copyText(it.content);
      });
    });
    ig.querySelectorAll('[data-del-item]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await SD.api(`/api/projects/items/${btn.getAttribute('data-del-item')}`, { method: 'DELETE' });
          SD.toast('Draft removed.', 'info');
          SD.loadUserData();
        } catch (err) { SD.toast(err.message, 'error'); }
      });
    });
  }
};

SD.openProjectModal = (proj = null) => {
  document.getElementById('projectModalTitle').textContent = proj ? 'Edit Movie Project' : 'Create Movie Project';
  document.getElementById('projId').value = proj ? proj.id : '';
  document.getElementById('projTitle').value = proj ? proj.title : '';
  if (proj) {
    document.getElementById('projIndustry').value = proj.industry;
    document.getElementById('projLanguage').value = proj.language;
    document.getElementById('projGenre').value = proj.genre;
    document.getElementById('projStatus').value = proj.status;
    document.getElementById('projScale').value = proj.scale;
  }
  document.getElementById('projLogline').value = proj ? (proj.logline || '') : '';
  document.getElementById('projNotes').value = proj ? (proj.notes || '') : '';
  SD.openModal('projectModal');
};

SD.promptSaveItem = (itemData) => {
  if (!SD.state.user) {
    SD.pendingSaveItem = itemData;
    SD.toast('Please sign in (or create a free account) to save drafts to your Workspace.', 'info');
    SD.openModal('authModal');
    return;
  }
  SD.pendingSaveItem = itemData;
  document.getElementById('saveItemTitle').value = itemData.title || '';
  const sel = document.getElementById('saveItemProject');
  sel.innerHTML = `<option value="">General Creative Vault</option>` +
    (SD.state.projects || []).map((p) => `<option value="${p.id}">${SD.escapeHtml(p.title)}</option>`).join('');
  SD.openModal('saveItemModal');
};

// ---------------- PORTFOLIO BUILDER ----------------
SD.editingPortfolioId = null;

SD.renderPortfolioTemplate = (profession, savedChecklist = {}) => {
  const tpl = SD.state.catalog?.PORTFOLIO_TEMPLATES.find((p) => p.profession === profession);
  if (!tpl) return;
  document.getElementById('pfTemplateHeading').textContent = `${tpl.profession} — Recommended Portfolio Assets`;
  document.getElementById('pfChecklistBox').innerHTML = tpl.items.map((item, i) => {
    const key = `${tpl.profession}_${i}`;
    const checked = savedChecklist && savedChecklist[key] ? 'checked' : '';
    return `
      <label class="check-item">
        <input type="checkbox" data-pf-check="${SD.escapeHtml(key)}" ${checked} />
        <span style="font-size:0.89rem;color:var(--text-soft);">${SD.escapeHtml(item)}</span>
      </label>
    `;
  }).join('');
};

SD.collectPortfolioChecklist = () => {
  const map = {};
  document.querySelectorAll('[data-pf-check]').forEach((cb) => {
    map[cb.getAttribute('data-pf-check')] = cb.checked;
  });
  return map;
};

SD.renderSavedPortfolios = () => {
  const box = document.getElementById('savedPortfoliosList');
  if (!SD.state.user) {
    box.innerHTML = '<div class="empty-state">Sign in and save your profile to manage your audition &amp; portfolio cards.</div>';
    return;
  }
  if (!SD.state.portfolios.length) {
    box.innerHTML = '<div class="empty-state">No portfolios saved yet. Fill out the form to create your first professional card!</div>';
    return;
  }
  box.innerHTML = SD.state.portfolios.map((pf) => `
    <div class="detail-block mb-1">
      <div class="flex-between">
        <div>
          <strong style="color:var(--gold-bright);">${SD.escapeHtml(pf.display_name)}</strong>
          <span class="pill pill-gold" style="margin-left:0.4rem;">${SD.escapeHtml(pf.profession)}</span>
        </div>
        <div class="flex-wrap">
          <button class="btn btn-sm btn-ghost" data-edit-pf="${pf.id}" type="button">Edit</button>
          <button class="btn btn-sm btn-danger" data-del-pf="${pf.id}" type="button">Delete</button>
        </div>
      </div>
      <div class="muted mt-1">${SD.escapeHtml(pf.city || 'India')} • ${SD.escapeHtml(pf.languages || '')} • ${SD.escapeHtml(pf.industries || '')}</div>
      ${pf.skills ? `<p class="card-text mt-1"><strong>Skills:</strong> ${SD.escapeHtml(pf.skills)}</p>` : ''}
      ${pf.self_intro ? `<p class="muted mt-1"><em>"${SD.escapeHtml(pf.self_intro.slice(0, 220))}${pf.self_intro.length > 220 ? '…' : ''}"</em></p>` : ''}
      ${pf.showreel_url ? `<a class="btn btn-sm btn-outline mt-1" href="${SD.escapeHtml(pf.showreel_url)}" target="_blank" rel="noopener noreferrer">Open Showreel ↗</a>` : ''}
    </div>
  `).join('');

  box.querySelectorAll('[data-edit-pf]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pf = SD.state.portfolios.find((x) => x.id === Number(btn.getAttribute('data-edit-pf')));
      if (!pf) return;
      SD.editingPortfolioId = pf.id;
      document.getElementById('pfName').value = pf.display_name || '';
      document.getElementById('pfProfession').value = pf.profession || 'Actor';
      document.getElementById('pfCity').value = pf.city || '';
      document.getElementById('pfLanguages').value = pf.languages || '';
      document.getElementById('pfIndustries').value = pf.industries || '';
      document.getElementById('pfSkills').value = pf.skills || '';
      document.getElementById('pfShowreel').value = pf.showreel_url || '';
      document.getElementById('pfSelfIntro').value = pf.self_intro || '';
      document.getElementById('pfExperience').value = pf.experience_summary || '';
      SD.renderPortfolioTemplate(pf.profession, pf.checklist_json || {});
      SD.toast(`Loaded "${pf.display_name}" for editing.`, 'info');
      document.getElementById('portfolioForm').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  box.querySelectorAll('[data-del-pf]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await SD.api(`/api/portfolios/${btn.getAttribute('data-del-pf')}`, { method: 'DELETE' });
        SD.toast('Portfolio deleted.', 'info');
        SD.loadUserData();
      } catch (err) { SD.toast(err.message, 'error'); }
    });
  });
};

SD.initWorkspaceAndAuth = () => {
  const switchAuthTab = (mode) => {
    SD.authMode = mode;
    document.getElementById('tabLoginMode').classList.toggle('active', mode === 'login');
    document.getElementById('tabRegisterMode').classList.toggle('active', mode === 'register');
    document.getElementById('registerFields').style.display = mode === 'register' ? 'block' : 'none';
    document.getElementById('authModalTitle').textContent = mode === 'register' ? 'Create Your Star Director Account' : 'Sign In to Star Director';
    document.getElementById('authSubmitBtn').textContent = mode === 'register' ? 'Create Account' : 'Sign In';
    document.getElementById('authErrorMsg').style.display = 'none';
  };

  document.getElementById('tabLoginMode').addEventListener('click', () => switchAuthTab('login'));
  document.getElementById('tabRegisterMode').addEventListener('click', () => switchAuthTab('register'));

  document.getElementById('authActionBtn').addEventListener('click', () => {
    if (SD.state.user) SD.navigate('workspace');
    else SD.openModal('authModal');
  });
  document.getElementById('wsSignInBtn').addEventListener('click', () => SD.openModal('authModal'));

  document.getElementById('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('authErrorMsg');
    errEl.style.display = 'none';
    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;

    try {
      const endpoint = SD.authMode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const body = SD.authMode === 'register'
        ? {
            full_name: document.getElementById('authName').value.trim(),
            email,
            password,
            preferred_industry: document.getElementById('authIndustry').value,
            primary_role: document.getElementById('authRole').value
          }
        : { email, password };

      const data = await SD.api(endpoint, { method: 'POST', body: JSON.stringify(body) });
      SD.setToken(data.token);
      SD.state.user = data.user;
      SD.updateAuthUI();
      SD.closeModal('authModal');
      SD.toast(`Welcome to Star Director, ${data.user.full_name}!`, 'success');
      await SD.loadUserData();

      if (SD.pendingSaveItem) {
        const toSave = SD.pendingSaveItem;
        SD.pendingSaveItem = null;
        SD.promptSaveItem(toSave);
      }
    } catch (err) {
      errEl.textContent = err.message;
      errEl.style.display = 'block';
    }
  });

  document.getElementById('wsLogoutBtn').addEventListener('click', () => {
    SD.setToken('');
    SD.state.user = null;
    SD.state.projects = [];
    SD.state.items = [];
    SD.state.portfolios = [];
    SD.updateAuthUI();
    SD.renderSavedPortfolios();
    SD.toast('Signed out cleanly.', 'info');
  });

  document.getElementById('wsRefreshBtn').addEventListener('click', () => SD.loadUserData());
  document.getElementById('openNewProjectBtn').addEventListener('click', () => SD.openProjectModal());

  // Edit Creator Profile
  document.getElementById('wsEditProfileBtn').addEventListener('click', () => {
    const u = SD.state.user;
    if (!u) return;
    document.getElementById('profName').value = u.full_name || '';
    document.getElementById('profIndustry').value = u.preferred_industry || 'Telugu';
    document.getElementById('profLanguage').value = u.preferred_language || 'English';
    document.getElementById('profRole').value = u.primary_role || '';
    document.getElementById('profBio').value = u.bio || '';
    SD.openModal('profileModal');
  });

  document.getElementById('profileForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const data = await SD.api('/api/auth/profile', {
        method: 'PUT',
        body: JSON.stringify({
          full_name: document.getElementById('profName').value.trim(),
          preferred_industry: document.getElementById('profIndustry').value,
          preferred_language: document.getElementById('profLanguage').value,
          primary_role: document.getElementById('profRole').value.trim(),
          bio: document.getElementById('profBio').value.trim()
        })
      });
      SD.state.user = data.user;
      SD.updateAuthUI();
      SD.closeModal('profileModal');
      SD.toast('Profile updated!', 'success');
    } catch (err) { SD.toast(err.message, 'error'); }
  });

  // View / Edit saved creative item
  document.getElementById('editItemCopyBtn').addEventListener('click', () => {
    SD.copyText(document.getElementById('editItemContent').value);
  });

  document.getElementById('editItemForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('editItemId').value;
    try {
      await SD.api(`/api/projects/items/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
          title: document.getElementById('editItemTitle').value.trim(),
          content: document.getElementById('editItemContent').value,
          project_id: document.getElementById('editItemProject').value || null
        })
      });
      SD.closeModal('editItemModal');
      SD.toast('Saved draft updated!', 'success');
      SD.loadUserData();
    } catch (err) { SD.toast(err.message, 'error'); }
  });

  document.getElementById('projectForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('projId').value;
    const payload = {
      title: document.getElementById('projTitle').value.trim(),
      industry: document.getElementById('projIndustry').value,
      language: document.getElementById('projLanguage').value,
      genre: document.getElementById('projGenre').value,
      status: document.getElementById('projStatus').value,
      scale: document.getElementById('projScale').value,
      logline: document.getElementById('projLogline').value.trim(),
      notes: document.getElementById('projNotes').value.trim()
    };
    try {
      if (id) {
        await SD.api(`/api/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
        SD.toast('Project updated!', 'success');
      } else {
        await SD.api('/api/projects', { method: 'POST', body: JSON.stringify(payload) });
        SD.toast('Movie project created!', 'success');
      }
      SD.closeModal('projectModal');
      SD.loadUserData();
    } catch (err) { SD.toast(err.message, 'error'); }
  });

  document.getElementById('saveItemForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!SD.pendingSaveItem) return;
    try {
      await SD.api('/api/projects/items', {
        method: 'POST',
        body: JSON.stringify({
          ...SD.pendingSaveItem,
          title: document.getElementById('saveItemTitle').value.trim(),
          project_id: document.getElementById('saveItemProject').value || null
        })
      });
      SD.pendingSaveItem = null;
      SD.closeModal('saveItemModal');
      SD.toast('Saved to My Movie Workspace!', 'success');
      SD.loadUserData();
    } catch (err) { SD.toast(err.message, 'error'); }
  });

  // Workspace item filter tabs
  const tabs = document.getElementById('wsItemFilterTabs');
  tabs.querySelectorAll('[data-item-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      tabs.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      SD.activeItemFilter = btn.getAttribute('data-item-type');
      SD.renderWorkspace();
    });
  });

  // Portfolio profession checklist + intro generator
  document.getElementById('pfProfession').addEventListener('change', (e) => {
    SD.renderPortfolioTemplate(e.target.value);
  });

  document.getElementById('generateIntroTemplateBtn').addEventListener('click', () => {
    const name = document.getElementById('pfName').value.trim() || '[Your Name]';
    const role = document.getElementById('pfProfession').value;
    const city = document.getElementById('pfCity').value.trim() || '[Your City]';
    const langs = document.getElementById('pfLanguages').value.trim() || 'Telugu / Hindi / English';
    const ind = document.getElementById('pfIndustries').value.trim() || 'Indian & global cinema';
    document.getElementById('pfSelfIntro').value =
      `Hello everyone, my name is ${name}. I am an aspiring ${role} currently based in ${city}. I am fluent in ${langs} and deeply passionate about ${ind}. I believe in disciplined preparation, honest storytelling and continuous learning. Thank you for watching my profile — I look forward to collaborating with your team.`;
    SD.toast('Self-introduction template drafted.', 'success');
  });

  document.getElementById('portfolioForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!SD.state.user) {
      SD.toast('Please sign in to save your portfolio.', 'info');
      SD.openModal('authModal');
      return;
    }
    const payload = {
      id: SD.editingPortfolioId || undefined,
      display_name: document.getElementById('pfName').value.trim(),
      profession: document.getElementById('pfProfession').value,
      city: document.getElementById('pfCity').value.trim(),
      languages: document.getElementById('pfLanguages').value.trim(),
      industries: document.getElementById('pfIndustries').value.trim(),
      skills: document.getElementById('pfSkills').value.trim(),
      showreel_url: document.getElementById('pfShowreel').value.trim(),
      self_intro: document.getElementById('pfSelfIntro').value.trim(),
      experience_summary: document.getElementById('pfExperience').value.trim(),
      checklist: SD.collectPortfolioChecklist()
    };
    try {
      await SD.api('/api/portfolios', { method: 'POST', body: JSON.stringify(payload) });
      SD.editingPortfolioId = null;
      SD.toast('Portfolio saved to your account!', 'success');
      SD.loadUserData();
    } catch (err) { SD.toast(err.message, 'error'); }
  });
};
