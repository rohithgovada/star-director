// ============================================================================
// STAR DIRECTOR — Main SPA Router, Search & Initialization
// ============================================================================

window.SD = window.SD || {};

SD.VALID_VIEWS = [
  'home', 'industries', 'studio', 'creative-modes', 'hollywood',
  'roadmap', 'reality', 'anchoring', 'departments', 'portfolio',
  'education', 'workspace', 'assistant', 'safety'
];

SD.navigate = (view, options = {}) => {
  const target = SD.VALID_VIEWS.includes(view) ? view : 'home';
  SD.state.currentView = target;

  document.querySelectorAll('.view-section').forEach((sec) => {
    sec.classList.toggle('active', sec.id === `view-${target}`);
  });

  document.querySelectorAll('[data-nav]').forEach((el) => {
    if (el.classList.contains('nav-link') || el.classList.contains('mobile-nav-btn')) {
      el.classList.toggle('active', el.getAttribute('data-nav') === target);
    }
  });

  // Close mobile drawer
  document.getElementById('mobileDrawer')?.classList.remove('open');

  // Optional group pre-filter for industries
  if (target === 'industries' && options.filterGroup) {
    document.querySelectorAll('#industryGroupTabs .tab-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-group') === options.filterGroup);
    });
    SD.renderIndustries(options.filterGroup);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (location.hash !== `#${target}`) {
    history.replaceState(null, '', `#${target}`);
  }
};

SD.initSearch = () => {
  const input = document.getElementById('globalSearchInput');
  const resultsBox = document.getElementById('globalSearchResults');
  let timer = null;

  document.getElementById('openSearchBtn').addEventListener('click', () => {
    SD.openModal('searchModal');
    setTimeout(() => input.focus(), 60);
  });

  input.addEventListener('input', () => {
    clearTimeout(timer);
    const q = input.value.trim();
    if (!q) {
      resultsBox.innerHTML = '<p class="muted">Type any keyword to search across cinema industries, 17 departments, filmmaking lessons, reality shows and anchoring paths.</p>';
      return;
    }
    timer = setTimeout(async () => {
      try {
        const data = await SD.api(`/api/catalog/search?q=${encodeURIComponent(q)}`);
        if (!data.results.length) {
          resultsBox.innerHTML = '<div class="empty-state">No matches found. Try "Telugu", "Hollywood", "DOP", "Bigg Boss" or "Three-Act".</div>';
          return;
        }
        resultsBox.innerHTML = data.results.map((r) => `
          <button class="search-result-item" type="button" data-sr-sec="${SD.escapeHtml(r.section)}" data-sr-id="${SD.escapeHtml(r.id)}">
            <div class="flex-between">
              <strong style="color:var(--gold-bright);">${SD.escapeHtml(r.title)}</strong>
              <span class="pill pill-gold">${SD.escapeHtml(r.type)}</span>
            </div>
            <p class="muted mt-1" style="margin-bottom:0;">${SD.escapeHtml(r.subtitle)}</p>
          </button>
        `).join('');

        resultsBox.querySelectorAll('[data-sr-sec]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const sec = btn.getAttribute('data-sr-sec');
            const id = btn.getAttribute('data-sr-id');
            SD.closeModal('searchModal');
            SD.navigate(sec);
            setTimeout(() => {
              if (sec === 'industries') SD.renderIndustryDetail(id);
              if (sec === 'departments') SD.renderDepartmentDetail(id);
              if (sec === 'education') SD.renderLessonDetail(id);
            }, 80);
          });
        });
      } catch (err) {
        resultsBox.innerHTML = `<p class="muted">${SD.escapeHtml(err.message)}</p>`;
      }
    }, 180);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      SD.openModal('searchModal');
      setTimeout(() => input.focus(), 60);
    }
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
      document.getElementById('mobileDrawer')?.classList.remove('open');
    }
  });
};

