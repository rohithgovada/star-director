// ============================================================================
// STAR DIRECTOR — Guides, Industries, Departments, Roadmaps & Education Views
// ============================================================================

window.SD = window.SD || {};

SD.renderDiagramSvg = (diagramType) => {
  const gold = '#f5d87d';
  const dim = '#d4af37';
  const navy = '#1b2c52';

  switch (diagramType) {
    case 'three-act':
      return `<svg viewBox="0 0 520 180" fill="none" role="img" aria-label="Three Act Structure Diagram">
        <rect x="10" y="10" width="500" height="160" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        <line x1="145" y1="20" x2="145" y2="160" stroke="${dim}" stroke-dasharray="4 4" stroke-opacity="0.5"/>
        <line x1="380" y1="20" x2="380" y2="160" stroke="${dim}" stroke-dasharray="4 4" stroke-opacity="0.5"/>
        <path d="M35 135 Q100 120 145 98 T265 62 T340 122 L425 38 L485 112" stroke="${gold}" stroke-width="3" fill="none"/>
        <circle cx="145" cy="98" r="5" fill="${gold}"/><circle cx="265" cy="62" r="5" fill="${gold}"/>
        <circle cx="340" cy="122" r="5" fill="#e26d5a"/><circle cx="425" cy="38" r="6" fill="${gold}"/>
        <text x="52" y="34" fill="#d1d5e0" font-size="11" font-family="Inter">ACT I: Setup</text>
        <text x="210" y="34" fill="#d1d5e0" font-size="11" font-family="Inter">ACT II: Confrontation</text>
        <text x="398" y="152" fill="#d1d5e0" font-size="11" font-family="Inter">ACT III: Payoff</text>
        <text x="230" y="50" fill="${gold}" font-size="10" font-family="Inter">Midpoint / Interval</text>
        <text x="305" y="142" fill="#ff9c8c" font-size="10" font-family="Inter">Low Point</text>
        <text x="410" y="29" fill="${gold}" font-size="10" font-family="Inter">Climax</text>
      </svg>`;

    case 'three-point-light':
      return `<svg viewBox="0 0 520 180" fill="none" role="img" aria-label="Three Point Lighting Setup">
        <rect x="10" y="10" width="500" height="160" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        <circle cx="260" cy="88" r="24" fill="${navy}" stroke="${gold}" stroke-width="2"/>
        <text x="241" y="92" fill="#fff" font-size="11" font-family="Inter">Subject</text>
        <rect x="240" y="138" width="40" height="22" rx="4" fill="#182238" stroke="${dim}"/>
        <text x="242" y="153" fill="${gold}" font-size="9" font-family="Inter">CAM</text>
        <circle cx="115" cy="130" r="14" fill="rgba(245,216,125,0.22)" stroke="${gold}" stroke-width="2"/>
        <line x1="129" y1="122" x2="236" y2="95" stroke="${gold}" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="65" y="156" fill="${gold}" font-size="10" font-family="Inter">KEY LIGHT (100%)</text>
        <circle cx="405" cy="128" r="14" fill="rgba(130,170,255,0.18)" stroke="#93b8ff" stroke-width="2"/>
        <line x1="391" y1="122" x2="284" y2="96" stroke="#93b8ff" stroke-width="1.5" stroke-dasharray="5 3"/>
        <text x="360" y="156" fill="#93b8ff" font-size="10" font-family="Inter">FILL LIGHT (30-50%)</text>
        <circle cx="355" cy="36" r="11" fill="rgba(245,216,125,0.18)" stroke="${gold}" stroke-width="2"/>
        <line x1="344" y1="43" x2="278" y2="75" stroke="${gold}" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="372" y="40" fill="${gold}" font-size="10" font-family="Inter">RIM / BACK</text>
      </svg>`;

    case 'shot-sizes':
      return `<svg viewBox="0 0 520 150" fill="none" role="img" aria-label="Camera Shot Sizes">
        <rect x="10" y="10" width="500" height="130" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        ${[['EWS', 34, 18], ['WS', 114, 28], ['MS', 194, 40], ['MCU', 274, 52], ['CU', 354, 64], ['ECU', 434, 78]].map(([lbl, x, sz]) => `
          <rect x="${x}" y="32" width="60" height="68" rx="6" fill="#101a32" stroke="${dim}" stroke-opacity="0.55"/>
          <circle cx="${x + 30}" cy="64" r="${Math.min(26, sz / 3)}" fill="rgba(245,216,125,0.22)" stroke="${gold}" stroke-width="1.6"/>
          <text x="${x + 30}" y="120" text-anchor="middle" fill="${gold}" font-size="11" font-weight="600" font-family="Inter">${lbl}</text>
        `).join('')}
      </svg>`;

    case 'j-l-cut':
      return `<svg viewBox="0 0 520 155" fill="none" role="img" aria-label="J Cut and L Cut Editing Timeline">
        <rect x="10" y="10" width="500" height="135" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        <text x="26" y="34" fill="${gold}" font-size="11" font-family="Inter">J-CUT (Audio of Scene B enters early)</text>
        <rect x="26" y="42" width="180" height="22" rx="4" fill="#1e3159"/><text x="90" y="57" fill="#fff" font-size="10">Video A</text>
        <rect x="208" y="42" width="200" height="22" rx="4" fill="#8b6b1c"/><text x="285" y="57" fill="#fff" font-size="10">Video B</text>
        <rect x="26" y="68" width="130" height="16" rx="3" fill="#2c4476"/><rect x="158" y="68" width="250" height="16" rx="3" fill="${dim}"/>
        <text x="26" y="106" fill="${gold}" font-size="11" font-family="Inter">L-CUT (Audio of Scene A lingers into B)</text>
        <rect x="26" y="114" width="180" height="18" rx="4" fill="#1e3159"/><rect x="208" y="114" width="200" height="18" rx="4" fill="#8b6b1c"/>
        <rect x="26" y="134" width="250" height="6" rx="2" fill="#5e87d6"/><rect x="278" y="134" width="130" height="6" rx="2" fill="${dim}"/>
      </svg>`;

    case 'sound-layers':
      return `<svg viewBox="0 0 520 155" fill="none" role="img" aria-label="Cinema Sound Layers">
        <rect x="10" y="10" width="500" height="135" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        ${[
          ['DIALOGUE', 30, '#f5d87d', 'Clarity & emotional truth (center)'],
          ['AMBIENCE', 60, '#78a2f0', 'Room tone, rain, city, forest air'],
          ['FOLEY', 90, '#5cc48d', 'Footsteps, cloth, cup, keys'],
          ['SCORE / FX', 120, '#d48cff', 'Themes, sub-bass & dynamic silence']
        ].map(([lbl, y, c, desc]) => `
          <rect x="28" y="${y - 12}" width="110" height="22" rx="5" fill="rgba(255,255,255,0.06)" stroke="${c}"/>
          <text x="83" y="${y + 3}" text-anchor="middle" fill="${c}" font-size="10" font-weight="600" font-family="Inter">${lbl}</text>
          <rect x="150" y="${y - 7}" width="340" height="12" rx="4" fill="${c}" fill-opacity="0.22"/>
          <text x="160" y="${y + 3}" fill="#f1f1f1" font-size="10" font-family="Inter">${desc}</text>
        `).join('')}
      </svg>`;

    case 'navarasa':
      return `<svg viewBox="0 0 520 155" fill="none" role="img" aria-label="Navarasa Storytelling Flavours">
        <rect x="10" y="10" width="500" height="135" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        ${['Shringara (Love)', 'Hasya (Joy)', 'Karuna (Sorrow)', 'Raudra (Fury)', 'Veera (Heroism)', 'Bhayanaka (Fear)', 'Bibhatsa (Awe/Disgust)', 'Adbhuta (Wonder)', 'Shanta (Peace)'].map((r, i) => {
          const col = i % 3; const row = Math.floor(i / 3);
          const x = 30 + col * 158; const y = 26 + row * 38;
          return `<rect x="${x}" y="${y}" width="144" height="28" rx="14" fill="rgba(212,175,55,0.12)" stroke="${gold}" stroke-opacity="0.5"/>
          <text x="${x + 72}" y="${y + 18}" text-anchor="middle" fill="#f7f6f2" font-size="10.5" font-family="Inter">${r}</text>`;
        }).join('')}
      </svg>`;

    case 'story-screenplay':
      return `<svg viewBox="0 0 520 130" fill="none" role="img" aria-label="Story vs Screenplay Comparison">
        <rect x="10" y="10" width="500" height="110" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        <rect x="28" y="28" width="200" height="74" rx="10" fill="#101a32" stroke="${gold}" stroke-opacity="0.6"/>
        <text x="128" y="52" text-anchor="middle" fill="${gold}" font-size="11.5" font-weight="600" font-family="Inter">STORY (Emotion / What)</text>
        <text x="128" y="72" text-anchor="middle" fill="#d1d5e0" font-size="10" font-family="Inter">Internal conflict, theme &amp; arc</text>
        <text x="128" y="88" text-anchor="middle" fill="#8f98b0" font-size="9.5" font-family="Inter">"She longs to forgive him"</text>
        <path d="M236 65 H280" stroke="${gold}" stroke-width="2.4"/><polygon points="280,60 290,65 280,70" fill="${gold}"/>
        <rect x="292" y="28" width="200" height="74" rx="10" fill="#101a32" stroke="#5cc48d" stroke-opacity="0.7"/>
        <text x="392" y="52" text-anchor="middle" fill="#7be0a9" font-size="11.5" font-weight="600" font-family="Inter">SCREENPLAY (Image / How)</text>
        <text x="392" y="72" text-anchor="middle" fill="#d1d5e0" font-size="10" font-family="Inter">Seen &amp; heard actions on screen</text>
        <text x="392" y="88" text-anchor="middle" fill="#8f98b0" font-size="9.5" font-family="Inter">"Touches old drawing in silence"</text>
      </svg>`;

    case 'script-page':
      return `<svg viewBox="0 0 520 155" fill="none" role="img" aria-label="Screenplay Page Formatting">
        <rect x="10" y="10" width="500" height="135" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        <rect x="110" y="20" width="300" height="115" rx="6" fill="#0d1424" stroke="${gold}" stroke-opacity="0.5"/>
        <text x="130" y="42" fill="${gold}" font-size="10.5" font-family="monospace">INT. TEA SHOP - DUSK</text>
        <text x="130" y="60" fill="#d1d5e0" font-size="9.5" font-family="monospace">Rain beads on the glass pane. Two</text>
        <text x="130" y="73" fill="#d1d5e0" font-size="9.5" font-family="monospace">steel tumblers sit untouched.</text>
        <text x="230" y="95" fill="${gold}" font-size="10" font-family="monospace">MEERA</text>
        <text x="180" y="112" fill="#fff" font-size="9.5" font-family="monospace">"You knew before the train left."</text>
        <text x="422" y="42" fill="#8f98b0" font-size="9" font-family="Inter">← Slugline</text>
        <text x="422" y="65" fill="#8f98b0" font-size="9" font-family="Inter">← Action</text>
        <text x="422" y="95" fill="#8f98b0" font-size="9" font-family="Inter">← Character</text>
        <text x="422" y="112" fill="#8f98b0" font-size="9" font-family="Inter">← Dialogue</text>
      </svg>`;

    case 'character-arc':
      return `<svg viewBox="0 0 520 140" fill="none" role="img" aria-label="Character Arc Diagram">
        <rect x="10" y="10" width="500" height="120" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        ${[['FLAW / MASK', 28, '#8f98b0'], ['EXTERNAL WANT', 150, '#78a2f0'], ['CRISIS TEST', 272, '#e26d5a'], ['TRUE NEED', 394, gold]].map(([t, x, c], i) => `
          <rect x="${x}" y="44" width="102" height="52" rx="10" fill="#101a32" stroke="${c}" stroke-width="1.6"/>
          <text x="${x + 51}" y="74" text-anchor="middle" fill="${c}" font-size="9.5" font-weight="600" font-family="Inter">${t}</text>
          ${i < 3 ? `<path d="M${x + 104} 70 H${x + 120}" stroke="${gold}" stroke-width="2"/>` : ''}
        `).join('')}
        <text x="260" y="28" text-anchor="middle" fill="#d1d5e0" font-size="10.5" font-family="Inter">Emotional Transformation Arc (Act I → Act III)</text>
      </svg>`;

    case 'plant-payoff':
      return `<svg viewBox="0 0 520 130" fill="none" role="img" aria-label="Plant and Payoff Setup">
        <rect x="10" y="10" width="500" height="110" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        <circle cx="96" cy="66" r="28" fill="#101a32" stroke="${gold}" stroke-width="2"/>
        <text x="96" y="64" text-anchor="middle" fill="${gold}" font-size="10" font-weight="600">PLANT</text>
        <text x="96" y="77" text-anchor="middle" fill="#8f98b0" font-size="8.5">Act I Prop</text>
        <path d="M126 66 Q260 18 394 66" stroke="${gold}" stroke-width="2.2" stroke-dasharray="6 4"/>
        <text x="260" y="38" text-anchor="middle" fill="#d1d5e0" font-size="10">Subtle Callback / Reminder in Act II</text>
        <circle cx="424" cy="66" r="28" fill="rgba(245,216,125,0.18)" stroke="${gold}" stroke-width="2.4"/>
        <text x="424" y="64" text-anchor="middle" fill="${gold}" font-size="10" font-weight="700">PAYOFF</text>
        <text x="424" y="77" text-anchor="middle" fill="#fff" font-size="8.5">Climax Turn</text>
      </svg>`;

    case 'coverage-flow':
      return `<svg viewBox="0 0 520 125" fill="none" role="img" aria-label="Scene Coverage Flow">
        <rect x="10" y="10" width="500" height="105" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        ${[['MASTER', 26], ['TWO-SHOT', 124], ['OTS A/B', 222], ['CLOSE-UP', 320], ['INSERTS', 418]].map(([t, x], i) => `
          <rect x="${x}" y="42" width="76" height="40" rx="8" fill="${navy}" stroke="${gold}" stroke-opacity="0.75"/>
          <text x="${x + 38}" y="66" text-anchor="middle" fill="${gold}" font-size="9.5" font-weight="600">${t}</text>
          ${i < 4 ? `<path d="M${x + 78} 62 H${x + 96}" stroke="${gold}" stroke-width="1.8"/>` : ''}
        `).join('')}
        <text x="260" y="28" text-anchor="middle" fill="#d1d5e0" font-size="10.5">Standard Scene Coverage (Wide Geography → Emotional Intimacy)</text>
      </svg>`;

    case 'storyboard-grid':
      return `<svg viewBox="0 0 520 150" fill="none" role="img" aria-label="Storyboard Panel Grid">
        <rect x="10" y="10" width="500" height="130" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        ${[0, 1, 2].map((i) => {
          const x = 30 + i * 160;
          return `<rect x="${x}" y="26" width="140" height="80" rx="6" fill="#0e1629" stroke="${gold}" stroke-opacity="0.6"/>
          <circle cx="${x + 48 + i * 16}" cy="58" r="10" stroke="${gold}" stroke-width="1.6"/>
          <path d="M${x + 48 + i * 16} 68 V92" stroke="${gold}" stroke-width="1.6"/>
          <path d="M${x + 90} 44 H${x + 122}" stroke="#78a2f0" stroke-width="1.6"/><polygon points="${x + 122},40 ${x + 128},44 ${x + 122},48" fill="#78a2f0"/>
          <text x="${x + 70}" y="124" text-anchor="middle" fill="#d1d5e0" font-size="10">Shot ${i + 1}: ${i === 0 ? 'Wide' : i === 1 ? 'Dolly In' : 'Close-Up'}</text>`;
        }).join('')}
      </svg>`;

    case 'waveform-arc':
      return `<svg viewBox="0 0 520 130" fill="none" role="img" aria-label="Music Dynamic Arc">
        <rect x="10" y="10" width="500" height="110" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        ${Array.from({ length: 34 }, (_, i) => {
          const x = 32 + i * 13.5;
          const silence = i >= 20 && i <= 23;
          const h = silence ? 4 : Math.max(8, Math.round(14 + Math.sin(i * 0.35) * 18 + (i > 23 ? 28 : i * 1.1)));
          return `<rect x="${x}" y="${68 - h / 2}" width="6" height="${h}" rx="3" fill="${silence ? '#e26d5a' : gold}" fill-opacity="${silence ? 0.8 : 0.72}"/>`;
        }).join('')}
        <text x="298" y="108" fill="#ff9c8c" font-size="9.5" text-anchor="middle">SILENCE DROP</text>
        <text x="415" y="108" fill="${gold}" font-size="9.5" text-anchor="middle">THEME PAYOFF</text>
      </svg>`;

    case 'set-etiquette':
      return `<svg viewBox="0 0 520 120" fill="none" role="img" aria-label="On-Set Rolling Call Sequence">
        <rect x="10" y="10" width="500" height="100" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        ${[['QUIET', 24], ['ROLL SOUND', 112], ['ROLL CAM', 210], ['MARKER', 308], ['ACTION', 406]].map(([t, x], i) => `
          <rect x="${x}" y="40" width="${i === 1 ? 84 : 84}" height="40" rx="20" fill="${i === 4 ? 'rgba(245,216,125,0.22)' : navy}" stroke="${gold}"/>
          <text x="${x + 42}" y="64" text-anchor="middle" fill="${gold}" font-size="9.5" font-weight="600">${t}</text>
        `).join('')}
      </svg>`;

    case 'post-flow':
      return `<svg viewBox="0 0 520 120" fill="none" role="img" aria-label="Post Production Pipeline">
        <rect x="10" y="10" width="500" height="100" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        ${[['INGEST', 24], ['ASSEMBLY', 118], ['PIC LOCK', 212], ['MIX / DI', 306], ['MASTER DCP', 400]].map(([t, x], i) => `
          <rect x="${x}" y="40" width="84" height="40" rx="8" fill="${navy}" stroke="${i === 2 ? '#5cc48d' : gold}"/>
          <text x="${x + 42}" y="64" text-anchor="middle" fill="${i === 2 ? '#7be0a9' : gold}" font-size="9.5" font-weight="600">${t}</text>
          ${i < 4 ? `<path d="M${x + 86} 60 H${x + 92}" stroke="${gold}" stroke-width="1.8"/>` : ''}
        `).join('')}
      </svg>`;

    case 'distribution-map':
      return `<svg viewBox="0 0 520 130" fill="none" role="img" aria-label="Distribution Pathways">
        <rect x="10" y="10" width="500" height="110" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        <rect x="28" y="45" width="110" height="40" rx="20" fill="rgba(245,216,125,0.18)" stroke="${gold}"/>
        <text x="83" y="69" text-anchor="middle" fill="${gold}" font-size="10" font-weight="600">MASTER + EPK</text>
        ${[['FESTIVALS', 200, 24], ['THEATRICAL', 200, 56], ['OTT PLATFORMS', 200, 88], ['GLOBAL SALES', 355, 56]].map(([t, x, y]) => `
          <rect x="${x}" y="${y}" width="128" height="24" rx="12" fill="${navy}" stroke="${dim}"/>
          <text x="${x + 64}" y="${y + 15.5}" text-anchor="middle" fill="#f1f1f1" font-size="9.5">${t}</text>
        `).join('')}
        <path d="M138 65 H200 M328 68 H355" stroke="${gold}" stroke-width="1.5"/>
      </svg>`;

    default:
      return `<svg viewBox="0 0 520 110" fill="none" role="img" aria-label="Filmmaking Workflow">
        <rect x="10" y="10" width="500" height="90" rx="12" fill="#091020" stroke="${dim}" stroke-opacity="0.35"/>
        ${[['IDEA', 30], ['SCRIPT', 124], ['PREP', 218], ['SHOOT', 312], ['RELEASE', 406]].map(([t, x], idx) => `
          <rect x="${x}" y="36" width="76" height="38" rx="8" fill="${navy}" stroke="${gold}" stroke-opacity="0.8"/>
          <text x="${x + 38}" y="59" text-anchor="middle" fill="${gold}" font-size="10.5" font-weight="600" font-family="Inter">${t}</text>
          ${idx < 4 ? `<path d="M${x + 80} 55 H${x + 92}" stroke="${gold}" stroke-width="2"/>` : ''}
        `).join('')}
      </svg>`;
  }
};

