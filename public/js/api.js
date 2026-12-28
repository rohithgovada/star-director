// ============================================================================
// STAR DIRECTOR — Secure Frontend API Client
// Zero API keys or DB credentials ever exist in frontend code.
// ============================================================================

window.SD = window.SD || {};

SD.TOKEN_KEY = 'star_director_token';

SD.state = {
  user: null,
  catalog: null,
  projects: [],
  items: [],
  portfolios: [],
  progressMap: {},
  currentView: 'home'
};

SD.getToken = () => {
  try { return localStorage.getItem(SD.TOKEN_KEY) || ''; } catch { return ''; }
};

SD.setToken = (token) => {
  try {
    if (token) localStorage.setItem(SD.TOKEN_KEY, token);
    else localStorage.removeItem(SD.TOKEN_KEY);
  } catch { /* ignore storage errors */ }
};

SD.api = async (endpoint, options = {}) => {
  const token = SD.getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(endpoint, {
    ...options,
    headers
  });

  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : await res.text();

  if (!res.ok) {
    const errMsg = (data && data.error) ? data.error : `Request failed (${res.status})`;
    const err = new Error(errMsg);
    err.status = res.status;
    throw err;
  }
  return data;
};

SD.toast = (message, type = 'info') => {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(-6px)';
    setTimeout(() => el.remove(), 220);
  }, 3400);
};

SD.escapeHtml = (str) => String(str ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

SD.copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    SD.toast('Copied to clipboard.', 'success');
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    SD.toast('Copied to clipboard.', 'success');
  }
};

SD.openModal = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
  }
};

SD.closeModal = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
  }
};