SD.bootstrap = async () => {
  // Navigation click + keyboard delegation
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = el.getAttribute('data-nav');
      const filterGroup = el.getAttribute('data-filter-group') || null;
      document.querySelectorAll('.nav-dropdown.open').forEach((d) => d.classList.remove('open'));
      SD.navigate(target, { filterGroup });
    });
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          el.click();
        }
      });
    }
  });

  // Accessible click-toggle for navbar dropdown menus (touch & keyboard friendly)
  document.querySelectorAll('.nav-dropdown-trigger').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const parent = trigger.closest('.nav-dropdown');
      const wasOpen = parent.classList.contains('open');
      document.querySelectorAll('.nav-dropdown.open').forEach((d) => d.classList.remove('open'));
      if (!wasOpen) parent.classList.add('open');
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-dropdown.open').forEach((d) => d.classList.remove('open'));
  });

  // Sync browser Back/Forward hash navigation
  window.addEventListener('hashchange', () => {
    const hash = location.hash.replace('#', '');
    if (SD.VALID_VIEWS.includes(hash) && hash !== SD.state.currentView) {
      SD.navigate(hash);
    }
  });

  // Mobile drawer toggle
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileDrawer').classList.add('open');
  });
  document.getElementById('closeDrawerBtn').addEventListener('click', () => {
    document.getElementById('mobileDrawer').classList.remove('open');
  });
  document.getElementById('mobileDrawer').addEventListener('click', (e) => {
    if (e.target.id === 'mobileDrawer') e.currentTarget.classList.remove('open');
  });

  // Modal close buttons & backdrop click
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => SD.closeModal(btn.getAttribute('data-close-modal')));
  });
  document.querySelectorAll('.modal-backdrop').forEach((bg) => {
    bg.addEventListener('click', (e) => {
      if (e.target === bg) bg.classList.remove('open');
    });
  });

  // Load guest progress fallback
  try {
    const saved = JSON.parse(localStorage.getItem('sd_guest_progress') || '{}');
    if (saved && typeof saved === 'object') SD.state.progressMap = saved;
  } catch { /* ignore */ }

  // Hydrate catalog + health status from backend
  try {
    const [catalog, health] = await Promise.all([
      SD.api('/api/catalog'),
      SD.api('/api/health')
    ]);
    SD.state.catalog = catalog;

    const statusBadge = document.getElementById('runtimeStatusBadge');
    if (statusBadge && health) {
      statusBadge.innerHTML = `<span class="status-dot"></span>Backend live • DB: ${SD.escapeHtml(health.db_mode === 'mysql' ? 'MySQL Connected' : 'Local Fallback (MySQL Schema Ready)')} • AI: ${SD.escapeHtml(health.ai_mode === 'builtin' ? 'Original Cinema Engine' : health.ai_mode)}`;
    }

    // Industry group tabs
    document.querySelectorAll('#industryGroupTabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#industryGroupTabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        SD.renderIndustries(btn.getAttribute('data-group'));
      });
    });

    // Department search
    document.getElementById('deptSearchInput').addEventListener('input', (e) => {
      const activeCluster = document.querySelector('#deptFilterTabs .tab-btn.active')?.getAttribute('data-cluster') || 'All';
      SD.renderDepartments(activeCluster, e.target.value);
    });

    // Render all views
    SD.renderIndustries('all');
    SD.renderCreativeModes();
    SD.renderHollywood();
    SD.renderRoadmaps();
    SD.renderReality();
    SD.renderAnchoring();
    SD.renderDepartments('All', '');
    SD.renderEducation('All');
    SD.renderSafety();
    SD.initStudioControls();
    SD.renderPortfolioTemplate('Actor');
    SD.initWorkspaceAndAuth();
    SD.initAssistant();
    SD.initSearch();
  } catch (err) {
    SD.toast('Unable to connect to Star Director backend server.', 'error');
    console.error('[BOOTSTRAP]', err);
  }

  // Restore session if token exists
  if (SD.getToken()) {
    try {
      const me = await SD.api('/api/auth/me');
      SD.state.user = me.user;
      SD.updateAuthUI();
      await SD.loadUserData();
    } catch {
      SD.setToken('');
      SD.state.user = null;
      SD.updateAuthUI();
    }
  } else {
    SD.updateAuthUI();
  }

  // Honor URL hash on initial load
  const initialHash = location.hash.replace('#', '');
  if (SD.VALID_VIEWS.includes(initialHash)) {
    SD.navigate(initialHash);
  }
};

document.addEventListener('DOMContentLoaded', SD.bootstrap);