// ---------------- INDUSTRIES ----------------
SD.renderIndustries = (groupFilter = 'all', selectedId = null) => {
  const catalog = SD.state.catalog;
  if (!catalog) return;

  const list = groupFilter === 'all'
    ? catalog.INDUSTRIES
    : catalog.INDUSTRIES.filter((i) => i.group === groupFilter);

  const grid = document.getElementById('industryGrid');
  grid.innerHTML = list.map((ind) => `
    <div class="card card-clickable ${selectedId === ind.id ? 'card-gold' : ''}" data-ind-id="${SD.escapeHtml(ind.id)}">
      <div class="flex-between">
        <span class="pill pill-gold">${SD.escapeHtml(ind.groupLabel)}</span>
        <span class="muted">${SD.escapeHtml(ind.language)}</span>
      </div>
      <h3 class="card-title">${SD.escapeHtml(ind.name)}</h3>
      <div class="muted mb-1">${SD.escapeHtml(ind.alias)} • ${SD.escapeHtml(ind.hub)}</div>
      <p class="card-text">${SD.escapeHtml(ind.tagline)}</p>
      <div class="flex-wrap mt-2">
        ${ind.genres.slice(0, 3).map((g) => `<span class="pill">${SD.escapeHtml(g)}</span>`).join('')}
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('[data-ind-id]').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-ind-id');
      SD.renderIndustryDetail(id);
      SD.renderIndustries(groupFilter, id);
      document.getElementById('industryDetailContainer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  if (selectedId) SD.renderIndustryDetail(selectedId);
};

SD.renderIndustryDetail = (id) => {
  const ind = SD.state.catalog.INDUSTRIES.find((x) => x.id === id);
  const box = document.getElementById('industryDetailContainer');
  if (!ind) { box.innerHTML = ''; return; }

  box.innerHTML = `
    <div class="detail-panel">
      <div class="flex-between">
        <div>
          <span class="pill pill-gold">${SD.escapeHtml(ind.groupLabel)}</span>
          <h3 class="section-title" style="font-size:2rem;margin:0.5rem 0 0.2rem;">${SD.escapeHtml(ind.name)} <span class="gold">(${SD.escapeHtml(ind.alias)})</span></h3>
          <p class="muted">Primary Hub: ${SD.escapeHtml(ind.hub)} • Primary Language: ${SD.escapeHtml(ind.language)}</p>
        </div>
        <button class="btn btn-gold" type="button" id="indUseInStudioBtn">Create Story in This Industry →</button>
      </div>
      <div class="detail-grid">
        <div class="detail-block"><h4>Introduction &amp; History</h4><p>${SD.escapeHtml(ind.history)}</p></div>
        <div class="detail-block"><h4>Popular Genres &amp; Traditions</h4><div class="flex-wrap mt-1">${ind.genres.map((g) => `<span class="pill pill-gold">${SD.escapeHtml(g)}</span>`).join('')}</div></div>
        <div class="detail-block"><h4>Filmmaking Techniques</h4><p>${SD.escapeHtml(ind.techniques)}</p></div>
        <div class="detail-block"><h4>Screenplay &amp; Dialogue Style</h4><p>${SD.escapeHtml(ind.screenplay)}</p></div>
        <div class="detail-block"><h4>Music &amp; Background Score</h4><p>${SD.escapeHtml(ind.music)}</p></div>
        <div class="detail-block"><h4>Cinematography &amp; Visuals</h4><p>${SD.escapeHtml(ind.cinematography)}</p></div>
        <div class="detail-block"><h4>Film Production Process</h4><p>${SD.escapeHtml(ind.production)}</p></div>
        <div class="detail-block"><h4>Career Opportunities</h4><div class="flex-wrap mt-1">${ind.careers.map((c) => `<span class="pill">${SD.escapeHtml(c)}</span>`).join('')}</div></div>
      </div>
      <div class="detail-block mt-2">
        <h4>Important Learning Resources</h4>
        <ul>${ind.resources.map((r) => `<li>${SD.escapeHtml(r)}</li>`).join('')}</ul>
      </div>
    </div>
  `;

  document.getElementById('indUseInStudioBtn')?.addEventListener('click', () => {
    const sel = document.getElementById('studioIndustry');
    if (sel) {
      const target = ind.name.replace(' Cinema', '').replace('Other Regional Indian', 'Hindi');
      Array.from(sel.options).forEach((o) => {
        if (o.value.toLowerCase().includes(ind.id.split('-')[0]) || o.value === target) sel.value = o.value;
      });
    }
    const langSel = document.getElementById('studioLanguage');
    if (langSel && Array.from(langSel.options).some((o) => o.value === ind.language)) {
      langSel.value = ind.language;
    }
    SD.navigate('studio');
  });
};

// ---------------- CREATIVE MODES (South & North) ----------------
SD.renderCreativeModes = () => {
  const c = SD.state.catalog;
  if (!c) return;
  const southItems = c.INDUSTRIES.filter((i) => i.group === 'south');
  const northItems = c.INDUSTRIES.filter((i) => i.group === 'north');

  const renderList = (arr) => arr.map((i) => `
    <div class="detail-block mb-1">
      <div class="flex-between">
        <strong>${SD.escapeHtml(i.name)} <span class="muted">(${SD.escapeHtml(i.alias)})</span></strong>
        <button class="btn btn-sm btn-ghost" type="button" data-pick-mode="${SD.escapeHtml(i.name.replace(' Cinema', ''))}">Use</button>
      </div>
      <p class="mt-1">${SD.escapeHtml(i.creativeProfile.strengths.join(' • '))}</p>
      <div class="muted mt-1">Great blends: ${SD.escapeHtml(i.creativeProfile.pairWith.join(', '))}</div>
    </div>
  `).join('');

  document.getElementById('southModeCards').innerHTML = renderList(southItems);
  document.getElementById('northModeCards').innerHTML = renderList(northItems);

  document.querySelectorAll('[data-pick-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-pick-mode');
      const sel = document.getElementById('blendPrimary');
      if (sel && Array.from(sel.options).some((o) => val.includes(o.value) || o.value.includes(val.split(' ')[0]))) {
        const match = Array.from(sel.options).find((o) => val.includes(o.value) || o.value.includes(val.split(' ')[0]));
        if (match) sel.value = match.value;
      }
      SD.toast(`${val} selected as primary creative mode.`, 'info');
    });
  });
};

// ---------------- HOLLYWOOD ----------------
SD.renderHollywood = () => {
  const c = SD.state.catalog;
  if (!c) return;
  document.getElementById('hollywoodGenreTags').innerHTML = c.HOLLYWOOD_GENRES
    .map((g) => `<span class="pill pill-gold" style="padding:0.42rem 0.9rem;font-size:0.82rem;">${SD.escapeHtml(g)}</span>`)
    .join('');

  document.getElementById('hollywoodConceptsGrid').innerHTML = c.HOLLYWOOD_CONCEPTS.map((item) => `
    <div class="card">
      <span class="pill pill-gold">${SD.escapeHtml(item.category)}</span>
      <h3 class="card-title">${SD.escapeHtml(item.title)}</h3>
      <p class="card-text">${SD.escapeHtml(item.summary)}</p>
      <div class="detail-block mt-2" style="padding:0.65rem 0.85rem;">
        <h4 style="margin-bottom:0.2rem;">Indian Cinema Bridge</h4>
        <p style="font-size:0.83rem;">${SD.escapeHtml(item.indianTip)}</p>
      </div>
    </div>
  `).join('');
};

// ---------------- ROADMAPS ----------------
SD.renderRoadmaps = (activeId = null) => {
  const c = SD.state.catalog;
  if (!c) return;
  const currentId = activeId || c.ROADMAPS[0].id;
  const tabsEl = document.getElementById('roadmapTabs');
  tabsEl.innerHTML = c.ROADMAPS.map((r) => `
    <button class="tab-btn ${r.id === currentId ? 'active' : ''}" data-roadmap-id="${SD.escapeHtml(r.id)}">${SD.escapeHtml(r.industry)}</button>
  `).join('');

  tabsEl.querySelectorAll('[data-roadmap-id]').forEach((btn) => {
    btn.addEventListener('click', () => SD.renderRoadmaps(btn.getAttribute('data-roadmap-id')));
  });

  const rm = c.ROADMAPS.find((r) => r.id === currentId) || c.ROADMAPS[0];
  document.getElementById('roadmapContent').innerHTML = `
    <div class="card card-gold mb-2">
      <div class="flex-between">
        <div>
          <h3 class="card-title" style="margin-top:0;">${SD.escapeHtml(rm.industry)}</h3>
          <span class="muted">Primary Hub: ${SD.escapeHtml(rm.region)}</span>
        </div>
        <span class="pill pill-gold">${rm.steps.length} Milestones</span>
      </div>
      <p class="muted mt-1">${SD.escapeHtml(rm.note)}</p>
    </div>
    <div class="timeline">
      ${rm.steps.map((s) => `
        <div class="timeline-step">
          <strong style="color:var(--gold-bright);font-size:0.98rem;">${SD.escapeHtml(s.title)}</strong>
          <p class="card-text mt-1">${SD.escapeHtml(s.detail)}</p>
        </div>
      `).join('')}
    </div>
  `;
};

// ---------------- REALITY SHOWS ----------------
SD.renderReality = () => {
  const c = SD.state.catalog;
  if (!c) return;
  document.getElementById('biggBossGrid').innerHTML = c.BIGG_BOSS_GUIDE.map((b) => `
    <div class="detail-block">
      <h4>${SD.escapeHtml(b.step)}</h4>
      <p>${SD.escapeHtml(b.detail)}</p>
    </div>
  `).join('');

  document.getElementById('realityGrid').innerHTML = c.REALITY_SHOWS.map((s) => `
    <div class="card">
      <span class="pill pill-gold">${SD.escapeHtml(s.languages)}</span>
      <h3 class="card-title">${SD.escapeHtml(s.name)}</h3>
      <p class="card-text">${SD.escapeHtml(s.format)}</p>
      <div class="detail-block mt-2" style="padding:0.75rem 0.9rem;">
        <h4>General Process</h4>
        <p style="font-size:0.84rem;">${SD.escapeHtml(s.process)}</p>
      </div>
      <p class="muted mt-1" style="font-size:0.8rem;">🔒 ${SD.escapeHtml(s.officialNote)}</p>
    </div>
  `).join('');
};

// ---------------- ANCHORING ----------------
SD.renderAnchoring = () => {
  const c = SD.state.catalog;
  if (!c) return;
  document.getElementById('anchoringTracksGrid').innerHTML = c.ANCHORING_TRACKS.map((t) => `
    <div class="card">
      <span class="pill pill-gold">Hosting Track</span>
      <h3 class="card-title">${SD.escapeHtml(t.title)}</h3>
      <p class="card-text">${SD.escapeHtml(t.focus)}</p>
    </div>
  `).join('');

  document.getElementById('anchoringSkillsGrid').innerHTML = c.ANCHORING_SKILLS.map((s, idx) => `
    <div class="detail-block">
      <h4>${idx + 1}. ${SD.escapeHtml(s.skill)}</h4>
      <p>${SD.escapeHtml(s.tip)}</p>
    </div>
  `).join('');
};

// ---------------- DEPARTMENTS ----------------
SD.renderDepartments = (cluster = 'All', query = '', selectedId = null) => {
  const c = SD.state.catalog;
  if (!c) return;
  const clusters = ['All', ...new Set(c.DEPARTMENTS.map((d) => d.cluster))];
  const tabsEl = document.getElementById('deptFilterTabs');
  tabsEl.innerHTML = clusters.map((cl) => `
    <button class="tab-btn ${cl === cluster ? 'active' : ''}" data-cluster="${SD.escapeHtml(cl)}">${SD.escapeHtml(cl)}</button>
  `).join('');
  tabsEl.querySelectorAll('[data-cluster]').forEach((btn) => {
    btn.addEventListener('click', () => SD.renderDepartments(btn.getAttribute('data-cluster'), document.getElementById('deptSearchInput').value));
  });

  const q = query.trim().toLowerCase();
  const filtered = c.DEPARTMENTS.filter((d) =>
    (cluster === 'All' || d.cluster === cluster)
    && (!q || `${d.name} ${d.summary} ${d.skills.join(' ')} ${d.tools.join(' ')}`.toLowerCase().includes(q))
  );

  const grid = document.getElementById('departmentsGrid');
  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1;">No departments match that filter.</div>';
    return;
  }

  grid.innerHTML = filtered.map((d) => `
    <div class="card card-clickable ${selectedId === d.id ? 'card-gold' : ''}" data-dept-id="${SD.escapeHtml(d.id)}">
      <span class="pill pill-gold">${SD.escapeHtml(d.cluster)}</span>
      <h3 class="card-title">${SD.escapeHtml(d.name)}</h3>
      <p class="card-text">${SD.escapeHtml(d.summary)}</p>
      <div class="flex-wrap mt-2">${d.skills.slice(0, 2).map((s) => `<span class="pill">${SD.escapeHtml(s)}</span>`).join('')}</div>
    </div>
  `).join('');

  grid.querySelectorAll('[data-dept-id]').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-dept-id');
      SD.renderDepartmentDetail(id);
      SD.renderDepartments(cluster, query, id);
      document.getElementById('departmentDetailContainer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
};

SD.renderDepartmentDetail = (id) => {
  const d = SD.state.catalog.DEPARTMENTS.find((x) => x.id === id);
  const box = document.getElementById('departmentDetailContainer');
  if (!d) { box.innerHTML = ''; return; }
  box.innerHTML = `
    <div class="detail-panel">
      <span class="pill pill-gold">${SD.escapeHtml(d.cluster)}</span>
      <h3 class="section-title" style="font-size:2rem;margin:0.5rem 0 0.3rem;">${SD.escapeHtml(d.name)}</h3>
      <p class="section-desc">${SD.escapeHtml(d.summary)}</p>
      <div class="detail-grid">
        <div class="detail-block"><h4>Key Responsibilities</h4><ul>${d.responsibilities.map((r) => `<li>${SD.escapeHtml(r)}</li>`).join('')}</ul></div>
        <div class="detail-block"><h4>Essential Skills</h4><div class="flex-wrap mt-1">${d.skills.map((s) => `<span class="pill pill-gold">${SD.escapeHtml(s)}</span>`).join('')}</div></div>
        <div class="detail-block"><h4>Industry Tools &amp; Software</h4><ul>${d.tools.map((t) => `<li>${SD.escapeHtml(t)}</li>`).join('')}</ul></div>
        <div class="detail-block"><h4>Learning Resources</h4><ul>${d.resources.map((r) => `<li>${SD.escapeHtml(r)}</li>`).join('')}</ul></div>
        <div class="detail-block"><h4>Beginner Starter Project</h4><p>${SD.escapeHtml(d.project)}</p></div>
        <div class="detail-block"><h4>Career Roadmap</h4><p style="color:var(--gold-bright);font-weight:500;">${SD.escapeHtml(d.roadmap)}</p></div>
      </div>
    </div>
  `;
};

// ---------------- EDUCATION ----------------
SD.renderEducation = (moduleFilter = 'All', selectedId = null) => {
  const c = SD.state.catalog;
  if (!c) return;
  const modules = ['All', ...new Set(c.LESSONS.map((l) => l.module))];
  const tabsEl = document.getElementById('eduModuleTabs');
  tabsEl.innerHTML = modules.map((m) => `
    <button class="tab-btn ${m === moduleFilter ? 'active' : ''}" data-mod="${SD.escapeHtml(m)}">${SD.escapeHtml(m)}</button>
  `).join('');
  tabsEl.querySelectorAll('[data-mod]').forEach((btn) => {
    btn.addEventListener('click', () => SD.renderEducation(btn.getAttribute('data-mod')));
  });

  const doneCount = c.LESSONS.filter((l) => SD.state.progressMap[l.id]).length;
  const pct = Math.round((doneCount / c.LESSONS.length) * 100);
  document.getElementById('eduProgressLabel').textContent = `${doneCount} of ${c.LESSONS.length} lessons completed`;
  document.getElementById('eduProgressPct').textContent = `${pct}%`;
  document.getElementById('eduProgressFill').style.width = `${pct}%`;

  const list = moduleFilter === 'All' ? c.LESSONS : c.LESSONS.filter((l) => l.module === moduleFilter);
  const grid = document.getElementById('lessonsGrid');
  grid.innerHTML = list.map((l) => {
    const done = Boolean(SD.state.progressMap[l.id]);
    return `
      <div class="card card-clickable ${selectedId === l.id ? 'card-gold' : ''}" data-lesson-id="${SD.escapeHtml(l.id)}">
        <div class="flex-between">
          <span class="pill pill-gold">${SD.escapeHtml(l.module)}</span>
          <span class="pill" style="${done ? 'background:var(--success-bg);color:var(--success);border-color:rgba(92,196,141,0.4);' : ''}">${done ? '✓ Completed' : SD.escapeHtml(l.duration)}</span>
        </div>
        <h3 class="card-title">${SD.escapeHtml(l.title)}</h3>
        <p class="card-text">${SD.escapeHtml(l.summary)}</p>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('[data-lesson-id]').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-lesson-id');
      SD.renderLessonDetail(id, moduleFilter);
      document.getElementById('lessonDetailContainer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
};

SD.renderLessonDetail = (id, moduleFilter = 'All') => {
  const l = SD.state.catalog.LESSONS.find((x) => x.id === id);
  const box = document.getElementById('lessonDetailContainer');
  if (!l) { box.innerHTML = ''; return; }
  const done = Boolean(SD.state.progressMap[l.id]);

  box.innerHTML = `
    <div class="detail-panel">
      <div class="flex-between">
        <div>
          <span class="pill pill-gold">${SD.escapeHtml(l.module)} • ${SD.escapeHtml(l.level)} • ${SD.escapeHtml(l.duration)}</span>
          <h3 class="section-title" style="font-size:1.9rem;margin:0.5rem 0 0.25rem;">${SD.escapeHtml(l.title)}</h3>
        </div>
        <button class="btn ${done ? 'btn-outline' : 'btn-gold'}" type="button" id="toggleLessonCompleteBtn">${done ? '✓ Completed (Undo)' : 'Mark Lesson Complete'}</button>
      </div>
      <p class="section-desc mt-1">${SD.escapeHtml(l.summary)}</p>
      <div class="diagram-box">${SD.renderDiagramSvg(l.diagram)}</div>
      <div class="detail-grid">
        <div class="detail-block"><h4>Practical Example</h4><p>${SD.escapeHtml(l.example)}</p></div>
        <div class="detail-block"><h4>Hands-On Exercise</h4><p>${SD.escapeHtml(l.exercise)}</p></div>
      </div>
      <div class="detail-block mt-2">
        <h4>Key Filmmaking Terminology</h4>
        <div class="flex-wrap mt-1">${l.terms.map((t) => `<span class="pill pill-gold">${SD.escapeHtml(t)}</span>`).join('')}</div>
      </div>
    </div>
  `;

  document.getElementById('toggleLessonCompleteBtn')?.addEventListener('click', async () => {
    const nextState = !SD.state.progressMap[l.id];
    SD.state.progressMap[l.id] = nextState;
    if (SD.state.user) {
      try {
        await SD.api('/api/progress/toggle', {
          method: 'POST',
          body: JSON.stringify({ item_key: l.id, category: 'lesson', completed: nextState })
        });
      } catch (err) {
        SD.toast(err.message, 'error');
      }
    } else {
      try { localStorage.setItem('sd_guest_progress', JSON.stringify(SD.state.progressMap)); } catch {}
    }
    SD.toast(nextState ? 'Lesson marked complete!' : 'Lesson marked incomplete.', 'success');
    SD.renderEducation(moduleFilter, l.id);
    SD.renderLessonDetail(l.id, moduleFilter);
  });
};

// ---------------- SAFETY ----------------
SD.renderSafety = () => {
  const c = SD.state.catalog;
  if (!c) return;
  document.getElementById('safetyCardsGrid').innerHTML = c.SAFETY_GUIDELINES.map((g, i) => `
    <div class="card">
      <span class="pill pill-gold">Rule ${i + 1}</span>
      <h3 class="card-title">${SD.escapeHtml(g.title)}</h3>
      <p class="card-text">${SD.escapeHtml(g.detail)}</p>
    </div>
  `).join('');

  document.getElementById('officialLinksGrid').innerHTML = c.OFFICIAL_INFO_LINKS.map((l) => `
    <div class="card">
      <span class="pill pill-gold">Official Reference</span>
      <h3 class="card-title" style="font-size:1rem;">${SD.escapeHtml(l.name)}</h3>
      <p class="muted mb-1">${SD.escapeHtml(l.note)}</p>
      <a class="btn btn-sm btn-outline" href="${SD.escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">Visit Official Site ↗</a>
    </div>
  `).join('');
};
