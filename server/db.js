const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const config = require('./config');

const LOCAL_STORE_PATH = path.join(__dirname, 'data', 'localStore.json');

let pool = null;
let mode = 'initializing'; // 'mysql' | 'local'
let localData = null;

function createEmptyStore() {
  return {
    counters: {
      users: 1,
      projects: 1,
      project_items: 1,
      portfolios: 1,
      learning_progress: 1,
      ai_history: 1,
      assistant_messages: 1
    },
    users: [],
    projects: [],
    project_items: [],
    portfolios: [],
    learning_progress: [],
    ai_history: [],
    assistant_messages: []
  };
}

function loadLocalStore() {
  if (localData) return localData;
  try {
    if (fs.existsSync(LOCAL_STORE_PATH)) {
      const raw = fs.readFileSync(LOCAL_STORE_PATH, 'utf8');
      localData = JSON.parse(raw);
    } else {
      localData = createEmptyStore();
      saveLocalStore();
    }
  } catch (err) {
    localData = createEmptyStore();
  }
  return localData;
}

function saveLocalStore() {
  const dir = path.dirname(LOCAL_STORE_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(LOCAL_STORE_PATH, JSON.stringify(localData, null, 2), 'utf8');
}

function nextId(table) {
  const store = loadLocalStore();
  const id = store.counters[table] || 1;
  store.counters[table] = id + 1;
  return id;
}

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(190) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    preferred_industry VARCHAR(80) DEFAULT 'Telugu',
    preferred_language VARCHAR(40) DEFAULT 'English',
    primary_role VARCHAR(80) DEFAULT 'Film Director',
    bio TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(180) NOT NULL,
    industry VARCHAR(80) NOT NULL DEFAULT 'Telugu',
    language VARCHAR(50) NOT NULL DEFAULT 'English',
    genre VARCHAR(80) NOT NULL DEFAULT 'Emotional family drama',
    scale VARCHAR(80) NOT NULL DEFAULT 'Medium-budget feature film',
    status ENUM('Concept', 'Scripting', 'Pre-Production', 'Production', 'Post-Production', 'Completed') DEFAULT 'Concept',
    logline TEXT NULL,
    synopsis TEXT NULL,
    notes TEXT NULL,
    blend_industries VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_projects_user (user_id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS project_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NULL,
    user_id INT NOT NULL,
    item_type ENUM(
      'story_idea','movie_title','climax','dialogue','screenplay','character',
      'plot_twist','scene','concept','flavour_blend','anchor_script','note'
    ) NOT NULL DEFAULT 'note',
    title VARCHAR(200) NOT NULL,
    industry VARCHAR(80) NULL,
    language VARCHAR(50) NULL,
    content MEDIUMTEXT NOT NULL,
    metadata_json JSON NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
    INDEX idx_items_user (user_id),
    INDEX idx_items_project (project_id),
    INDEX idx_items_type (item_type)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS portfolios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    display_name VARCHAR(140) NOT NULL,
    profession VARCHAR(100) NOT NULL,
    city VARCHAR(100) NULL,
    languages VARCHAR(200) NULL,
    industries VARCHAR(255) NULL,
    self_intro TEXT NULL,
    skills TEXT NULL,
    experience_summary TEXT NULL,
    showreel_url VARCHAR(500) NULL,
    headshot_url VARCHAR(500) NULL,
    sample_links_json JSON NULL,
    checklist_json JSON NULL,
    is_public TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_portfolios_user (user_id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS learning_progress (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    item_key VARCHAR(120) NOT NULL,
    category ENUM('lesson', 'roadmap', 'department', 'anchoring', 'reality_show', 'portfolio') NOT NULL DEFAULT 'lesson',
    completed TINYINT(1) NOT NULL DEFAULT 1,
    notes TEXT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_user_item (user_id, item_key),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS ai_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    tool_type VARCHAR(60) NOT NULL,
    industry VARCHAR(80) NULL,
    language VARCHAR(50) NULL,
    prompt_summary VARCHAR(400) NULL,
    request_json JSON NULL,
    output_text MEDIUMTEXT NOT NULL,
    provider VARCHAR(40) NOT NULL DEFAULT 'builtin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_ai_history_user (user_id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS assistant_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    session_id VARCHAR(100) NOT NULL,
    sender ENUM('user', 'assistant') NOT NULL,
    message TEXT NOT NULL,
    topic VARCHAR(80) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_assistant_session (session_id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`
];

async function ensureMysqlDatabaseExists() {
  const safeDbName = String(config.db.database || 'star_director').replace(/[^a-zA-Z0-9_]/g, '');
  const { database: _ignored, ...serverOnly } = config.db;
  let tempConn;
  try {
    tempConn = await mysql.createConnection({ ...serverOnly, connectTimeout: 2500 });
    await tempConn.query(
      `CREATE DATABASE IF NOT EXISTS \`${safeDbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    return { reachable: true };
  } catch (err) {
    const netErrors = ['ECONNREFUSED', 'ETIMEDOUT', 'ENOTFOUND', 'EHOSTUNREACH', 'EACCES', 'ER_ACCESS_DENIED_ERROR'];
    if (netErrors.includes(err.code) || /timeout/i.test(err.message || '')) {
      return { reachable: false, error: err };
    }
    // Otherwise likely lacks CREATE DATABASE privilege when DB already exists; continue cleanly
    return { reachable: true };
  } finally {
    if (tempConn) await tempConn.end().catch(() => {});
  }
}

async function initDatabase() {
  try {
    const probe = await ensureMysqlDatabaseExists();
    if (!probe.reachable) {
      throw probe.error || new Error('MySQL server unreachable');
    }
    pool = mysql.createPool({
      ...config.db,
      connectTimeout: 3000
    });
    const conn = await pool.getConnection();
    await conn.ping();
    for (const stmt of SCHEMA_STATEMENTS) {
      await conn.query(stmt);
    }
    conn.release();
    mode = 'mysql';
    console.log(`[DB] Connected to MySQL database "${config.db.database}" at ${config.db.host}:${config.db.port} (schema verified)`);
  } catch (err) {
    pool = null;
    mode = 'local';
    loadLocalStore();
    console.warn(`[DB] MySQL unavailable (${err.code || err.message}). Running with local JSON store fallback (db/schema.sql is ready for MySQL setup).`);
  }
  return mode;
}

function getMode() {
  return mode;
}

function isMysql() {
  return mode === 'mysql' && pool !== null;
}

function getPool() {
  return pool;
}

// Generic helper operations supporting both MySQL and local JSON fallback
const db = {
  initDatabase,
  getMode,
  isMysql,
  getPool,

  // USERS
  async findUserByEmail(email) {
    const normalized = String(email).trim().toLowerCase();
    if (isMysql()) {
      const [rows] = await pool.execute('SELECT * FROM users WHERE email = ? LIMIT 1', [normalized]);
      return rows[0] || null;
    }
    const store = loadLocalStore();
    return store.users.find((u) => u.email === normalized) || null;
  },

  async findUserById(id) {
    if (isMysql()) {
      const [rows] = await pool.execute(
        'SELECT id, full_name, email, preferred_industry, preferred_language, primary_role, bio, created_at FROM users WHERE id = ? LIMIT 1',
        [id]
      );
      return rows[0] || null;
    }
    const store = loadLocalStore();
    const u = store.users.find((x) => x.id === Number(id));
    if (!u) return null;
    const { password_hash, ...safe } = u;
    return safe;
  },

  async createUser({ full_name, email, password_hash, preferred_industry, preferred_language, primary_role }) {
    const normalized = String(email).trim().toLowerCase();
    if (isMysql()) {
      const [result] = await pool.execute(
        `INSERT INTO users (full_name, email, password_hash, preferred_industry, preferred_language, primary_role)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [full_name, normalized, password_hash, preferred_industry || 'Telugu', preferred_language || 'English', primary_role || 'Film Director']
      );
      return this.findUserById(result.insertId);
    }
    const store = loadLocalStore();
    const now = new Date().toISOString();
    const user = {
      id: nextId('users'),
      full_name,
      email: normalized,
      password_hash,
      preferred_industry: preferred_industry || 'Telugu',
      preferred_language: preferred_language || 'English',
      primary_role: primary_role || 'Film Director',
      bio: '',
      created_at: now,
      updated_at: now
    };
    store.users.push(user);
    saveLocalStore();
    const { password_hash: _ignored, ...safe } = user;
    return safe;
  },

  async updateUserProfile(id, { full_name, preferred_industry, preferred_language, primary_role, bio }) {
    if (isMysql()) {
      await pool.execute(
        `UPDATE users SET full_name = ?, preferred_industry = ?, preferred_language = ?, primary_role = ?, bio = ? WHERE id = ?`,
        [full_name, preferred_industry, preferred_language, primary_role, bio || '', id]
      );
      return this.findUserById(id);
    }
    const store = loadLocalStore();
    const user = store.users.find((u) => u.id === Number(id));
    if (!user) return null;
    user.full_name = full_name;
    user.preferred_industry = preferred_industry;
    user.preferred_language = preferred_language;
    user.primary_role = primary_role;
    user.bio = bio || '';
    user.updated_at = new Date().toISOString();
    saveLocalStore();
    const { password_hash: _ignored, ...safe } = user;
    return safe;
  },

  // PROJECTS
  async listProjects(userId) {
    if (isMysql()) {
      const [rows] = await pool.execute(
        `SELECT p.*, (SELECT COUNT(*) FROM project_items pi WHERE pi.project_id = p.id) AS item_count
         FROM projects p WHERE p.user_id = ? ORDER BY p.updated_at DESC`,
        [userId]
      );
      return rows;
    }
    const store = loadLocalStore();
    return store.projects
      .filter((p) => p.user_id === Number(userId))
      .map((p) => ({
        ...p,
        item_count: store.project_items.filter((i) => i.project_id === p.id).length
      }))
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
  },

  async getProjectById(userId, projectId) {
    if (isMysql()) {
      const [rows] = await pool.execute(
        'SELECT * FROM projects WHERE id = ? AND user_id = ? LIMIT 1',
        [projectId, userId]
      );
      return rows[0] || null;
    }
    const store = loadLocalStore();
    return store.projects.find((p) => p.id === Number(projectId) && p.user_id === Number(userId)) || null;
  },

  async createProject(userId, data) {
    if (isMysql()) {
      const [result] = await pool.execute(
        `INSERT INTO projects (user_id, title, industry, language, genre, scale, status, logline, synopsis, notes, blend_industries)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          data.title,
          data.industry || 'Telugu',
          data.language || 'English',
          data.genre || 'Emotional family drama',
          data.scale || 'Medium-budget feature film',
          data.status || 'Concept',
          data.logline || '',
          data.synopsis || '',
          data.notes || '',
          data.blend_industries || ''
        ]
      );
      return this.getProjectById(userId, result.insertId);
    }
    const store = loadLocalStore();
    const now = new Date().toISOString();
    const project = {
      id: nextId('projects'),
      user_id: Number(userId),
      title: data.title,
      industry: data.industry || 'Telugu',
      language: data.language || 'English',
      genre: data.genre || 'Emotional family drama',
      scale: data.scale || 'Medium-budget feature film',
      status: data.status || 'Concept',
      logline: data.logline || '',
      synopsis: data.synopsis || '',
      notes: data.notes || '',
      blend_industries: data.blend_industries || '',
      created_at: now,
      updated_at: now
    };
    store.projects.push(project);
    saveLocalStore();
    return project;
  },

  async updateProject(userId, projectId, data) {
    const existing = await this.getProjectById(userId, projectId);
    if (!existing) return null;
    const updated = {
      title: data.title ?? existing.title,
      industry: data.industry ?? existing.industry,
      language: data.language ?? existing.language,
      genre: data.genre ?? existing.genre,
      scale: data.scale ?? existing.scale,
      status: data.status ?? existing.status,
      logline: data.logline ?? existing.logline,
      synopsis: data.synopsis ?? existing.synopsis,
      notes: data.notes ?? existing.notes,
      blend_industries: data.blend_industries ?? existing.blend_industries
    };
    if (isMysql()) {
      await pool.execute(
        `UPDATE projects SET title = ?, industry = ?, language = ?, genre = ?, scale = ?, status = ?, logline = ?, synopsis = ?, notes = ?, blend_industries = ?
         WHERE id = ? AND user_id = ?`,
        [
          updated.title, updated.industry, updated.language, updated.genre, updated.scale,
          updated.status, updated.logline, updated.synopsis, updated.notes, updated.blend_industries,
          projectId, userId
        ]
      );
      return this.getProjectById(userId, projectId);
    }
    const store = loadLocalStore();
    const idx = store.projects.findIndex((p) => p.id === Number(projectId) && p.user_id === Number(userId));
    store.projects[idx] = { ...existing, ...updated, updated_at: new Date().toISOString() };
    saveLocalStore();
    return store.projects[idx];
  },

  async deleteProject(userId, projectId) {
    if (isMysql()) {
      const [result] = await pool.execute('DELETE FROM projects WHERE id = ? AND user_id = ?', [projectId, userId]);
      return result.affectedRows > 0;
    }
    const store = loadLocalStore();
    const before = store.projects.length;
    store.projects = store.projects.filter((p) => !(p.id === Number(projectId) && p.user_id === Number(userId)));
    store.project_items.forEach((i) => {
      if (i.project_id === Number(projectId) && i.user_id === Number(userId)) {
        i.project_id = null;
      }
    });
    saveLocalStore();
    return store.projects.length < before;
  },

  // PROJECT ITEMS
  async listProjectItems(userId, projectId = null) {
    if (isMysql()) {
      if (projectId) {
        const [rows] = await pool.execute(
          'SELECT * FROM project_items WHERE user_id = ? AND project_id = ? ORDER BY created_at DESC',
          [userId, projectId]
        );
        return rows;
      }
      const [rows] = await pool.execute(
        'SELECT * FROM project_items WHERE user_id = ? ORDER BY created_at DESC',
        [userId]
      );
      return rows;
    }
    const store = loadLocalStore();
    return store.project_items
      .filter((i) => i.user_id === Number(userId) && (projectId ? i.project_id === Number(projectId) : true))
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  async createProjectItem(userId, data) {
    const metadata = data.metadata || null;
    if (isMysql()) {
      const [result] = await pool.execute(
        `INSERT INTO project_items (project_id, user_id, item_type, title, industry, language, content, metadata_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          data.project_id ? Number(data.project_id) : null,
          userId,
          data.item_type || 'note',
          data.title,
          data.industry || null,
          data.language || null,
          data.content,
          metadata ? JSON.stringify(metadata) : null
        ]
      );
      const [rows] = await pool.execute('SELECT * FROM project_items WHERE id = ? LIMIT 1', [result.insertId]);
      return rows[0];
    }
    const store = loadLocalStore();
    const now = new Date().toISOString();
    const item = {
      id: nextId('project_items'),
      project_id: data.project_id ? Number(data.project_id) : null,
      user_id: Number(userId),
      item_type: data.item_type || 'note',
      title: data.title,
      industry: data.industry || null,
      language: data.language || null,
      content: data.content,
      metadata_json: metadata,
      created_at: now,
      updated_at: now
    };
    store.project_items.push(item);
    saveLocalStore();
    return item;
  },

  async updateProjectItem(userId, itemId, data) {
    if (isMysql()) {
      const [rows] = await pool.execute(
        'SELECT * FROM project_items WHERE id = ? AND user_id = ? LIMIT 1',
        [itemId, userId]
      );
      const existing = rows[0];
      if (!existing) return null;
      await pool.execute(
        `UPDATE project_items SET title = ?, content = ?, project_id = ? WHERE id = ? AND user_id = ?`,
        [
          data.title ?? existing.title,
          data.content ?? existing.content,
          data.project_id !== undefined ? (data.project_id ? Number(data.project_id) : null) : existing.project_id,
          itemId,
          userId
        ]
      );
      const [updatedRows] = await pool.execute('SELECT * FROM project_items WHERE id = ? LIMIT 1', [itemId]);
      return updatedRows[0];
    }
    const store = loadLocalStore();
    const item = store.project_items.find((i) => i.id === Number(itemId) && i.user_id === Number(userId));
    if (!item) return null;
    if (data.title !== undefined) item.title = data.title;
    if (data.content !== undefined) item.content = data.content;
    if (data.project_id !== undefined) item.project_id = data.project_id ? Number(data.project_id) : null;
    item.updated_at = new Date().toISOString();
    saveLocalStore();
    return item;
  },

  async deleteProjectItem(userId, itemId) {
    if (isMysql()) {
      const [result] = await pool.execute('DELETE FROM project_items WHERE id = ? AND user_id = ?', [itemId, userId]);
      return result.affectedRows > 0;
    }
    const store = loadLocalStore();
    const before = store.project_items.length;
    store.project_items = store.project_items.filter((i) => !(i.id === Number(itemId) && i.user_id === Number(userId)));
    saveLocalStore();
    return store.project_items.length < before;
  },

  // PORTFOLIOS
  async listPortfolios(userId) {
    if (isMysql()) {
      const [rows] = await pool.execute(
        'SELECT * FROM portfolios WHERE user_id = ? ORDER BY updated_at DESC',
        [userId]
      );
      return rows.map(normalizePortfolioRow);
    }
    const store = loadLocalStore();
    return store.portfolios
      .filter((p) => p.user_id === Number(userId))
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
  },

  async savePortfolio(userId, data) {
    const sampleLinks = Array.isArray(data.sample_links) ? data.sample_links : [];
    const checklist = data.checklist && typeof data.checklist === 'object' ? data.checklist : {};

    if (data.id) {
      if (isMysql()) {
        await pool.execute(
          `UPDATE portfolios SET display_name = ?, profession = ?, city = ?, languages = ?, industries = ?, self_intro = ?, skills = ?, experience_summary = ?, showreel_url = ?, headshot_url = ?, sample_links_json = ?, checklist_json = ?
           WHERE id = ? AND user_id = ?`,
          [
            data.display_name, data.profession, data.city || '', data.languages || '', data.industries || '',
            data.self_intro || '', data.skills || '', data.experience_summary || '', data.showreel_url || '',
            data.headshot_url || '', JSON.stringify(sampleLinks), JSON.stringify(checklist),
            Number(data.id), userId
          ]
        );
        const [rows] = await pool.execute('SELECT * FROM portfolios WHERE id = ? AND user_id = ? LIMIT 1', [Number(data.id), userId]);
        return rows[0] ? normalizePortfolioRow(rows[0]) : null;
      }
      const store = loadLocalStore();
      const idx = store.portfolios.findIndex((p) => p.id === Number(data.id) && p.user_id === Number(userId));
      if (idx === -1) return null;
      store.portfolios[idx] = {
        ...store.portfolios[idx],
        display_name: data.display_name,
        profession: data.profession,
        city: data.city || '',
        languages: data.languages || '',
        industries: data.industries || '',
        self_intro: data.self_intro || '',
        skills: data.skills || '',
        experience_summary: data.experience_summary || '',
        showreel_url: data.showreel_url || '',
        headshot_url: data.headshot_url || '',
        sample_links_json: sampleLinks,
        checklist_json: checklist,
        updated_at: new Date().toISOString()
      };
      saveLocalStore();
      return store.portfolios[idx];
    }

    if (isMysql()) {
      const [result] = await pool.execute(
        `INSERT INTO portfolios (user_id, display_name, profession, city, languages, industries, self_intro, skills, experience_summary, showreel_url, headshot_url, sample_links_json, checklist_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId, data.display_name, data.profession, data.city || '', data.languages || '', data.industries || '',
          data.self_intro || '', data.skills || '', data.experience_summary || '', data.showreel_url || '',
          data.headshot_url || '', JSON.stringify(sampleLinks), JSON.stringify(checklist)
        ]
      );
      const [rows] = await pool.execute('SELECT * FROM portfolios WHERE id = ? LIMIT 1', [result.insertId]);
      return normalizePortfolioRow(rows[0]);
    }
    const store = loadLocalStore();
    const now = new Date().toISOString();
    const portfolio = {
      id: nextId('portfolios'),
      user_id: Number(userId),
      display_name: data.display_name,
      profession: data.profession,
      city: data.city || '',
      languages: data.languages || '',
      industries: data.industries || '',
      self_intro: data.self_intro || '',
      skills: data.skills || '',
      experience_summary: data.experience_summary || '',
      showreel_url: data.showreel_url || '',
      headshot_url: data.headshot_url || '',
      sample_links_json: sampleLinks,
      checklist_json: checklist,
      is_public: 0,
      created_at: now,
      updated_at: now
    };
    store.portfolios.push(portfolio);
    saveLocalStore();
    return portfolio;
  },

  async deletePortfolio(userId, portfolioId) {
    if (isMysql()) {
      const [result] = await pool.execute('DELETE FROM portfolios WHERE id = ? AND user_id = ?', [portfolioId, userId]);
      return result.affectedRows > 0;
    }
    const store = loadLocalStore();
    const before = store.portfolios.length;
    store.portfolios = store.portfolios.filter((p) => !(p.id === Number(portfolioId) && p.user_id === Number(userId)));
    saveLocalStore();
    return store.portfolios.length < before;
  },

  // LEARNING PROGRESS
  async listProgress(userId) {
    if (isMysql()) {
      const [rows] = await pool.execute('SELECT * FROM learning_progress WHERE user_id = ?', [userId]);
      return rows;
    }
    const store = loadLocalStore();
    return store.learning_progress.filter((r) => r.user_id === Number(userId));
  },

  async toggleProgress(userId, { item_key, category, completed, notes }) {
    const val = completed ? 1 : 0;
    if (isMysql()) {
      await pool.execute(
        `INSERT INTO learning_progress (user_id, item_key, category, completed, notes)
         VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE completed = VALUES(completed), notes = VALUES(notes), category = VALUES(category)`,
        [userId, item_key, category || 'lesson', val, notes || '']
      );
      const [rows] = await pool.execute(
        'SELECT * FROM learning_progress WHERE user_id = ? AND item_key = ? LIMIT 1',
        [userId, item_key]
      );
      return rows[0];
    }
    const store = loadLocalStore();
    let existing = store.learning_progress.find((r) => r.user_id === Number(userId) && r.item_key === item_key);
    if (existing) {
      existing.completed = val;
      existing.category = category || existing.category;
      existing.notes = notes !== undefined ? notes : existing.notes;
      existing.updated_at = new Date().toISOString();
    } else {
      existing = {
        id: nextId('learning_progress'),
        user_id: Number(userId),
        item_key,
        category: category || 'lesson',
        completed: val,
        notes: notes || '',
        updated_at: new Date().toISOString()
      };
      store.learning_progress.push(existing);
    }
    saveLocalStore();
    return existing;
  },

  // AI HISTORY
  async logAiHistory({ user_id, tool_type, industry, language, prompt_summary, request_json, output_text, provider }) {
    if (isMysql()) {
      await pool.execute(
        `INSERT INTO ai_history (user_id, tool_type, industry, language, prompt_summary, request_json, output_text, provider)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          user_id || null,
          tool_type,
          industry || null,
          language || null,
          (prompt_summary || '').slice(0, 400),
          JSON.stringify(request_json || {}),
          output_text,
          provider || 'builtin'
        ]
      );
      return;
    }
    const store = loadLocalStore();
    store.ai_history.push({
      id: nextId('ai_history'),
      user_id: user_id ? Number(user_id) : null,
      tool_type,
      industry: industry || null,
      language: language || null,
      prompt_summary: (prompt_summary || '').slice(0, 400),
      request_json: request_json || {},
      output_text,
      provider: provider || 'builtin',
      created_at: new Date().toISOString()
    });
    if (store.ai_history.length > 250) {
      store.ai_history = store.ai_history.slice(-250);
    }
    saveLocalStore();
  },

  // ASSISTANT MESSAGES
  async logAssistantMessage({ user_id, session_id, sender, message, topic }) {
    if (isMysql()) {
      await pool.execute(
        `INSERT INTO assistant_messages (user_id, session_id, sender, message, topic)
         VALUES (?, ?, ?, ?, ?)`,
        [user_id || null, session_id, sender, message, topic || null]
      );
      return;
    }
    const store = loadLocalStore();
    store.assistant_messages.push({
      id: nextId('assistant_messages'),
      user_id: user_id ? Number(user_id) : null,
      session_id,
      sender,
      message,
      topic: topic || null,
      created_at: new Date().toISOString()
    });
    if (store.assistant_messages.length > 500) {
      store.assistant_messages = store.assistant_messages.slice(-500);
    }
    saveLocalStore();
  }
};

function normalizePortfolioRow(row) {
  return {
    ...row,
    sample_links_json: typeof row.sample_links_json === 'string'
      ? safeParse(row.sample_links_json, [])
      : (row.sample_links_json || []),
    checklist_json: typeof row.checklist_json === 'string'
      ? safeParse(row.checklist_json, {})
      : (row.checklist_json || {})
  };
}

function safeParse(str, fallback) {
  try { return JSON.parse(str); } catch { return fallback; }
}

module.exports = db;
