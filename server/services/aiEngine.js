const config = require('../config');

// ============================================================================
// STAR DIRECTOR — Secure AI Creative Engine
// Supports external AI provider (Gemini / OpenAI-compatible) configured via .env
// Falls back cleanly to a rich, original, industry-aware built-in engine.
// Never copies copyrighted scripts, dialogues or existing movies.
// ============================================================================

const INDUSTRY_FLAVOURS = {
  Telugu: {
    alias: 'Tollywood',
    tone: 'deep emotional family stakes, rhythmic visual highs and crowd-stirring interval turn',
    setting: 'a sunlit Godavari delta town intersecting with modern Hyderabad',
    music: 'dappu & flute leitmotif swelling into orchestral brass',
    camera: 'sweeping crane geography contrasted with heroic low-angle silence',
    titles: ['Agni Deepam', 'Velugu Daarulu', 'Matti Manasu', 'Nakshatra Rekha', 'Aakasha Baat', 'Pellichoopulu Kaadu — Kala', 'Surya Sandhya', 'Rakta Vaaradhi', 'Veyyi Gantalu', 'Thoorpu Gaali']
  },
  Tamil: {
    alias: 'Kollywood',
    tone: 'rooted social truth, razor-sharp investigative momentum and sound-driven tension',
    setting: 'a rain-washed coastal railway junction near Madurai and Chennai',
    music: 'spare percussive silence pierced by haunting folk vocals',
    camera: 'naturalistic handheld close-ups and neon-soaked monsoon streets',
    titles: ['Irul Nizhal', 'Kadal Vaasal', 'Maaya Kural', 'Pudhu Thadam', 'Vaanam Thiruppi', 'Nalliravu Kathai', 'Uyir Oosai', 'Thanimai Theevu', 'Kaatrai Thedi', 'Velicham Kodu']
  },
  Malayalam: {
    alias: 'Mollywood',
    tone: 'quiet human honesty, layered everyday characters and atmospheric subtext',
    setting: 'a misty hillside panchayat office and ferry ghat in central Kerala',
    music: 'rain on tin roofs, soft acoustic guitar and minimal piano',
    camera: 'patient window-lit frames with natural ensemble blocking',
    titles: ['Mazha Pootha Raathri', 'Oru Cheru Sandhya', 'Kaattile Veedu', 'Thirayilla Kadal', 'Nizhalukalude Paatha', 'Swargam Cheriya Oru Dooram', 'Puzhayoram', 'Kaanatha Kinavu', 'Maramulla Theruvu', 'Shabdam Illathe']
  },
  Kannada: {
    alias: 'Sandalwood',
    tone: 'earthy folklore texture, mythic visual rhythm and bold contemporary turns',
    setting: 'an ancient fog-covered Malnad coffee estate bordering bustling Bengaluru',
    music: 'deep Yakshagana-inspired drums fused with atmospheric strings',
    camera: 'firelight chiaroscuro, misty forest wide shots and sharp modern cuts',
    titles: ['Kaanada Kaadu', 'Bhoomi Nada', 'Nakshatra Hoovu', 'Kappu Deepa', 'Huliya Hejje', 'Neera Maatu', 'Gaali Geethe', 'Bele Mooda', 'Belakina Kere', 'Suryana Mane']
  },
  Hindi: {
    alias: 'Bollywood',
    tone: 'pan-Indian emotional universality, rich musical beats and heartland-to-metro resonance',
    setting: 'a lantern-lit Banaras printing press stretching toward high-rise Mumbai',
    music: 'Sufi-infused melodies paired with sleek contemporary underscore',
    camera: 'golden-hour anamorphic vistas and intimate tungsten interiors',
    titles: ['Khamosh Taare', 'Ret Ka Samandar', 'Aakhiri Raasta Ghar', 'Parchhayi Ki Awaaz', 'Dhundh Ke Paar', 'Siyah Roshni', 'Chaukhat', 'Musafir Naama', 'Waqt Ki Girah', 'Be-Naam Dastak']
  },
  Punjabi: {
    alias: 'Pollywood',
    tone: 'warm ensemble humor, generous family heart and spirited cultural pride',
    setting: 'a lively courtyard home in Ludhiana bridged with a chilly London bakery',
    music: 'bright dhol-tumbi grooves softening into acoustic nostalgia',
    camera: 'sun-drenched mustard horizons and brisk comic reaction framing',
    titles: ['Chann Di Chhaanh', 'Hasde Pind', 'Dil Da Sikka', 'Sohni Shararat', 'Apna Chulha', 'Galiyaan Di Mehak', 'Raunak Bazaar', 'Chitta Akash', 'Mithi Ghalti', 'Pind Ton Paar']
  },
  Marathi: {
    alias: 'Marathi Cinema',
    tone: 'sharp literary honesty, moral courage and grounded stage-honed performances',
    setting: 'an aging Pune bookshop facing redevelopment beside the Mutha riverbank',
    music: 'delicate harmonium notes and restrained acoustic strings',
    camera: 'honest architectural framing and steady close-ups on silent choices',
    titles: ['Paausala', 'Shevatche Paan', 'Saavaliche Ghar', 'Oli Maati', 'Chaukhaticha Diwa', 'Nava Pravas', 'Shantatecha Awaaz', 'Kshanbhar', 'Akhercha Shwas', 'Gavatle Akash']
  },
  Bengali: {
    alias: 'Tollywood (Kolkata)',
    tone: 'poetic humanism, subtle deductive wit and architectural chiaroscuro',
    setting: 'a crumbling North Kolkata clocktower lane during autumn monsoon',
    music: 'solo esraj/cello phrases drifting over distant tram bells',
    camera: 'painterly shadows, monsoon puddle reflections and symmetrical frames',
    titles: ['Meghla Ghori', 'Shesh Chithi', 'Chhayapath', 'Alor Kinar', 'Nistabdha Goli', 'Rater Jora', 'Smritir Nodir Pare', 'Dui Janala', 'Shunyo Station', 'Kagojer Nouka']
  },
  Hollywood: {
    alias: 'Global Cinema',
    tone: 'high-concept clarity, visual rules-based world-building and relentless Act escalation',
    setting: 'a subterranean tidal observatory and orbital relay station in 2049',
    music: 'hybrid analog-synth pulse intersecting with solo brass motifs',
    camera: 'anamorphic negative space, motivated practical beams and seamless pre-vis',
    titles: ['Glass Meridian', 'Zero Horizon', 'The Quiet Signal', 'Echoes of Salt', 'Last Light Protocol', 'Hollow Compass', 'Paper Satellites', 'Nightward', 'Fracture Line', 'Stillwater Orbit']
  },
  International: {
    alias: 'World Cinema',
    tone: 'humanist visual minimalism, controlled silence and unforgettable poetic metaphor',
    setting: 'a windswept ferry town connecting two border communities at dusk',
    music: 'raw diegetic ambient sound with rare delicate piano notes',
    camera: 'long unbroken observational takes using available twilight',
    titles: ['Border of Rain', 'Borrowed Hours', 'The Cedar Bench', 'Salt & Lanterns', 'Two Trains North', 'Quiet Harbour', 'Ashes of Noon', 'The Open Ferry', 'Winter Window', 'White Chalk']
  }
};

