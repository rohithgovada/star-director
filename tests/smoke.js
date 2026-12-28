// End-to-end API & UI smoke test for STAR DIRECTOR
const { spawn } = require('child_process');
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const port = Number(process.env.TEST_PORT || 3098);
const base = `http://127.0.0.1:${port}`;
const storePath = path.join(root, 'server', 'data', 'localStore.json');
const hadStore = fs.existsSync(storePath);
const storeBackup = hadStore ? fs.readFileSync(storePath) : null;

const srv = spawn(process.execPath, ['server/index.js'], {
  cwd: root,
  env: {
    ...process.env,
    PORT: String(port),
    DB_HOST: '127.0.0.1',
    DB_PORT: '1', // force deterministic local fallback during CI/smoke if MySQL isn't specified
    ...(process.env.USE_REAL_MYSQL === '1' ? { DB_HOST: process.env.DB_HOST, DB_PORT: process.env.DB_PORT } : {})
  },
  stdio: ['ignore', 'pipe', 'pipe']
});

let logs = '';
srv.stdout.on('data', (d) => { logs += d.toString(); });
srv.stderr.on('data', (d) => { logs += d.toString(); });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  let ready = false;
  for (let i = 0; i < 30; i++) {
    try {
      const h = await fetch(`${base}/api/health`);
      if (h.ok) { ready = true; break; }
    } catch { /* wait */ }
    await sleep(250);
  }
  assert(ready, 'Server did not become healthy in time');

  // 1. Health & static assets
  const health = await (await fetch(`${base}/api/health`)).json();
  assert.strictEqual(health.status, 'ok');
  const html = await (await fetch(`${base}/`)).text();
  assert(html.includes('STAR') && html.includes('editItemModal') && html.includes('profileModal'));
  const css = await fetch(`${base}/css/styles.css`);
  assert.strictEqual(css.status, 200);
  const js = await fetch(`${base}/js/app.js`);
  assert.strictEqual(js.status, 200);

  // 2. Catalog & search
  const cat = await (await fetch(`${base}/api/catalog`)).json();
  assert.strictEqual(cat.INDUSTRIES.length, 14);
  assert.strictEqual(cat.DEPARTMENTS.length, 17);
  assert.strictEqual(cat.LESSONS.length, 17);
  assert.strictEqual(cat.REALITY_SHOWS.length, 10);
  assert.strictEqual(cat.ANCHORING_TRACKS.length, 11);

  const srch = await (await fetch(`${base}/api/catalog/search?q=hollywood`)).json();
  assert(srch.results.length > 0);

  // 3. Test ALL AI tools
  const tools = [
    'story_idea', 'flavour_blend', 'movie_title', 'climax', 'dialogue',
    'screenplay', 'character', 'plot_twist', 'scene', 'concept', 'anchor_script'
  ];
  for (const tool_type of tools) {
    const res = await fetch(`${base}/api/ai/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tool_type,
        industry: 'Telugu',
        secondary_industry: 'Hollywood',
        language: 'Telugu',
        flavour: 'Science fiction',
        scale: 'Medium-budget feature film',
        description: 'A family lighthouse keeper decodes an unexpected ocean echo.'
      })
    });
    assert.strictEqual(res.status, 200, `AI tool ${tool_type} failed`);
    const body = await res.json();
    assert(body.output && body.output.length > 80, `AI output too short for ${tool_type}`);
  }

  // 4. Career Assistant
  const chat = await (await fetch(`${base}/api/assistant/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'How do I avoid fake casting agencies?' })
  })).json();
  assert(chat.reply && chat.reply.toLowerCase().includes('fee'));

  // 5. Auth validation & protected route rejection
  const unauth = await fetch(`${base}/api/projects`);
  assert.strictEqual(unauth.status, 401);

  const badReg = await fetch(`${base}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ full_name: 'A', email: 'bad', password: '123' })
  });
  assert.strictEqual(badReg.status, 400);

  // 6. Full authenticated workflow
  const email = `ci-${Date.now()}@stardirector.local`;
  const regRes = await fetch(`${base}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ full_name: 'CI Director', email, password: 'strongpassword', preferred_industry: 'Tamil' })
  });
  assert.strictEqual(regRes.status, 201);
  const { token } = await regRes.json();
  const authH = { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };

  const loginRes = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: 'strongpassword' })
  });
  assert.strictEqual(loginRes.status, 200);

  const profRes = await fetch(`${base}/api/auth/profile`, {
    method: 'PUT',
    headers: authH,
    body: JSON.stringify({
      full_name: 'CI Lead Director',
      preferred_industry: 'Telugu',
      preferred_language: 'Telugu',
      primary_role: 'Director',
      bio: 'Testing profile updates'
    })
  });
  assert.strictEqual(profRes.status, 200);
  const profBody = await profRes.json();
  assert.strictEqual(profBody.user.full_name, 'CI Lead Director');

  // Projects CRUD
  const created = await (await fetch(`${base}/api/projects`, {
    method: 'POST', headers: authH,
    body: JSON.stringify({ title: 'Echoes of Bay', industry: 'Tamil', language: 'Tamil', genre: 'Mystery thriller', scale: 'Short film' })
  })).json();
  const pid = created.project.id;

  const updProj = await (await fetch(`${base}/api/projects/${pid}`, {
    method: 'PUT', headers: authH,
    body: JSON.stringify({ status: 'Scripting', logline: 'A sound engineer records silence that answers back.' })
  })).json();
  assert.strictEqual(updProj.project.status, 'Scripting');

  // Creative item create + PUT edit + export + delete
  const item = await (await fetch(`${base}/api/projects/items`, {
    method: 'POST', headers: authH,
    body: JSON.stringify({ project_id: pid, item_type: 'story_idea', title: 'Initial Hook', content: 'Draft v1' })
  })).json();
  const iid = item.item.id;

  const updItem = await (await fetch(`${base}/api/projects/items/${iid}`, {
    method: 'PUT', headers: authH,
    body: JSON.stringify({ title: 'Refined Hook', content: 'Draft v2 updated' })
  })).json();
  assert.strictEqual(updItem.item.title, 'Refined Hook');

  const mdExport = await (await fetch(`${base}/api/projects/${pid}/export?format=md`, { headers: authH })).text();
  assert(mdExport.includes('Refined Hook') && mdExport.includes('Draft v2 updated'));

  const jsonExport = await (await fetch(`${base}/api/projects/${pid}/export?format=json`, { headers: authH })).json();
  assert.strictEqual(jsonExport.items.length, 1);

  // Portfolio create + update with checklist
  const pf1 = await (await fetch(`${base}/api/portfolios`, {
    method: 'POST', headers: authH,
    body: JSON.stringify({ display_name: 'Test Actor', profession: 'Actor', checklist: { Actor_0: true, Actor_1: true } })
  })).json();
  const pf2 = await (await fetch(`${base}/api/portfolios`, {
    method: 'POST', headers: authH,
    body: JSON.stringify({ id: pf1.portfolio.id, display_name: 'Test Actor Pro', profession: 'Actor', checklist: { Actor_0: true } })
  })).json();
  assert.strictEqual(pf2.portfolio.display_name, 'Test Actor Pro');

  // Progress toggle
  const prog = await (await fetch(`${base}/api/progress/toggle`, {
    method: 'POST', headers: authH,
    body: JSON.stringify({ item_key: 'lesson-three-act', category: 'lesson', completed: true })
  })).json();
  assert.strictEqual(Boolean(prog.record.completed), true);

  // Delete cleanups
  assert.strictEqual((await fetch(`${base}/api/projects/items/${iid}`, { method: 'DELETE', headers: authH })).status, 200);
  assert.strictEqual((await fetch(`${base}/api/portfolios/${pf1.portfolio.id}`, { method: 'DELETE', headers: authH })).status, 200);
  assert.strictEqual((await fetch(`${base}/api/projects/${pid}`, { method: 'DELETE', headers: authH })).status, 200);

  // 404 handling
  assert.strictEqual((await fetch(`${base}/api/does-not-exist`)).status, 404);

  console.log('✓ All Star Director end-to-end smoke tests passed (11 AI tools, Auth, Profile, Projects, Items Edit, Export MD/JSON, Portfolio Checklist, Progress, Safety, 400/401/404)!');
}

run()
  .catch((err) => {
    console.error('✗ Smoke test failed:', err);
    if (logs) console.error('--- Server Logs ---\n' + logs);
    process.exitCode = 1;
  })
  .finally(() => {
    srv.kill();
    setTimeout(() => {
      if (hadStore && storeBackup) fs.writeFileSync(storePath, storeBackup);
      else if (!hadStore && fs.existsSync(storePath)) fs.unlinkSync(storePath);
    }, 150);
  });