const LANGUAGE_SNIPPETS = {
  Telugu: {
    lineA: 'Manam entha dooram vellinaa, nijam manalni vodili velladu.',
    lineB: 'Bayapadadam thappu kaadu… kaani aa bayam mana kathani rayadam thappu.',
    lineC: 'Oka chinnadi nijam, pedda samudranni kuda aagela cheyagaladu.',
    note: 'Transliterated Telugu dialogue (ready to convert to తెలుగు script in edits).'
  },
  Tamil: {
    lineA: 'Nijam solluradhu kashtam dhaan… aana adha maraikiradhu adha vida bhaaram.',
    lineB: 'Indha ooru marakkalaam, aana indha mannu ellathayum nyaabagam vechirukku.',
    lineC: 'Oru naal pesama irundhaa podhum, ella unmaiyum veliye vandhudum.',
    note: 'Transliterated Tamil dialogue (ready to convert to தமிழ் script).'
  },
  Malayalam: {
    lineA: 'Chila satyangal parayanalla… kelkkanulla kshamatha venam.',
    lineB: 'Mazha thormaalum, mannil aa adayaalam avide thanne undaakum.',
    lineC: 'Nammal aaraanu ennu nammude maunam parayum.',
    note: 'Transliterated Malayalam dialogue (ready to convert to മലയാളം script).'
  },
  Kannada: {
    lineA: 'Sathya keluvavaru kadime… aadre adakke shakthi jaasthi.',
    lineB: 'Katthalige hedarbeda, ondu chikka deepa saaku daari kaanoke.',
    lineC: 'Heege mugiyolla ee kathe… ivaginda shuru.',
    note: 'Transliterated Kannada dialogue (ready to convert to ಕನ್ನಡ script).'
  },
  Hindi: {
    lineA: 'Kuch raaste naqshe mein nahi hote… unhein himmat se banana padta hai.',
    lineB: 'Khamoshi hamesha kamzori nahi hoti, kabhi kabhi wahi sabse bada jawaab hoti hai.',
    lineC: 'Hum bhaag nahi rahe… hum apna waqt dhoondh rahe hain.',
    note: 'Transliterated Hindi dialogue (ready to convert to देवनागरी script).'
  },
  Punjabi: {
    lineA: 'Dil saaf hove te vaddiyan diwaaran vi chhotiyan lagdiyaan ne.',
    lineB: 'Rasta okha zaroor ae, par hausle naal sab sukhalla ho janda ae.',
    lineC: 'Galti sab ton hundi ae, maafi dene wala hi wadda hunda ae.',
    note: 'Transliterated Punjabi dialogue.'
  },
  Marathi: {
    lineA: 'Satya bolayla dhairyach lagta… paan te sangitlyavar manaala shanti milte.',
    lineB: 'Kaahi goshti vel alyavarach kaltat, aadhi fakt sabar lagto.',
    lineC: 'Aapan harlo naahi… aapan nava marga shodhla.',
    note: 'Transliterated Marathi dialogue.'
  },
  Bengali: {
    lineA: 'Kichu kotha bolte hoy na… chokher bhasha-i shob bole dey.',
    lineB: 'Andhokar joto gobhir hok, ekta alo shob badle dite pare.',
    lineC: 'Amra shesh dekhchi na… amra nutun shuru dekhte jacchi.',
    note: 'Transliterated Bengali dialogue.'
  },
  English: {
    lineA: 'We don’t break because the truth is heavy—we break because we keep carrying it alone.',
    lineB: 'Every map stops where courage starts.',
    lineC: 'Silence isn’t empty in this room. It’s the only witness left.',
    note: 'Original English cinematic dialogue.'
  }
};

function pick(arr, seedOffset = 0) {
  const idx = Math.abs(Math.floor(Math.random() * arr.length + seedOffset)) % arr.length;
  return arr[idx];
}

function getProfile(industry) {
  if (!industry) return INDUSTRY_FLAVOURS.Telugu;
  const key = Object.keys(INDUSTRY_FLAVOURS).find(
    (k) => k.toLowerCase() === String(industry).trim().toLowerCase()
      || String(industry).toLowerCase().includes(k.toLowerCase())
  );
  return INDUSTRY_FLAVOURS[key] || INDUSTRY_FLAVOURS.Telugu;
}

function getLang(lang) {
  const key = Object.keys(LANGUAGE_SNIPPETS).find(
    (k) => k.toLowerCase() === String(lang || 'English').trim().toLowerCase()
  );
  return LANGUAGE_SNIPPETS[key] || LANGUAGE_SNIPPETS.English;
}

function buildBuiltinOutput(toolType, params) {
  const industry = params.industry || 'Telugu';
  const secondaryIndustry = params.secondaryIndustry || '';
  const language = params.language || 'English';
  const genre = params.genre || params.flavour || 'Emotional family drama';
  const scale = params.scale || 'Medium-budget feature film';
  const audience = params.audience || 'Universal theatrical & OTT audience';
  const movieType = params.movieType || 'Original Theatrical Feature';
  const desc = (params.description || '').trim();
  const profile = getProfile(industry);
  const secProfile = secondaryIndustry ? getProfile(secondaryIndustry) : null;
  const langPack = getLang(language);

  const roles = [
    'a stubborn municipal cartographer',
    'a quiet night-shift sound archivist',
    'a young lighthouse technician',
    'a retired railway stationmaster’s granddaughter',
    'a struggling folk percussionist',
    'an ethical forensic accountant',
    'a small-town astronomy teacher',
    'a fierce coastal boatbuilder',
    'an idealistic documentary editor',
    'a pragmatic ambulance dispatcher'
  ];
  const catalysts = [
    'uncovers a 22-year-old coded audio tape buried inside a torn ledger',
    'must protect an entire neighborhood’s water rights during a 48-hour blackout',
    'receives an unaddressed envelope containing photographs from a vanished bridge',
    'discovers their estranged sibling is the sole witness to a silent cover-up',
    'stumbles onto an inexplicable signal repeating the rhythm of their childhood lullaby',
    'is given seven days to save a historic studio before its memories disappear forever',
    'has to escort a reluctant rival across monsoon-flooded hills before dawn',
    'learns an ancestor’s promise is quietly binding two rival families together'
  ];
  const twists = [
    'the person financing the search is secretly erasing the final piece of proof',
    'the "missing" witness never left—they changed identity to protect the protagonist’s family',
    'the timeline everyone trusts is shifted by exactly one unforgettable night',
    'the object everyone fights over holds zero monetary value, only a forged confession',
    'the antagonist and hero are trying to prevent the exact same tragedy from opposite sides',
    'the protagonist’s earliest memory of the event was told to them backwards'
  ];
  const protagonist = pick(roles);
  const catalyst = pick(catalysts);
  const twist = pick(twists);
  const subjectHint = desc ? `Core spark from your brief: "${desc.slice(0, 180)}"` : `Original concept set in ${profile.setting}.`;
  const blendLine = secProfile
    ? `\n**Cross-Industry Blend:** ${industry} (${profile.tone}) × ${secondaryIndustry} (${secProfile.tone}).`
    : '';

  const seed = Math.floor(Math.random() * 1000);
  const suggestedTitle = `${pick(profile.titles, seed)}${secProfile ? ` — ${pick(secProfile.titles, seed + 3).split(' ')[0]}` : ''}`;

  switch (toolType) {
    case 'movie_title': {
      const titles = new Set();
      for (let i = 0; i < 6; i++) titles.add(pick(profile.titles, seed + i * 2));
      const list = Array.from(titles).slice(0, 6);
      return [
        `### Original Title Slate — ${industry} • ${genre}`,
        `**Language:** ${language} | **Scale:** ${scale} | **Audience:** ${audience}${blendLine}`,
        subjectHint,
        '',
        ...list.map((t, i) => `${i + 1}. **${t}** — _${i % 2 === 0 ? 'Poetic emotional resonance with clean poster appeal' : 'Punchy theatrical recall ideal for teaser & OTT thumbnails'}._`),
        `7. **Echoes of ${profile.alias.split(' ')[0]} Rain** — _Working international festival title option._`,
        '',
        `**Tagline Options:**`,
        `- "Some truths refuse to stay silent."`,
        `- "One night. Two worlds. Zero second chances."`,
        `- "Crafted in ${language}, felt everywhere."`
      ].join('\n');
    }

    case 'climax': {
      return [
        `### Climax Blueprint — ${industry} • ${genre}`,
        `**Scale:** ${scale} | **Language:** ${language}${blendLine}`,
        subjectHint,
        '',
        `**1. Pre-Climax Low Point (All Seems Lost)**`,
        `Inside ${profile.setting}, ${protagonist} loses the only physical evidence they relied on. Public trust collapses and every ally steps back.`,
        '',
        `**2. The Moral Reversal**`,
        `Instead of fighting on the antagonist’s terms, the protagonist remembers a tiny detail planted in Act I: ${twist}. They realize victory demands emotional sacrifice, not just force.`,
        '',
        `**3. Visual & Sonic Design**`,
        `- **Camera:** ${profile.camera}.`,
        `- **Music & Sound:** ${profile.music}, dropping to 6 full seconds of stunned silence right before the final choice.`,
        '',
        `**4. Final Payoff Image**`,
        `A quiet, unforgettable closing frame mirrors the opening image—proving the world hasn’t just survived, the protagonist’s inner heart has transformed.`
      ].join('\n');
    }

    case 'dialogue': {
      return [
        `### Original Dialogue Scene — ${language} (${industry})`,
        `**Flavour:** ${genre} | **Tone:** Subtext-driven, original, performance-ready${blendLine}`,
        subjectHint,
        '',
        `**INT. QUIET COURTYARD / CORRIDOR — DUSK**`,
        `_Two characters stand across a single table holding an unopened envelope._`,
        '',
        `**PROTAGONIST** *(steady, quiet)*`,
        `"${langPack.lineA}"`,
        '',
        `**CONFIDANT** *(looking past the window, half-smile)*`,
        `"${langPack.lineB}"`,
        '',
        `**PROTAGONIST** *(steps forward, pauses)*`,
        `"${langPack.lineC}"`,
        '',
        `_Beat. Distant ambient sound swells, then settles. Cut on eyes._`,
        '',
        `> _Note:_ ${langPack.note}`
      ].join('\n');
    }

    case 'screenplay': {
      return [
        `### Formatted Opening Sequence (Draft Blueprint)`,
        `**Title Concept:** ${suggestedTitle} | **Industry:** ${industry} | **Format:** ${scale}${blendLine}`,
        subjectHint,
        '',
        '```text',
        'FADE IN:',
        '',
        `EXT. ${profile.setting.toUpperCase()} - DUSK`,
        '',
        'Rain drifts sideways across warm tungsten streetlamps. The',
        'rhythm of the evening stalls when a single brass whistle cuts',
        'through the traffic.',
        '',
        `MEERA (28), ${protagonist}, pauses beneath a shuttered awning.`,
        'She clutches a damp cloth folder—edges frayed, corners taped.',
        '',
        'INT. BACK ROOM - MOMENTS LATER',
        '',
        'A ceiling fan clicks irregularly. On the wooden desk: a',
        'cracked wristwatch frozen at 11:42 and a cassette recorder.',
        '',
        'Meera presses PLAY. Static. Then a calm, familiar voice:',
        '',
        '                    VOICE (V.O.)',
        `          "${langPack.lineA}"`,
        '',
        'Meera’s hand freezes over the STOP button. Behind her, the',
        'alleyway light dims as someone steps across the doorway.',
        '',
        '                                              CUT TO:',
        '                                              TITLE CARD',
        '```',
        '',
        `**Craft Tip:** Keep action lines present-tense and under 4 lines per block so actors and DOPs can read mood instantly.`
      ].join('\n');
    }

    case 'character': {
      return [
        `### Character Bible Profile — ${industry} • ${genre}`,
        `**Language:** ${language} | **Scale:** ${scale}${blendLine}`,
        subjectHint,
        '',
        `**PROTAGONIST — ARJUN / ANANYA (Adaptable Name)**`,
        `- **Archetype:** ${protagonist}`,
        `- **External WANT:** To uncover the truth behind the mystery before dawn closes the window.`,
        `- **Internal NEED:** To forgive their own past mistake and let trusted people help.`,
        `- **Core Wound / Ghost:** Once stayed silent to keep peace, and lost someone dear because of it.`,
        `- **Signature Habit:** Winds a broken wristwatch whenever nervous; listens twice before speaking.`,
        `- **Dialogue Voice:** Economical, observant, flashes of dry warmth under pressure.`,
        `- **Arc Summary:** Moves from guarded self-reliance → painful honesty → quiet moral leadership.`,
        '',
        `**ANTAGONIST / MIRROR FORCE — VIKRAM / KAVYA**`,
        `- **Motivation:** Believes controlling the narrative protects their community from chaos.`,
        `- **Strength:** Never shouts; wins arguments with calm logic and real social empathy.`,
        `- **Blind Spot:** Underestimates ordinary people’s loyalty to small truths.`
      ].join('\n');
    }

    case 'plot_twist': {
      return [
        `### Original Plot Twist Lab — ${industry} • ${genre}`,
        `**Scale:** ${scale} | **Audience:** ${audience}${blendLine}`,
        subjectHint,
        '',
        `**Twist A (Structural Midpoint / Interval Turn):**`,
        `Just when the protagonist celebrates solving Phase 1, we reveal that **${twist}**. Every clue in Act I now reads completely differently on rewatch.`,
        '',
        `**Twist B (Emotional Betrayal with Empathy):**`,
        `A loyal mentor tampered with the key letter—not for greed, but to shield the hero from a truth they weren’t strong enough to carry ten years ago.`,
        '',
        `**Twist C (Visual / Time-Line Reversal):**`,
        `Two parallel scenes believed to happen simultaneously are revealed via a single background prop (a torn festival banner) to be separated by three years.`,
        '',
        `**Fair-Play Rule:** Plant at least **two subtle visual clues** in Act I so the audience gasps "Of course!" instead of feeling cheated.`
      ].join('\n');
    }

    case 'scene': {
      return [
        `### Complete Scene Breakdown — ${industry} • ${genre}`,
        `**Setting:** ${profile.setting} | **Language:** ${language}${blendLine}`,
        subjectHint,
        '',
        `- **Scene Goal:** Reveal tension between duty and affection without stating it out loud.`,
        `- **Opening Beat:** Establish environment with sound first—distant bustle, ticking fan, rain on glass.`,
        `- **Escalation:** Both characters discuss a trivial topic (a misplaced key or tea cup) while their eye-lines circle the real conflict.`,
        `- **Turning Beat:** One honest line lands: _"${langPack.lineB}"_`,
        `- **Camera Strategy:** Open on wide two-shot to show emotional distance → tighten to alternating OTS → hold uncut Close-Up on listener’s eyes.`,
        `- **Ending Button:** One character leaves the key on the table and walks out of focus. Hold frame for 3 silent seconds.`
      ].join('\n');
    }

    case 'concept': {
      return [
        `### Full Movie Concept Pitch Deck — "${suggestedTitle}"`,
        `**Industry:** ${industry} (${profile.alias}) | **Language:** ${language} | **Genre:** ${genre} | **Scale:** ${scale} | **Format:** ${movieType}${blendLine}`,
        '',
        `**Logline:**`,
        `When ${protagonist} ${catalyst}, they must confront buried family truths inside ${profile.setting} before a relentless deadline reshapes everyone they love.`,
        '',
        `**Why It Works For ${audience}:**`,
        `Delivers ${profile.tone} while maintaining universal human clarity suitable for both theatrical audiences and global streaming discovery.`,
        '',
        `**Act Architecture:**`,
        `- **Act I (Setup):** Ordinary life, intimate emotional promise, inciting shock.`,
        `- **Act II / Interval Turn:** Stakes widen from personal to communal; ${twist}.`,
        `- **Act III (Climax):** Sacrifice-driven choice, restrained visual climax, lingering final image.`,
        '',
        `**Visual & Sound Signature:**`,
        `- **Camera:** ${profile.camera}`,
        `- **Score:** ${profile.music}`,
        '',
        `**Production Note:** Adaptable to ${scale} by adjusting exterior crowd scenes vs. chamber interiors without losing the emotional spine.`
      ].join('\n');
    }

    case 'flavour_blend': {
      const secondName = secondaryIndustry || 'Malayalam';
      const p2 = getProfile(secondName);
      return [
        `### Cinema Flavour Blend — ${industry} × ${secondName}`,
        `**Story Flavour:** ${genre} | **Scale:** ${scale} | **Language:** ${language}`,
        subjectHint,
        '',
        `**Working Title:** *${suggestedTitle}*`,
        '',
        `**Creative DNA Fusion:**`,
        `- **From ${industry} (${profile.alias}):** ${profile.tone}.`,
        `- **From ${secondName} (${p2.alias}):** ${p2.tone}.`,
        '',
        `**Original Blended Premise:**`,
        `Set across ${profile.setting}, ${protagonist} ${catalyst}. The premise carries the emotional scale of ${industry} cinema while grounding performances, silence and mystery clues in the disciplined craft of ${secondName} storytelling.`,
        '',
        `**Key Signature Sequence:**`,
        `A silent, single-location tension scene framed with ${p2.camera}, erupting into an interval reveal propelled by ${profile.music}.`,
        '',
        `**Suggested Twists:** ${twist}.`,
        `**Budget Guidance (${scale}):** Prioritize location authenticity, rehearsed performances and layered sound design over unnecessary CG spectacle.`
      ].join('\n');
    }

    case 'anchor_script': {
      const anchorFormat = params.anchorFormat || 'Entertainment Show Host';
      const topic = desc || 'celebrating new independent filmmakers and artists';
      return [
        `### Original Anchoring & Hosting Pack — ${anchorFormat}`,
        `**Language:** ${language} | **Topic:** ${topic}`,
        '',
        `**1. High-Energy Show Opening (20–25 sec)**`,
        `*"Namaste, Vanakkam, Hello and a very warm welcome! Tonight isn’t just about lights and cameras—it’s about the dreamers who turn quiet notebooks into unforgettable cinema. Today we’re diving straight into ${topic}. Stay right here!"*`,
        '',
        `**2. Native-Flavour Line (${language})**`,
        `*"${langPack.lineB}"*`,
        '',
        `**3. Five Strong Interview Questions**`,
        `1. Take us back to the exact day you decided to trust your creative voice over the safe path.`,
        `2. What is one mistake on your very first project that secretly shaped your craft today?`,
        `3. When nerves hit five seconds before "Action" or "Live", what anchors you?`,
        `4. Which unsung technician or mentor changed how you look at storytelling?`,
        `5. If a 19-year-old newcomer from a small town is watching right now, what is Step One tomorrow morning?`,
        '',
        `**4. Voice & Delivery Exercise (3-Minute Drill)**`,
        `- Read the opening **slowly** with deliberate 1.5-second pauses after commas.`,
        `- Read it again **smiling** so vocal warmth pops through the microphone.`,
        `- Finish by improvising a 30-second wrap-up WITHOUT reading your notes.`
      ].join('\n');
    }

    case 'story_idea':
    default: {
      return [
        `### Original Story Idea — "${suggestedTitle}"`,
        `**Industry:** ${industry} (${profile.alias}) | **Language:** ${language} | **Flavour:** ${genre} | **Scale:** ${scale} | **Audience:** ${audience}${blendLine}`,
        subjectHint,
        '',
        `**Logline:**`,
        `${protagonist.charAt(0).toUpperCase() + protagonist.slice(1)} ${catalyst}—only to discover that ${twist}.`,
        '',
        `**Core Emotional Hook:**`,
        `Explores the universal clash between protecting the people you love and speaking an inconvenient truth inside ${profile.setting}.`,
        '',
        `**Three-Beat Story Arc:**`,
        `- **Setup:** Quietly establish the protagonist’s routine, unspoken guilt and prized keepsake.`,
        `- **Escalation / Interval:** A sudden discovery turns neighbors into suspects and raises a ticking clock.`,
        `- **Resolution:** A restrained, courageous climax shaped by ${profile.tone}.`,
        '',
        `**Visual & Sound Mood:**`,
        `${profile.camera} paired with ${profile.music}.`,
        '',
        `> _Originality Note:_ 100% original premise synthesized to inspire your unique screenplay—never copied from existing films.`
      ].join('\n');
    }
  }
}

async function callExternalAI(systemPrompt, userPrompt) {
  const { provider, apiKey, model, openaiBaseUrl } = config.ai;
  if (!apiKey || provider === 'builtin') return null;

  try {
    if (provider === 'gemini') {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model || 'gemini-2.0-flash')}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: { temperature: 0.85, maxOutputTokens: 1200 }
        })
      });
      if (!response.ok) return null;
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('\n');
      return text || null;
    }

    if (provider === 'openai') {
      const response = await fetch(`${openaiBaseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: model || 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.85,
          max_tokens: 1200
        })
      });
      if (!response.ok) return null;
      const data = await response.json();
      return data?.choices?.[0]?.message?.content || null;
    }
  } catch (err) {
    console.warn('[AI ENGINE] External provider unavailable, using built-in studio engine:', err.message);
  }
  return null;
}

async function generateCreative(toolType, params) {
  const systemPrompt = `You are STAR DIRECTOR, India's premier original filmmaking and entertainment creative assistant covering North Indian, South Indian, Hollywood and World Cinema. Always generate 100% original ideas, characters, titles, scenes and scripts. Never copy copyrighted movie stories, dialogues or scripts. Never invent casting calls, auditions or guaranteed industry entry. Format clearly with clean markdown headings and bullet points.`;

  const userPrompt = `Tool: ${toolType}
Cinema Industry: ${params.industry || 'Telugu'}
Secondary Blend Industry: ${params.secondaryIndustry || 'None'}
Language: ${params.language || 'English'}
Genre / Story Flavour: ${params.genre || params.flavour || 'Emotional family drama'}
Budget / Scale: ${params.scale || 'Medium-budget feature film'}
Movie Type: ${params.movieType || 'Feature Film'}
Target Audience: ${params.audience || 'Universal'}
Project Brief / Description: ${params.description || 'Create an original, emotionally gripping, fresh concept.'}`;

  const external = await callExternalAI(systemPrompt, userPrompt);
  if (external) {
    return { output: external, provider: config.ai.provider };
  }
  return { output: buildBuiltinOutput(toolType, params), provider: 'builtin' };
}

function buildCareerAssistantReply(question) {
  const q = String(question || '').toLowerCase();

  if (q.includes('bigg boss') || q.includes('reality')) {
    return [
      `### Reality Show & Bigg Boss Preparation Guide`,
      `1. **Track Official Channels Only:** Apply strictly through the official broadcaster/OTT platform announcement for the current season and language. Ignore third-party "paid slot" offers.`,
      `2. **Record a Genuine 60–90s Intro:** Natural light, steady frame, clear voice. Share who you really are—values, quirks, humor and life perspective—without acting.`,
      `3. **Build Communication Resilience:** Practice active listening, calm disagreement and articulating opinions clearly under pressure.`,
      `4. **Review Agreements Carefully:** Understand shoot duration, rules, confidentiality and conduct expectations before signing.`,
      `> _Safety note:_ No website or agent can guarantee reality-show selection.`
    ].join('\n');
  }

  if (q.includes('anchor') || q.includes('host') || q.includes('rj') || q.includes('present')) {
    return [
      `### Anchoring & Hosting Step-by-Step Path`,
      `1. **Daily 10-Min Voice Drill:** Practice diction, breath control, pacing pauses and warm eye contact with the camera lens.`,
      `2. **Build a 90-Second Demo Reel:** Include a punchy intro hook (10s), energetic hosting clip (25s), short interview moment (35s) and calm wrap-up (20s).`,
      `3. **Practice Languages Cleanly:** Master your primary regional language (Telugu/Tamil/Malayalam/Kannada/Hindi) plus clear conversational English.`,
      `4. **Start Real Live Reps:** Host college events, local podcasts, YouTube interviews and community stages to build spontaneous confidence.`,
      `5. **Use the Anchoring Script AI** inside the Anchoring section to generate intros, interview questions and practice drills.`
    ].join('\n');
  }

  if (q.includes('actor') || q.includes('acting') || q.includes('audition') || q.includes('casting')) {
    return [
      `### Practical Path for Aspiring Actors`,
      `1. **Train Daily on Craft:** Work on listening, subtext, diction and subtle on-camera truth via theatre or credible acting workshops.`,
      `2. **Prepare Your Essential Kit:** 3 clean natural-light photos, a 30s slate intro and 2 contrasting 60s self-tapes (drama + comedy/intensity).`,
      `3. **Target Legitimate Sources:** Verify casting directors through official production pages and established agencies only. **Never pay upfront registration fees for roles.**`,
      `4. **Create Opportunities:** Collaborate on quality student/indie short films to build real reel footage.`
    ].join('\n');
  }

  if (q.includes('dop') || q.includes('cinematograph') || q.includes('camera') || q.includes('light')) {
    return [
      `### Cinematography & DOP Roadmap`,
      `1. **Master Light Before Cameras:** Study Key, Fill, Rim light, color temperature and shadow emotion—even using one window or desk lamp.`,
      `2. **Shoot a 60s Visual Mood Reel:** Tell a small story purely through framing, lens choices and light progression (no dialogue).`,
      `3. **Learn On-Set Discipline:** Volunteer or assist on short films as Camera Assistant (2nd AC/1st AC) or Lighting Assistant to earn trust.`,
      `4. **Build Lighting Diagrams:** Document overhead floor plans and color scripts in your portfolio.`
    ].join('\n');
  }

  if (q.includes('hollywood') || q.includes('sci-fi') || q.includes('world-building') || q.includes('international')) {
    return [
      `### Blending Indian Cinema Heart With Hollywood Craft`,
      `1. **Anchor High-Concept In Human Stakes:** Pair futuristic, thriller or fantasy worlds with deep Indian family/emotional dilemmas.`,
      `2. **Master Structure & Visual Economy:** Combine 3-act/sequence escalation with intentional world-building rules and dynamic sound design.`,
      `3. **Study Pre-Vis & Discipline:** Storyboard key sequences, build color scripts and track budgets smartly.`,
      `4. **Try It Now:** Open the **Hollywood Inspiration Studio** or **Cinema Flavour Generator** to fuse Indian industries with Hollywood techniques.`
    ].join('\n');
  }

  if (q.includes('writer') || q.includes('script') || q.includes('screenplay') || q.includes('story')) {
    return [
      `### Screenwriting & Story Career Blueprint`,
      `1. **Finish Real Pages:** Write 3 short scripts (5–10 pages) and 1 polished feature/pilot draft using standard screenplay formatting.`,
      `2. **Master Show, Don’t Tell:** Convert internal emotions into visual actions, props and subtext.`,
      `3. **Protect Your IP:** Register original scripts with legitimate bodies (like SWA India) before pitching full documents.`,
      `4. **Find Your Voice:** Use the **AI Creative Studio** to brainstorm premises, titles, character arcs, twists and scene beats—then rewrite them in your own soul.`
    ].join('\n');
  }

  if (q.includes('fake') || q.includes('scam') || q.includes('fee') || q.includes('safe') || q.includes('fraud')) {
    return [
      `### Industry Safety Checklist`,
      `- **Red Flag #1:** Anyone asking for upfront "registration fees", "membership charges" or "assured role payments" for auditions.`,
      `- **Red Flag #2:** WhatsApp/Telegram casting calls without verifiable production office addresses or official social handles.`,
      `- **Safe Practice:** Never send sensitive ID/bank data or private photos; attend meetings in public offices with a trusted person.`,
      `- **Reality Check:** No legitimate website or agent can guarantee film entry or reality-show selection.`
    ].join('\n');
  }

  if (q.includes('telugu') || q.includes('tamil') || q.includes('malayalam') || q.includes('kannada') || q.includes('hindi') || q.includes('bollywood') || q.includes('tollywood') || q.includes('kollywood') || q.includes('mollywood') || q.includes('sandalwood') || q.includes('punjabi') || q.includes('marathi') || q.includes('bengali')) {
    return [
      `### Regional & National Film Industry Entry Steps`,
      `1. **Pick One Primary Hub First:** Hyderabad (Telugu), Chennai (Tamil), Kochi (Malayalam), Bengaluru (Kannada), Mumbai (Hindi/Marathi), Chandigarh (Punjabi) or Kolkata (Bengali).`,
      `2. **Specialize Your Department:** Define clearly whether you’re entering as AD, Writer, Actor, DOP, Editor, Sound, Art, Music or Producer.`,
      `3. **Build Proof-of-Work:** A crisp short film, writing sample or 90s reel beats every cold message.`,
      `4. **Network Genuinely:** Attend indie screenings, film festivals, workshops and theatre circles—most entry opportunities emerge through trusted peer referrals.`,
      `5. **Open the Entry Roadmaps section** to explore industry-specific milestones and verified national institute links.`
    ].join('\n');
  }

  return [
    `### Star Director Career Assistant`,
    `Here is a practical 4-step starting plan tailored for any aspiring film or entertainment professional:`,
    `1. **Choose Your Cinema Industry & Department:** Explore our **Industries** and **17 Film Departments** guides to lock your first focus.`,
    `2. **Build One Finished Piece This Month:** A 3-minute short film, 10-page script, 60-second acting self-tape or 90-second anchoring reel.`,
    `3. **Learn Core Craft Daily:** Track lessons inside **Filmmaking Education** and save notes in **My Movie Workspace**.`,
    `4. **Stay Safe & Verified:** Build authentic portfolios, research official announcements only, and never pay upfront fees for promised roles.`,
    '',
    `Ask me about **directing**, **acting auditions**, **screenwriting**, **cinematography**, **Bigg Boss prep**, **anchoring**, **Telugu/Tamil/Malayalam/Kannada/Hindi entry**, **Hollywood techniques**, or **scam safety**!`
  ].join('\n');
}

async function generateAssistantReply(question, history = []) {
  const systemPrompt = `You are the STAR DIRECTOR AI Entertainment Career Assistant. Give practical, encouraging, step-by-step beginner-friendly career guidance on Indian cinema (North & South), Hollywood filmmaking, direction, acting, writing, cinematography, reality shows, anchoring, auditions, portfolios and industry safety. Never invent casting calls, never guarantee entry, and warn users about fake agencies demanding fees. Be concise and structured in markdown.`;

  const contextLines = Array.isArray(history)
    ? history.slice(-4).map((h) => `${h.sender === 'user' ? 'User' : 'Assistant'}: ${String(h.message || '').slice(0, 300)}`).join('\n')
    : '';
  const userPrompt = contextLines ? `${contextLines}\nUser: ${question}` : question;

  const external = await callExternalAI(systemPrompt, userPrompt);
  if (external) return { reply: external, provider: config.ai.provider };
  return { reply: buildCareerAssistantReply(question), provider: 'builtin' };
}

module.exports = {
  generateCreative,
  generateAssistantReply
};
