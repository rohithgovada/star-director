// ============================================================================
// STAR DIRECTOR — Comprehensive Curated Film & Career Catalog Data
// Authentic, original educational & industry guidance (no invented casting calls)
// ============================================================================

const INDUSTRIES = [
  // ---- SOUTH INDIAN CINEMA ----
  {
    id: 'telugu',
    group: 'south',
    groupLabel: 'South Indian Cinema',
    name: 'Telugu Cinema',
    alias: 'Tollywood',
    hub: 'Hyderabad (Filmnagar & Jubilee Hills)',
    language: 'Telugu',
    accent: '#d4af37',
    tagline: 'Emotional grandeur, mythic energy, commercial craft and pan-Indian vision.',
    history: 'Rooted in early mythological epics and golden-age social dramas, Telugu cinema evolved from Hyderabad and Madras studios into one of India’s largest theatrical powerhouses. Today it blends strong emotional storytelling with technical innovation, VFX scale and global theatrical reach.',
    genres: ['Commercial entertainer', 'Emotional family drama', 'Mass action drama', 'Romantic entertainer', 'Mythological fantasy', 'Comedy entertainer', 'Historical drama'],
    techniques: 'High-contrast hero elevation framing, rhythmic interval block escalation, crisp reaction shots, large-scale staging, dynamic slow-motion punctuation and audience-aware pacing designed for collective theatre energy.',
    screenplay: 'Strong Act I character hook with emotional stakes, a mid-point interval high that reverses expectations, layered comedy/emotion tracks woven into the core conflict, and memorable, punchy dialogue cadences grounded in Telugu rhythm and metaphor.',
    music: 'Iconic song-situations used as narrative milestones, soaring background scores driven by percussion, brass, strings and folk instruments (dappu, shehnai, flute), and recurring leitmotifs for key relationships.',
    cinematography: 'Lush warm highlights, sweeping drone/crane geography shots, vibrant festive palettes, crisp silhouette framing during confrontation beats, and dynamic Steadicam movement during family and action set-pieces.',
    production: 'Major studio ecosystems (Ramoji Film City, Annapurna Studios, Ramanaidu Studios) supporting pre-visualization, stunt choreography, grand art sets, DI color grading, multi-language dubbing pipelines and theatrical distribution.',
    careers: ['Assistant Director', 'Dialogue Writer', 'Screenplay Associate', 'DOP / Camera Assistant', 'VFX / Pre-vis Artist', 'Music Programmer', 'Art Set Designer', 'Stunt / Action Designer', 'Actor / Character Artist', 'TV Anchor & Event Host'],
    resources: [
      'Official industry body info: Telugu Film Chamber of Commerce (TFCC)',
      'Film education: Annapurna College of Film and Media (Hyderabad)',
      'Government institute reference: FTII Pune & SRFTI Kolkata (all-India)',
      'Study Telugu folk rhythms, classical storytelling and modern interval structuring by writing 10 original 3-act outlines.'
    ],
    creativeProfile: {
      strengths: ['Deep family bonding', 'Larger-than-life emotional payoffs', 'Interval reversal craft', 'Rhythmic dialogue punch'],
      pairWith: ['Malayalam realism', 'Hollywood world-building', 'Korean thriller pacing']
    }
  },
  {
    id: 'tamil',
    group: 'south',
    groupLabel: 'South Indian Cinema',
    name: 'Tamil Cinema',
    alias: 'Kollywood',
    hub: 'Chennai (Kodambakkam & Saligramam)',
    language: 'Tamil',
    accent: '#e3bc4b',
    tagline: 'Socially conscious drama, rooted landscapes, razor-sharp thrillers and bold craft.',
    history: 'Anchored in Chennai’s historic studio belt, Tamil cinema grew out of stage theatre, literary activism and pioneering sound/technical experiments. It is celebrated for fearless social commentary, authentic regional worlds, gripping investigative thrillers and boundary-pushing sound and music.',
    genres: ['Social message drama', 'Crime investigation', 'Realistic storytelling', 'Mass action drama', 'Experimental cinema', 'Psychological thriller', 'Political drama'],
    techniques: 'Sound-first tension building, raw handheld realism in street/rural scenes, sharp nonlinear reveals, evocative silence before emotional breaks, and deep regional dialect authenticity.',
    screenplay: 'Theme-driven character arcs where personal wounds mirror societal questions; tightly plotted mystery clues; restrained yet unforgettable confrontation lines rooted in lived-in Tamil idioms.',
    music: 'A tradition of inventive orchestration fusing Carnatic classical motifs, gaana street rhythms, acoustic textures and experimental electronic scoring where silence and ambient foley act as musical beats.',
    cinematography: 'Naturalistic coastal and dusty town palettes, moody fluorescent night lighting for urban thrillers, textured close-ups of eyes and hands, and long observational takes that honor setting.',
    production: 'Rich independent-to-mainstream production pipeline centered around Chennai labs, dubbing theatres, sound-mixing stages, independent short-film collectives and festival circuits.',
    careers: ['Assistant Director', 'Sound Designer / Foley Artist', 'Editor', 'Screenplay Writer', 'Cinematographer', 'Actor', 'Production Designer', 'Lyricist', 'Independent Producer'],
    resources: [
      'Film institute: MGR Government Film and Television Training Institute (Chennai)',
      'Industry context: South Indian Film Chamber of Commerce',
      'Watch classic stage-to-screen structure principles and analyze short-film editing rhythms in Chennai indie festivals.'
    ],
    creativeProfile: {
      strengths: ['Social clarity', 'Investigative precision', 'Raw dialect realism', 'Bold experimental tone'],
      pairWith: ['Hindi crime drama', 'Japanese visual restraint', 'Telugu emotional scale']
    }
  },
  {
    id: 'malayalam',
    group: 'south',
    groupLabel: 'South Indian Cinema',
    name: 'Malayalam Cinema',
    alias: 'Mollywood',
    hub: 'Kochi & Thiruvananthapuram',
    language: 'Malayalam',
    accent: '#c9a646',
    tagline: 'Subtle human truth, layered characters, atmospheric mysteries and natural craft.',
    history: 'Shaped by Kerala’s deep literary tradition, parallel cinema pioneers and a discerning theatrical audience, Malayalam cinema is globally admired for intimate writing, understated performances, economical storytelling and brilliant genre reinvention on disciplined budgets.',
    genres: ['Realistic storytelling', 'Mystery thriller', 'Psychological thriller', 'Survival adventure', 'Emotional family drama', 'Comedy entertainer', 'Experimental cinema'],
    techniques: 'Observational blocking, trusting subtext over exposition, long breathing shots in rain/monsoon environments, crisp diegetic sound design and ensemble staging where even minor characters have full inner lives.',
    screenplay: 'Character-first plotting: conflicts grow organically out of personality flaws, domestic spaces and community dynamics. Minimalist dialogue loaded with irony, warmth and unspoken history.',
    music: 'Intimate acoustic guitars, ambient monsoon soundscapes, understated piano/strings, folk percussion and sparingly deployed songs that feel woven into the characters’ everyday world.',
    cinematography: 'Natural monsoon overcast light, authentic interior window lighting, deep focus framing of lush green or coastal textures, restrained camera movement that observes rather than announces itself.',
    production: 'Lean, agile shooting schedules relying on real locations, extensive script workshops, table reads, rehearsal-driven acting and tight sync-sound recording.',
    careers: ['Screenplay Writer', 'Sync Sound Recordist', 'Character Actor', 'Director', 'Editor', 'Colorist', 'Location Manager', 'Line Producer', 'Cinematographer'],
    resources: [
      'Institute reference: K.R. Narayanan National Institute of Visual Science and Arts (Kottayam)',
      'Festival reference: International Film Festival of Kerala (IFFK)',
      'Practice: Write a 5-minute single-location scene driven entirely by subtext and everyday behavior.'
    ],
    creativeProfile: {
      strengths: ['Layered realism', 'Subtle performance nuance', 'Tight budgets with big impact', 'Atmospheric dread & warmth'],
      pairWith: ['Telugu family drama', 'British character cinema', 'Hollywood sci-fi concepts']
    }
  },
  {
    id: 'kannada',
    group: 'south',
    groupLabel: 'South Indian Cinema',
    name: 'Kannada Cinema',
    alias: 'Sandalwood',
    hub: 'Bengaluru (Gandhinagar)',
    language: 'Kannada',
    accent: '#d9b54f',
    tagline: 'Folklore roots, bold new-wave storytelling, visual richness and regional pride.',
    history: 'From classic literary adaptations and parallel cinema milestones in Bengaluru and Mysuru to contemporary folklore-infused spectacles and crisp neo-noir thrillers, Kannada cinema blends poetic heritage with fearless modern genre experimentation.',
    genres: ['Mythological fantasy', 'Historical drama', 'Mass action drama', 'Mystery thriller', 'Realistic storytelling', 'Survival adventure', 'Comedy entertainer'],
    techniques: 'Earthy folklore symbolism, dynamic contrast between quiet coastal/forest traditions and kinetic modern editing, mythic sound motifs and innovative non-linear storytelling.',
    screenplay: 'Rooted cultural geography—coastal rituals, Malnad hills, Bengaluru urban life—turned into universal human metaphors of identity, loyalty and justice.',
    music: 'Rich percussion traditions, Yakshagana-inspired theatrical rhythms, classical ragas reimagined with indie rock, ambient textures and soulful melodies.',
    cinematography: 'High-texture night lighting (firelight, rain reflections, mist), expressive earthy tones, bold wide frames of forests and towns, and intimate character portraiture.',
    production: 'Fast-growing Bengaluru post-production, VFX, indie cinema clubs and cross-regional pan-Indian co-production networks.',
    careers: ['Writer-Director', 'Production Designer', 'VFX Supervisor', 'Cinematographer', 'Music Director', 'Actor', 'Assistant Director', 'Editor'],
    resources: [
      'Festival reference: Bengaluru International Film Festival (BIFFes)',
      'Institute reference: Government Film and Television Institute (Bengaluru)',
      'Practice: Adapt a traditional folk mood (without copying a myth verbatim) into a contemporary mystery premise.'
    ],
    creativeProfile: {
      strengths: ['Folklore authenticity', 'Atmospheric visual identity', 'Urban-rural duality', 'Bold narrative risk-taking'],
      pairWith: ['Korean visual tension', 'Hollywood fantasy world-building', 'Hindi historical drama']
    }
  },

  // ---- NORTH INDIAN CINEMA ----
  {
    id: 'hindi',
    group: 'north',
    groupLabel: 'North Indian Cinema',
    name: 'Hindi Cinema',
    alias: 'Bollywood',
    hub: 'Mumbai (Andheri, Goregaon & Film City)',
    language: 'Hindi',
    accent: '#f0cf65',
    tagline: 'Pan-national storytelling spanning musical romance, crime epics and sharp indie voices.',
    history: 'Born in Mumbai over a century ago, Hindi cinema spans silent classics, golden-age melodramas, angry-young-man social dramas, lavish 90s romances, multiplex indie waves and global OTT crime/drama series.',
    genres: ['Commercial entertainer', 'Romantic entertainer', 'Emotional family drama', 'Crime investigation', 'Social message drama', 'Historical drama', 'Political drama', 'Experimental cinema'],
    techniques: 'Wide spectrum from choreographed musical staging and large production design to handheld heartland realism and high-concept thriller editing built for both cinemas and streaming platforms.',
    screenplay: 'Emotional universalism paired with richly textured dialects (Mumbaiya, Awadhi, Bundelkhandi, Delhi urban); classic three-act or dual-timeline arcs suited for theatrical features and 8-episode series.',
    music: 'A hallmark tradition uniting playback singing, ghazal/Sufi poetry, classical ragas, contemporary hip-hop, regional folk fusion and lush orchestral background scores.',
    cinematography: 'From glossy anamorphic glamour lighting and golden-hour vistas to gritty tungsten street-level palettes for small-town dramas and noir series.',
    production: 'Massive studio & agency ecosystem in Mumbai: casting directors, talent agencies, line producers, OTT showrunners, post houses, VFX pipelines and international sales.',
    careers: ['Film Director', 'Actor', 'Screenwriter / Showrunner', 'Casting Associate', 'Assistant Director', 'DOP', 'Music Director / Composer', 'Reality Show Host', 'TV Presenter', 'Editor'],
    resources: [
      'National institutes: FTII Pune, Whistling Woods International (Mumbai), National School of Drama (New Delhi)',
      'Industry context: Screenwriters Association (SWA India) for script registration & rights info',
      'Practice: Write a pilot teaser (3 pages) tailored for a Hindi streaming crime-drama or family dramedy.'
    ],
    creativeProfile: {
      strengths: ['National emotional reach', 'Musical storytelling', 'Diverse heartland settings', 'OTT series craft'],
      pairWith: ['Tamil investigative structure', 'Hollywood high-concept VFX', 'Punjabi warmth & humor']
    }
  },
  {
    id: 'punjabi',
    group: 'north',
    groupLabel: 'North Indian Cinema',
    name: 'Punjabi Cinema',
    alias: 'Pollywood',
    hub: 'Chandigarh & Mohali',
    language: 'Punjabi',
    accent: '#e0b84c',
    tagline: 'Warmth, infectious comedy, vibrant music, diaspora stories and heartfelt drama.',
    history: 'Revitalized over the last two decades through relatable family comedies, historical stories and diaspora romances, Punjabi cinema enjoys massive domestic and global audiences across Canada, the UK, Australia and the US.',
    genres: ['Comedy entertainer', 'Emotional family drama', 'Romantic entertainer', 'Historical drama', 'Social message drama', 'Realistic storytelling'],
    techniques: 'Timing-driven ensemble comedy staging, warm daylight framing, expressive musical transitions and crisp domestic banter.',
    screenplay: 'Situational misunderstandings escalated with sharp comic rhythm, generous heart, proud cultural humor and reconciliation-centered endings.',
    music: 'High-energy dhol, tumbi and folk-pop hooks blended with soulful acoustic ballads and traditional Sufi textures.',
    cinematography: 'Sunlit mustard-field horizons, vibrant courtyard interiors, lively wedding/festival palettes and clean urban diaspora visuals.',
    production: 'Growing Chandigarh/Mohali studio network with strong cross-border international line production in the UK, Canada and Australia.',
    careers: ['Comedy Writer', 'Actor', 'Director', 'Music Producer', 'Lyricist', 'Stage/Event Host', 'Cinematographer', 'Editor'],
    resources: [
      'Focus on ensemble comic timing, punchline setup-payoff sheets and respectful cultural authenticity.',
      'Study diaspora themes contrasting generational values with humor and empathy.'
    ],
    creativeProfile: {
      strengths: ['Effortless comic timing', 'Heartwarming family unity', 'Global music appeal', 'Nostalgic energy'],
      pairWith: ['British dry humor', 'Hindi family romance', 'Malayalam realistic slice-of-life']
    }
  },
  {
    id: 'marathi',
    group: 'north',
    groupLabel: 'North Indian Cinema',
    name: 'Marathi Cinema',
    alias: 'Marathi Film Industry',
    hub: 'Mumbai & Pune',
    language: 'Marathi',
    accent: '#cfa941',
    tagline: 'Literary brilliance, courageous social realism, theatrical depth and intimate drama.',
    history: 'Marathi cinema holds the historic distinction of launching Indian cinema’s silent era and maintains a rich bond with Maharashtra’s vibrant stage theatre, producing acclaimed social dramas, period biographies and smart dramedies.',
    genres: ['Social message drama', 'Realistic storytelling', 'Historical drama', 'Emotional family drama', 'Comedy entertainer', 'Psychological thriller'],
    techniques: 'Actor-first blocking honed from theatre rehearsals, truthful natural lighting, brisk narrative economy and sharp socio-political irony.',
    screenplay: 'Intellectually honest dialogue, strong moral dilemmas without easy villains, and tight character transformations grounded in everyday Marathi life.',
    music: 'Expressive Natyasangeet influences, lavani energy, grounded acoustic scores and poetic lyricism.',
    cinematography: 'Honest town/village atmospheres, warm monochrome or muted earth tones for period tales, and intimate close-up coverage for dramatic turns.',
    production: 'Disciplined mid- and low-budget production models supported by theatre talent pools in Pune and Mumbai, plus respected festival circulation.',
    careers: ['Theatre-to-Screen Actor', 'Playwright / Screenwriter', 'Director', 'Art Director', 'Sound Designer', 'Editor', 'Independent Producer'],
    resources: [
      'National Institute: Film and Television Institute of India (FTII, Pune)',
      'Practice: Adapt a moral dilemma between two generations into an intimate two-character confrontation scene.'
    ],
    creativeProfile: {
      strengths: ['Literary precision', 'Fearless social honesty', 'Stage-honed performances', 'Crisp narrative economy'],
      pairWith: ['Bengali poetic pacing', 'Hollywood courtroom/mystery arcs', 'Tamil thriller craft']
    }
  },
  {
    id: 'bengali',
    group: 'north',
    groupLabel: 'North Indian Cinema',
    name: 'Bengali Cinema',
    alias: 'Tollywood (Kolkata)',
    hub: 'Kolkata (Tollygunge)',
    language: 'Bengali',
    accent: '#c8a23c',
    tagline: 'Poetic humanist cinema, detective intrigue, literary nuance and artful composition.',
    history: 'Kolkata’s historic cinema culture helped introduce Indian humanism to world cinema. Known for iconic literary adaptations, razor-sharp detective franchises, philosophical dramas and refined visual craft, it continues to nurture bold auteur voices.',
    genres: ['Mystery thriller', 'Realistic storytelling', 'Experimental cinema', 'Emotional family drama', 'Historical drama', 'Psychological thriller'],
    techniques: 'Patient visual storytelling, expressive use of shadows and architecture, lyrical montage, layered silence and intellectual wit.',
    screenplay: 'Nuanced characterization, literary subtext, clever deductive puzzles and bittersweet emotional resolutions.',
    music: 'Classical Hindustani motifs, Rabindra-influenced phrasing, chamber strings, solo woodwinds and restrained thematic scoring.',
    cinematography: 'Painterly chiaroscuro interiors, historic Kolkata street textures, monsoon reflections and symmetrical frame composition.',
    production: 'Compact independent crews, rich literary publishing ties, active film societies and strong festival presence.',
    careers: ['Screenwriter', 'Director', 'Cinematographer', 'Actor', 'Editor', 'Sound Designer', 'Film Critic / Curator', 'Art Director'],
    resources: [
      'National Institute: Satyajit Ray Film & Television Institute (SRFTI, Kolkata)',
      'Festival reference: Kolkata International Film Festival (KIFF)'
    ],
    creativeProfile: {
      strengths: ['Poetic visual language', 'Classic detective craft', 'Humanist introspection', 'Literary depth'],
      pairWith: ['Korean noir mystery', 'Malayalam naturalism', 'British period craft']
    }
  },
  {
    id: 'other-regional',
    group: 'north',
    groupLabel: 'North Indian Cinema',
    name: 'Other Regional Indian Cinema',
    alias: 'Gujarati • Assamese • Odia • Bhojpuri • Konkani • Manipuri',
    hub: 'Ahmedabad, Guwahati, Bhubaneswar, Patna, Panaji, Imphal',
    language: 'Regional',
    accent: '#bfa04b',
    tagline: 'Untapped local voices, vibrant dialects, festival gems and fast-growing digital audiences.',
    history: 'India’s smaller regional industries represent extraordinary cultural diversity—from Gujarati urban-family hits and Assamese festival acclaim to Odia social stories, Konkani coastal dramas, Manipuri visual poetry and expanding North-East indie cinema.',
    genres: ['Realistic storytelling', 'Social message drama', 'Comedy entertainer', 'Emotional family drama', 'Experimental cinema', 'Survival adventure'],
    techniques: 'Authentic location-first shoots, non-actor collaboration, vernacular humor and hyper-local storytelling that resonates universally on OTT and festival circuits.',
    screenplay: 'Stories nobody else has told: hyper-specific community rituals, coastal/mountain survival, generational shifts and local folklore.',
    music: 'Living regional folk instruments, authentic communal songs and minimalist contemporary soundscapes.',
    cinematography: 'Naturalistic geography capture showcasing India’s lesser-filmed landscapes, architecture and light.',
    production: 'Low-to-medium budget agile filmmaking with growing state film subsidies, digital streaming opportunities and international co-production labs.',
    careers: ['Indie Filmmaker', 'Producer', 'Location Sound Recordist', 'Regional Actor', 'Writer', 'Documentary Director', 'Digital Creator'],
    resources: [
      'Festival reference: International Film Festival of India (IFFI, Goa) & NFDC Film Bazaar',
      'Research your state film development corporation for legitimate regional grants and guidelines.'
    ],
    creativeProfile: {
      strengths: ['Original untold worlds', 'Deep authenticity', 'Festival discovery potential', 'Agile production budgets'],
      pairWith: ['Malayalam lean production', 'Japanese meditative framing', 'Hollywood survival tension']
    }
  },

  // ---- INTERNATIONAL CINEMA ----
  {
    id: 'hollywood',
    group: 'international',
    groupLabel: 'International Cinema',
    name: 'Hollywood',
    alias: 'Global Studio & Indie Cinema',
    hub: 'Los Angeles (USA) & Global Hubs',
    language: 'English',
    accent: '#e8c85c',
    tagline: 'High-concept precision, visual world-building, advanced VFX and global distribution craft.',
    history: 'From the golden studio system to the New Hollywood auteur wave, blockbuster franchises and prestige indie studios, Hollywood pioneered industrial screenwriting discipline, visual effects pipelines and worldwide cinematic storytelling standards.',
    genres: ['Science fiction', 'Psychological thriller', 'Survival adventure', 'Mythological fantasy', 'Mystery thriller', 'Commercial entertainer', 'Historical drama'],
    techniques: 'Rigorous three-act and sequence pacing, motivated camera movement, high-concept premise design, pre-visualization, motion-capture/VFX integration and immersive Dolby Atmos sound architecture.',
    screenplay: 'Visual economy ("show, don’t tell"), escalating obstacles every 10–15 pages, distinct character want vs. need, tight subtext and unmistakable genre promise.',
    music: 'Leitmotif-driven symphonic scores, hybrid electronic-orchestral tension beds, dynamic silence drops and bespoke sound-design themes.',
    cinematography: 'Anamorphic lensing, motivated practical lighting, disciplined color scripts across acts and seamless practical-plus-CG integration.',
    production: 'Clear departmental hierarchy (Showrunner/Producer, 1st AD scheduling, script supervisor, call sheets, DIT color pipelines, union workflows, post supervision and worldwide release strategy).',
    careers: ['Director', 'Screenwriter', 'VFX / CG Artist', 'Pre-vis Artist', 'Sound Designer', 'Production Designer', 'Editor', 'Cinematographer', 'Line Producer', 'Stunt Coordinator'],
    resources: [
      'Study core screenplay frameworks (3-act, sequence approach, character arc transformation)',
      'Master industry-standard software workflows: Final Draft/Fountain, DaVinci Resolve, Avid/Premiere, Blender/Unreal Engine.'
    ],
    creativeProfile: {
      strengths: ['High-concept clarity', 'World-building rules', 'Sound & VFX precision', 'Tight global pacing'],
      pairWith: ['Telugu emotional core', 'Hindi family heart', 'Kannada mythic roots']
    }
  },
  {
    id: 'british',
    group: 'international',
    groupLabel: 'International Cinema',
    name: 'British Cinema',
    alias: 'UK Film & Television',
    hub: 'London, Pinewood & Manchester',
    language: 'English',
    accent: '#c7aa58',
    tagline: 'Razor-sharp dialogue, period mastery, understated wit and actor-centered storytelling.',
    history: 'Steeped in Shakespearean theatre, BBC drama excellence and gritty social realism, British cinema excels at nuanced period pieces, dry comedies, espionage thrillers and morally layered dramas.',
    genres: ['Psychological thriller', 'Mystery thriller', 'Historical drama', 'Social message drama', 'Comedy entertainer', 'Realistic storytelling'],
    techniques: 'Precision dialogue rhythm, restrained reaction cuts, authentic period texture and tight limited-series structural pacing.',
    screenplay: 'Witty subtext, morally ambiguous protagonists, crisp scene economy and understated emotional payoffs.',
    music: 'Elegant chamber ensembles, restrained orchestral cues, indie rock textures and atmospheric sonic minimalism.',
    cinematography: 'Overcast natural light, candlelit period interiors, classic painterly framing and architectural symmetry.',
    production: 'World-class soundstages, VFX facilities, literary adaptation pipelines and public-broadcaster-supported talent schemes.',
    careers: ['Actor', 'Screenwriter', 'Costume Designer', 'Production Designer', 'Editor', 'Director', 'Sound Editor'],
    resources: [
      'Reference bodies: British Film Institute (BFI) educational resources and BAFTA Guru craft talks.'
    ],
    creativeProfile: {
      strengths: ['Dialogue precision', 'Restrained tension', 'Period authenticity', 'Ensemble drama'],
      pairWith: ['Bengali literary elegance', 'Marathi moral drama', 'Hindi spy thriller']
    }
  },
  {
    id: 'korean',
    group: 'international',
    groupLabel: 'International Cinema',
    name: 'Korean Cinema',
    alias: 'K-Cinema',
    hub: 'Seoul & Busan',
    language: 'English',
    accent: '#d8b959',
    tagline: 'Seamless tonal shifts, relentless genre craft, razor social satire and visual punch.',
    history: 'Korean cinema revolutionized modern global filmmaking by fusing thriller tension, dark humor, visceral action and heartbreaking emotion inside razor-sharp social commentary.',
    genres: ['Psychological thriller', 'Crime investigation', 'Social message drama', 'Survival adventure', 'Mystery thriller', 'Experimental cinema'],
    techniques: 'Controlled tonal pivots (comedy turning instantly into dread), kinetic tracking shots, surgical blocking and unforgettable visual metaphors.',
    screenplay: 'Setup-and-payoff architecture where props, spaces and class divides carry the theme; bold reversals in Act II/III.',
    music: 'Haunting strings, pulse-pounding percussion, sudden abrupt silences and ironic pop/classical contrast.',
    cinematography: 'High-contrast wet asphalt nights, bold color grading separating social worlds, precise symmetrical blocking and visceral close-ups.',
    production: 'Meticulous storyboarding (every shot often planned before shoot), disciplined prep and aggressive festival-to-global distribution.',
    careers: ['Storyboard Artist', 'Director', 'Screenwriter', 'DOP', 'Editor', 'Colorist', 'Production Designer'],
    resources: [
      'Festival reference: Busan International Film Festival (BIFF) & Asian Film Academy archives.'
    ],
    creativeProfile: {
      strengths: ['Seamless genre blending', 'Class metaphor clarity', 'Relentless midpoint turns', 'Surgical storyboarding'],
      pairWith: ['Tamil social thriller', 'Malayalam grounded irony', 'Telugu mass escalation']
    }
  },
  {
    id: 'japanese',
    group: 'international',
    groupLabel: 'International Cinema',
    name: 'Japanese Cinema',
    alias: 'J-Cinema',
    hub: 'Tokyo & Kyoto',
    language: 'English',
    accent: '#cfb055',
    tagline: 'Contemplative framing, kinetic action heritage, poetic silence and imaginative worlds.',
    history: 'From classic masterworks of composition and human dignity to groundbreaking animated fantasy and contemporary intimate dramas, Japanese cinema teaches the unmatched power of stillness, weather and visual restraint.',
    genres: ['Realistic storytelling', 'Experimental cinema', 'Mythological fantasy', 'Science fiction', 'Psychological thriller', 'Survival adventure'],
    techniques: 'Ma (intentional pause/emptiness), static meditative frames, weather as emotional mirror, kinetic geometric action editing and expressive hand-drawn/digital world design.',
    screenplay: 'Quiet everyday journeys hiding profound grief, duty or wonder; episodic emotional resonance over loud exposition.',
    music: 'Delicate piano/strings, traditional shamisen/taiko percussion, ambient natural sound and memorable melodic themes.',
    cinematography: 'Disciplined low-angle framing, framed doorways/windows, rain and seasonal light shifts, subtle lens restraint.',
    production: 'High craftsmanship across live-action, practical miniatures, sound design and world-leading animation pipelines.',
    careers: ['Animator / Storyboard Artist', 'Director', 'Cinematographer', 'Sound Designer', 'Composer', 'Writer', 'Production Designer'],
    resources: [
      'Study visual storytelling through "negative space", seasonal palettes and non-verbal emotional transitions.'
    ],
    creativeProfile: {
      strengths: ['Power of silence & space', 'Imaginative world logic', 'Visual poetry', 'Disciplined framing'],
      pairWith: ['Malayalam atmospheric calm', 'Kannada nature & myth', 'Hollywood sci-fi design']
    }
  },
  {
    id: 'other-international',
    group: 'international',
    groupLabel: 'International Cinema',
    name: 'Other International Cinema',
    alias: 'Iranian • French • European • Latin American • African',
    hub: 'Global Festival Circuit (Cannes, Venice, Berlin, TIFF)',
    language: 'English',
    accent: '#b89b49',
    tagline: 'Minimalist humanism, bold auteur freedom and universal festival storytelling.',
    history: 'World cinema beyond major studios demonstrates how powerful a single lens, an honest question, non-professional actors and fearless cultural identity can be when telling timeless human stories.',
    genres: ['Realistic storytelling', 'Experimental cinema', 'Social message drama', 'Survival adventure', 'Emotional family drama'],
    techniques: 'Neo-realist street shoots, natural sound, long unbroken takes, micro-budget ingenuity and bold poetic symbolism.',
    screenplay: 'Simple core premises (a lost item, a single journey, one family afternoon) layered with profound human resonance.',
    music: 'Minimalist diegetic audio, folk instruments and raw silence.',
    cinematography: 'Handheld intimacy, available light mastery and documentary-like truthfulness.',
    production: 'Micro-budget independent crews, international co-production funds and global film festival pitching labs.',
    careers: ['Independent Filmmaker', 'Festival Programmer', 'Documentary DOP', 'Screenwriter', 'Editor', 'Sound Recordist'],
    resources: [
      'Learn about NFDC Film Bazaar (India) and global co-production pitching decks.'
    ],
    creativeProfile: {
      strengths: ['Micro-budget emotional power', 'Pure visual honesty', 'Festival versatility', 'Universal simplicity'],
      pairWith: ['Other regional Indian cinema', 'Marathi realism', 'Malayalam minimalism']
    }
  }
];

const STORY_FLAVOURS = [
  'Commercial entertainer',
  'Emotional family drama',
  'Romantic entertainer',
  'Mass action drama',
  'Realistic storytelling',
  'Psychological thriller',
  'Crime investigation',
  'Comedy entertainer',
  'Social message drama',
  'Historical drama',
  'Mythological fantasy',
  'Science fiction',
  'Mystery thriller',
  'Survival adventure',
  'Political drama',
  'Experimental cinema'
];

const STORY_SCALES = [
  'Short film',
  'Low-budget independent film',
  'Medium-budget feature film',
  'Big-budget commercial film',
  'Web series'
];

const LANGUAGES = ['English', 'Telugu', 'Tamil', 'Malayalam', 'Kannada', 'Hindi', 'Punjabi', 'Marathi', 'Bengali'];

const HOLLYWOOD_CONCEPTS = [
  {
    id: 'three-act',
    title: 'Three-Act Story Structure',
    category: 'Narrative',
    summary: 'Act I (Setup ~25%): Ordinary world, inciting incident, decision to enter Act II. Act II (Confrontation ~50%): Escalating obstacles, midpoint shift, dark night of the soul. Act III (Resolution ~25%): Final choice, climax payoff, new equilibrium.',
    indianTip: 'In Indian commercial features, the interval block serves as the dramatic midpoint twist turning personal stakes into high-voltage momentum.'
  },
  {
    id: 'character-arcs',
    title: 'Character Arcs (Want vs. Need)',
    category: 'Narrative',
    summary: 'Give your protagonist an external WANT (goal) and a deeper internal NEED (truth they resist). Meaningful arcs happen when the climax forces them to sacrifice what they thought they wanted to fulfill who they must become.',
    indianTip: 'Root the flaw inside a family duty, promise or community expectation to create instant emotional empathy.'
  },
  {
    id: 'world-building',
    title: 'World-Building Rules',
    category: 'Design',
    summary: 'Great sci-fi and fantasy feel real because of rules, costs and consequences—not just spectacle. Define what the world permits, what breaks it, and how ordinary people survive inside it.',
    indianTip: 'Blend speculative technology or mythic atmosphere with familiar Indian markets, monsoons, festivals and family rituals.'
  },
  {
    id: 'visual-storytelling',
    title: 'Visual Storytelling',
    category: 'Direction',
    summary: 'Let props, posture, blocking, eye-lines and contrast communicate subtext before dialogue speaks. Ask of every scene: "If I muted the audio, would the emotion still read?"',
    indianTip: 'Use symbolic visual anchors—a letter, a brass lamp, a wristwatch, a monsoon rooftop—repeated with changing meaning.'
  },
  {
    id: 'cinematic-composition',
    title: 'Cinematic Composition',
    category: 'Camera',
    summary: 'Control attention using rule of thirds, leading lines, foreground framing, depth layers, negative space and lens focal length (wide for vulnerability/scale, tight telephoto for pressure/intimacy).',
    indianTip: 'Contrast sweeping cultural architecture (wide) with quiet human eyes (close-up) for unforgettable scale.'
  },
  {
    id: 'advanced-screenplay',
    title: 'Advanced Screenplay Structure',
    category: 'Writing',
    summary: 'Master sequence approach (8 mini-movies of ~12–15 pages), non-linear timelines anchored by emotional truth, ticking clocks, dual timelines and clean plant-and-payoff setup sheets.',
    indianTip: 'Every subplot (comedy, romance, family) should intersect and raise stakes in the main conflict.'
  },
  {
    id: 'sound-design',
    title: 'Sound Design & Dynamic Silence',
    category: 'Audio',
    summary: 'Sound drives 50% of cinema perception. Build layered room tone, off-screen sound cues, textured foley, sub-bass tension and deliberate silence right before an emotional or thrilling drop.',
    indianTip: 'Combine authentic Indian ambient soundscapes (train bells, temple drums, monsoon tin roofs) with sleek cinematic spatial mixing.'
  },
  {
    id: 'production-design',
    title: 'Production Design & Color Script',
    category: 'Art',
    summary: 'Every wall color, costume fabric and prop silhouette tells the character’s economic and emotional state. Map a film’s color script from Act I warmth to Act II fracture to Act III resolution.',
    indianTip: 'Contrast rich heritage textures with minimalist modern spaces to visualize generational conflict.'
  },
  {
    id: 'vfx-integration',
    title: 'Visual Effects (VFX) & Pre-vis',
    category: 'Tech',
    summary: 'Plan VFX during scripting using pre-visualization, storyboards and camera-tracking markers. Anchor digital creations with practical foreground elements and real-world lighting references.',
    indianTip: 'Design clever "invisible VFX" (set extensions, atmospheric weather) to elevate indie Indian budgets to global polish.'
  },
  {
    id: 'international-workflow',
    title: 'International Film Production Workflow',
    category: 'Production',
    summary: 'Follow disciplined development → script breakdown → storyboard/pre-vis → shooting schedule & call sheets → DIT backup & dailies → offline/online edit → sound mix → DI color → festival/sales DCP.',
    indianTip: 'Combining international prep discipline with Indian collaborative energy dramatically cuts shoot overruns.'
  }
];

const HOLLYWOOD_GENRES = [
  'Science fiction', 'Superhero storytelling', 'Psychological thrillers',
  'Space & futuristic adventures', 'Fantasy world-building', 'Mystery & detective stories',
  'Survival dramas', 'High-concept storytelling', 'Non-linear narratives',
  'Character-driven films', 'Visual effects & cinematic world-building'
];

const ROADMAPS = [
  {
    id: 'roadmap-general',
    industry: 'All Indian Film Industries',
    region: 'Foundation Steps',
    note: 'Entry requirements and hiring practices vary across productions, banners and regions. No platform can guarantee film-industry entry.',
    steps: [
      { title: '1. Understand the Indian Film Ecosystem', detail: 'Learn how pre-production, production, post-production, distribution and OTT commissioning work across regional and national markets.' },
      { title: '2. Identify Your Preferred Cinema Industry', detail: 'Pick a primary language/industry hub (Hyderabad, Chennai, Kochi, Bengaluru, Mumbai, Chandigarh, Pune, Kolkata) where you can build consistent relationships.' },
      { title: '3. Choose a Filmmaking Department', detail: 'Specialize early—Direction, Acting, Writing, Cinematography, Editing, Music, Sound, Art, VFX or Production—so collaborators remember your core strength.' },
      { title: '4. Learn Professional Skills', detail: 'Master craft fundamentals daily: screenplay format, blocking, lighting ratios, editing rhythm, diction, camera presence and collaborative set etiquette.' },
      { title: '5. Join Suitable Film Schools or Workshops', detail: 'Explore reputable institutes (FTII, SRFTI, NSD, MGR Film Institute, K.R. Narayanan Institute, Annapurna, Whistling Woods) or short practical workshops.' },
      { title: '6. Develop Short Films & Independent Projects', detail: 'Shoot 3–5 focused short films, monologues, reels or pilot scripts with friends. Real finished work opens more doors than unproduced ideas.' },
      { title: '7. Create a Professional Portfolio', detail: 'Organize a clean 60–90 second showreel, concise resume, 2–3 headshots (for actors/anchors) or pitch deck/writing samples (for writers/directors).' },
      { title: '8. Research Legitimate Casting Calls & Auditions', detail: 'Verify casting directors via official production house handles, reputable agencies and IMDb credits. Never pay upfront "registration fees" for promised roles.' },
      { title: '9. Approach Production Companies Professionally', detail: 'Send brief, polite emails with a 2-line pitch, relevant role and direct clickable reel/sample link—never unsolicited full scripts without an NDA/request.' },
      { title: '10. Understand Assistant-Level Opportunities', detail: 'Most directors, DOPs, editors and designers grow through hands-on roles: 3rd/2nd AD, camera assistant, assistant editor, script assistant or production runner.' },
      { title: '11. Network With Filmmakers', detail: 'Attend film festivals, indie screenings, theatre clubs, writer rooms and workshops consistently to build genuine peer friendships.' },
      { title: '12. Participate in Film Festivals', detail: 'Submit short films and scripts to recognized Indian and international festivals to gain credibility, press visibility and producer meetings.' },
      { title: '13. Build Experience & Reputation', detail: 'Reliability, punctuality, humility and problem-solving on set generate referrals faster than any single viral post.' }
    ]
  },
  {
    id: 'roadmap-telugu',
    industry: 'Telugu (Tollywood)',
    region: 'Hyderabad',
    note: 'Requirements vary by banner and budget scale; smaller OTT/indie shoots often welcome new assistants directly.',
    steps: [
      { title: 'Base & Hub', detail: 'Build familiarity with Hyderabad’s Filmnagar, Jubilee Hills and studio belts alongside active indie short-film communities.' },
      { title: 'Language & Storytelling', detail: 'Practice crisp Telugu narrative cadence, interval-block structure and strong emotional character setups.' },
      { title: 'Short Film Pathway', detail: 'Telugu cinema actively discovers writers, directors, composers and actors via standout YouTube/festival short films.' },
      { title: 'Assistantship & Guild Info', detail: 'Research official union/association pathways carefully once you transition into regular paid crew work.' }
    ]
  },
  {
    id: 'roadmap-tamil',
    industry: 'Tamil (Kollywood)',
    region: 'Chennai',
    note: 'Opportunities range from micro-budget independent crews to major Chennai studios.',
    steps: [
      { title: 'Base & Collective Culture', detail: 'Engage with Chennai’s strong short-film circles, Kodambakkam indie collectives and sound/edit labs.' },
      { title: 'Script & Dialect Depth', detail: 'Write authentic rooted character worlds with distinct social voice and tight mystery/drama beats.' },
      { title: 'Department Craft', detail: 'Strong editors, sound designers, lyricists and assistant directors frequently break through via indie collaborative projects.' },
      { title: 'Education & Festivals', detail: 'Explore MGR Government Film Institute workshops and Tamil indie screening clubs.' }
    ]
  },
  {
    id: 'roadmap-malayalam',
    industry: 'Malayalam (Mollywood)',
    region: 'Kochi / Thiruvananthapuram',
    note: 'Merit, rehearsal discipline and script quality often drive casting and crew hiring.',
    steps: [
      { title: 'Script & Table-Read Focus', detail: 'Prepare tight, grounded screenplays with realistic subtext and believable everyday characters.' },
      { title: 'Acting & Naturalism', detail: 'Focus on subtle camera performances, regional accent fluency and theatre/workshop grounding over melodrama.' },
      { title: 'Lean Crew Networking', detail: 'Kochi’s collaborative indie ecosystem rewards versatile crew members who can contribute across pre-vis, sync sound and editing.' },
      { title: 'Festival & Institute Links', detail: 'Attend IFFK screenings and explore K.R. Narayanan National Institute programs.' }
    ]
  },
  {
    id: 'roadmap-kannada',
    industry: 'Kannada (Sandalwood)',
    region: 'Bengaluru',
    note: 'Bengaluru offers both mainstream studio banners and a thriving tech-enabled indie scene.',
    steps: [
      { title: 'Hub & Theatre Roots', detail: 'Connect with Bengaluru’s theatre groups (like Ranga Shankara circles), Gandhinagar studios and indie film clubs.' },
      { title: 'Story Distinction', detail: 'Combine rooted regional culture, folklore atmosphere or smart urban thrillers with disciplined visual design.' },
      { title: 'Digital & Festival Visibility', detail: 'Build polished showreels, short films and lookbooks to pitch emerging producers and OTT platforms.' },
      { title: 'Tech + Cinema Edge', detail: 'Leverage Bengaluru’s VFX, sound, animation and AI-adjacent pre-vis community for modern indie production value.' }
    ]
  },
  {
    id: 'roadmap-hindi',
    industry: 'Hindi (Bollywood & OTT)',
    region: 'Mumbai',
    note: 'Casting and crew processes vary widely between commercial features, streaming platforms and ad films.',
    steps: [
      { title: 'Casting Ecosystem', detail: 'Actors should prepare clean natural-light photos, a 60s intro video and self-tapes while tracking verified casting agencies only.' },
      { title: 'Script Registration', detail: 'Register original screenplays, concepts and lyrics with legitimate bodies such as the Screenwriters Association (SWA India) before pitching.' },
      { title: 'Advertising & OTT Entry', detail: 'Ad film production houses and web-series rooms in Andheri/Goregaon provide huge practical training grounds for ADs, DOPs and writers.' },
      { title: 'Safety & Verification', detail: 'Always verify production emails, official domains and office addresses. Legitimate Mumbai casting calls never charge money for selection.' }
    ]
  },
  {
    id: 'roadmap-regional',
    industry: 'Punjabi, Marathi, Bengali & Other Regional',
    region: 'Chandigarh, Pune, Kolkata & Regional Hubs',
    note: 'Regional ecosystems vary widely; strong language fluency and cultural grounding are key differentiators.',
    steps: [
      { title: 'Theatre & Literature Ties', detail: 'Marathi and Bengali industries strongly value theatre grounding, plays and literary adaptations.' },
      { title: 'Music & Digital Reach', detail: 'Punjabi talent often crosses over seamlessly from music videos, comedy sketches and stage hosting into features.' },
      { title: 'Grants & Co-Productions', detail: 'Regional indie filmmakers should explore NFDC Film Bazaar, state film boards and recognized festival pitching labs.' },
      { title: 'Original Hyper-Local Voice', detail: 'Bring authentic dialects, locations and family truths that larger industries rarely capture.' }
    ]
  }
];

const REALITY_SHOWS = [
  {
    id: 'bigg-boss',
    name: 'Bigg Boss-Style Reality Shows',
    languages: 'Hindi, Telugu, Tamil, Malayalam, Kannada, Marathi, Bengali',
    format: 'Unscripted 24/7 house-format personality, strategy, communication and emotional resilience show.',
    process: 'Official broadcaster/OTT app notification → Online profile + self-intro video → Screening calls → Personality & psychological rounds → Final panel & agreement review.',
    officialNote: 'Always apply ONLY through the official broadcaster app/website announced for the current season (e.g., JioHotstar / official channel handles). No third-party agent can guarantee entry.'
  },
  {
    id: 'singing',
    name: 'Singing Competitions',
    languages: 'National & Regional TV / Digital',
    format: 'Vocal range, pitch accuracy, stage expression, versatility across genres and live orchestra performance.',
    process: 'Official digital/city audition → Unaccompanied 60–90s vocal test → Studio/judges round → Grooming & live telecast rounds.',
    officialNote: 'Check official channel pages for exact age brackets and song-rights guidelines.'
  },
  {
    id: 'dancing',
    name: 'Dancing Competitions',
    languages: 'National & Regional TV / Digital',
    format: 'Solo, duo and crew performances testing rhythm, choreography originality, stamina and camera presence.',
    process: 'Video submission or venue audition → 90s freestyle/routine → Judges showcase → Theme & elimination weeks.',
    officialNote: 'Verify venue dates strictly via official channel announcements.'
  },
  {
    id: 'acting',
    name: 'Acting Competitions & Talent Hunts',
    languages: 'Hindi, Telugu, Tamil, Malayalam, Kannada, Marathi',
    format: 'Improvisation, monologue delivery, screen presence, emotional range and partner chemistry.',
    process: 'Self-tape submission → Live scene/improv audition → Camera screen test → Workshop/showcase rounds.',
    officialNote: 'Never pay audition entry fees demanded over WhatsApp/Telegram.'
  },
  {
    id: 'comedy',
    name: 'Comedy Shows & Stand-Up',
    languages: 'National & Regional TV / YouTube / OTT',
    format: 'Original sketch writing, observational stand-up, mimicry, comic timing and crowd interaction.',
    process: 'Open mics & digital clip portfolio → Official show submission → Writers-room / live set evaluation → Broadcast episodes.',
    officialNote: 'Build an original set; avoid plagiarizing existing comics.'
  },
  {
    id: 'talent',
    name: 'General Talent Shows',
    languages: 'Pan-India & Regional',
    format: 'Unique skills—magic, acrobatics, beatboxing, sand art, instrumental mastery, martial arts or novelty acts.',
    process: 'Demo clip submission → Safety & stage feasibility review → Producer audition → Live judges round.',
    officialNote: 'Ensure acts follow venue and broadcast safety standards.'
  },
  {
    id: 'game',
    name: 'Quiz & Game Shows',
    languages: 'Hindi, Telugu, Tamil, Malayalam, Kannada, Marathi, Bengali',
    format: 'General knowledge, quick recall, calm articulation and engaging human stories.',
    process: 'Official app/SMS registration → Timed online quiz → Phone/video interview & story check → Studio audition.',
    officialNote: 'Ignore fake SMS/WhatsApp lottery messages claiming you won a game-show prize.'
  },
  {
    id: 'youth',
    name: 'Youth Entertainment Programmes',
    languages: 'National TV & OTT',
    format: 'Adventure tasks, teamwork, debating, confidence, resilience and authentic youth voice.',
    process: 'Online registration → Personal interview & physical/task readiness → Group discussion → On-camera audition.',
    officialNote: 'Review medical, travel and contract terms carefully with a trusted advisor.'
  },
  {
    id: 'regional-tv',
    name: 'Regional Television Reality Shows',
    languages: 'Telugu, Tamil, Malayalam, Kannada, Marathi, Punjabi, Bengali, Odia',
    format: 'Family game formats, folk singing, cooking, couples shows and festive celebrity-amateur formats.',
    process: 'Local city audition drives announced on official regional channel broadcasts & verified social pages.',
    officialNote: 'Confirm audition dates on the official TV channel website before traveling.'
  },
  {
    id: 'digital-reality',
    name: 'Digital & OTT Reality Shows',
    languages: 'Pan-India & Global',
    format: 'Creator challenges, entrepreneurial pitches, unscripted travel, social strategy and live-streamed formats.',
    process: 'Public casting portal or creator application → Pitch/intro video → Chemistry call → Production agreement.',
    officialNote: 'Always read exclusivity and social-media usage clauses before signing.'
  }
];

const BIGG_BOSS_GUIDE = [
  { step: '1. Official Application Research', detail: 'Track only the official broadcaster/streaming platform announcements for the season and language you speak fluently. Disregard middlemen promising "direct entry slots".' },
  { step: '2. Eligibility Verification', detail: 'Double-check age criteria, valid government ID, availability for the full shoot duration (often 100+ days plus quarantine/prep) and medical fitness requirements.' },
  { step: '3. Self-Introduction Preparation', detail: 'Record a crisp 60–90 second horizontal video in natural light with clear audio. Share your real background, personality spark, life story and why your perspective adds value—no forced acting.' },
  { step: '4. Camera-Facing Skills', detail: 'Practice speaking directly to the lens with natural eye contact, relaxed posture and expressive energy without shouting or copying past contestants.' },
  { step: '5. Communication Skills', detail: 'Train in active listening, articulating your point clearly under pressure, debating respectfully without losing composure and switching cleanly between humour and honesty.' },
  { step: '6. Personality Presentation', detail: 'Authenticity lasts longer than personas. Be clear about your genuine values, humor, vulnerabilities, quirks and boundaries.' },
  { step: '7. Interview Preparation', detail: 'Prepare honest answers to: Why this show? How do you handle conflict, isolation and unfair criticism? What is one misconception people hold about you?' },
  { step: '8. Rules & Participation Agreements', detail: 'Understand privacy rules, elimination formats, media/social obligations, conduct clauses and mental-wellness support before signing any agreement. Consult a legal professional if unsure.' }
];

const ANCHORING_TRACKS = [
  { id: 'telugu-anchor', title: 'Telugu Television Anchor', focus: 'Warm conversational Telugu, festive cultural fluency, spontaneous wit and high-energy live event modulation.' },
  { id: 'tamil-anchor', title: 'Tamil Television Anchor', focus: 'Crisp Tamil diction, engaging humor, grounded empathy and seamless transition between comedy and emotion.' },
  { id: 'hindi-anchor', title: 'Hindi Television Anchor', focus: 'Balanced Hindustani diction, expressive warmth, fast cue handling and multi-format versatility.' },
  { id: 'english-presenter', title: 'English Presenter', focus: 'Neutral clear pronunciation, concise framing, international interview poise and editorial credibility.' },
  { id: 'entertainment-host', title: 'Entertainment Show Host', focus: 'Showmanship, effortless banter with guests, cue timing, energetic openings and graceful wrap-ups.' },
  { id: 'news-presenter', title: 'News Presenter', focus: 'Authority, clarity, teleprompter mastery, factual neutrality, calm crisis delivery and live breaking-news focus.' },
  { id: 'reality-host', title: 'Reality Show Host', focus: 'Empathy plus command, managing emotional tension, crisp audience interaction and unscripted decision clarity.' },
  { id: 'stage-anchor', title: 'Stage Anchor', focus: 'Live crowd reading, mic control, handling delays seamlessly, clear call-outs and high-energy presence.' },
  { id: 'event-host', title: 'Event & Corporate Host', focus: 'Structured agenda pacing, respectful protocol handling, crisp sponsor/guest intros and audience engagement.' },
  { id: 'radio-jockey', title: 'Radio Jockey (RJ)', focus: 'Pure vocal smile, micro-storytelling in 60 seconds, musicality, local city warmth and zero-visual intimacy.' },
  { id: 'digital-presenter', title: 'YouTube & Digital Presenter', focus: 'Strong 5-second hook, tight conversational pacing, direct lens intimacy and authentic niche authority.' }
];

const ANCHORING_SKILLS = [
  { skill: 'Communication', tip: 'Speak to clarify, not to impress. Structure thoughts as Hook → Core Idea → Emotional Takeaway.' },
  { skill: 'Pronunciation & Diction', tip: 'Practice 10 minutes daily of clear consonant enunciation and tongue twisters in your chosen language.' },
  { skill: 'Voice Modulation', tip: 'Vary pitch, pace, volume and intentional pauses so audiences feel the emotional arc of every sentence.' },
  { skill: 'Public Speaking', tip: 'Master eye scanning (left, center, right) and grounded posture to radiate calm authority.' },
  { skill: 'Stage Confidence', tip: 'Reframe nervous adrenaline as excitement; memorize your first 30 seconds cold so you launch smoothly.' },
  { skill: 'Interviewing', tip: 'Listen 70%, talk 30%. Follow-up questions based on what the guest JUST said create magic.' },
  { skill: 'Script Reading', tip: 'Mark scripts with slashes (/) for pauses and underlines for emphasis; keep eyes ahead of your mouth.' },
  { skill: 'Spontaneous Speaking', tip: 'Practice the "1-minute random topic" drill daily to build calm improvisation when prompters fail.' },
  { skill: 'Camera Presentation', tip: 'Treat the lens like one close friend standing two feet away—warm eyes beat oversized gestures.' },
  { skill: 'Professional Demo Reels', tip: 'Assemble a crisp 90-second reel: 10s intro hook, 20s energetic hosting, 30s interview clip, 20s live/stage moment, 10s contact card.' }
];

const DEPARTMENTS = [
  {
    id: 'director',
    name: 'Film Director',
    cluster: 'Creative Leadership',
    summary: 'The creative captain who translates a written script into a unified visual, emotional and sonic film experience.',
    responsibilities: ['Interpret screenplay & emotional tone', 'Guide performances & rehearsals', 'Collaborate with DOP on shot design & blocking', 'Approve art, costume, music & editing choices', 'Lead storytelling cohesion from prep to final mix'],
    skills: ['Visual storytelling', 'Actor psychology', 'Script breakdown', 'Decisiveness under time pressure', 'Collaborative leadership'],
    tools: ['Script breakdown sheets', 'Shot-list & storyboard apps (Milanote, Storyboarder)', 'Fountain/Final Draft', 'Monitor & playback tools'],
    resources: ['Analyze one silent-audio sequence per week to see how framing carries story', 'Study FTII/SRFTI lectures & master director Q&As'],
    project: 'Direct a 3-minute zero-dialogue short film about a single decision using only 12 planned shots.',
    roadmap: 'Short films → 3rd/2nd AD → 1st AD / Associate Director → Independent feature or OTT pilot → Feature Director'
  },
  {
    id: 'actor',
    name: 'Actor',
    cluster: 'Performance',
    summary: 'Brings written characters to living, truthful emotional reality through body, voice, listening and stillness.',
    responsibilities: ['Analyze character objectives & subtext', 'Memorize lines & physical continuity', 'Listen truthfully to scene partners', 'Respond to director notes accurately', 'Prepare self-tapes & auditions professionally'],
    skills: ['Emotional truthfulness', 'Voice & diction', 'Active listening', 'Physical awareness', 'Improvisation & camera subtlety'],
    tools: ['Natural-light audition corner', 'Clean smartphone/mirrorless camera & lav mic', 'Showreel editor', 'Script annotation notebook'],
    resources: ['Join local theatre or on-camera acting workshops', 'Practice switching one monologue across 3 contrasting emotions'],
    project: 'Record 2 contrasting 60-second self-tapes (one restrained drama, one lively comedy) and a clean slate intro.',
    roadmap: 'Workshops/Theatre → Contrast self-tapes → Student/short films → Supporting/ensemble roles → Lead opportunities'
  },
  {
    id: 'story-writer',
    name: 'Story Writer',
    cluster: 'Writing',
    summary: 'Originates the premise, emotional heartbeat, core characters, conflicts and narrative world of a film or series.',
    responsibilities: ['Develop original premises & themes', 'Write loglines, synopses & treatments', 'Design character dynamics & central conflict', 'Ensure cultural authenticity & emotional resonance'],
    skills: ['Observation of human behavior', 'Original premise design', 'Emotional empathy', 'Pitching concisely', 'Genre awareness'],
    tools: ['Story cards / index walls', 'Notion/Obsidian', 'Copyright/SWA script registration workflow'],
    resources: ['Keep a daily conflict & character observation journal', 'Read acclaimed regional novels and world short stories'],
    project: 'Write 5 original one-page story concepts tailored to different Indian cinema flavours.',
    roadmap: 'Daily concept journal → Register original treatments → Indie short collaborations → Writers room assistant → Story Writer'
  },
  {
    id: 'screenplay-writer',
    name: 'Screenplay Writer',
    cluster: 'Writing',
    summary: 'Architects the film’s blueprint—pacing, scene order, visual action lines, act turns and dramatic escalation.',
    responsibilities: ['Structure acts, sequences & interval turns', 'Write clear, visual, filmable scene lines', 'Control pacing & audience suspense', 'Revise drafts with directors & producers'],
    skills: ['Three-act & sequence craft', 'Visual economy', 'Subplot weaving', 'Rewriting discipline', 'Industry formatting'],
    tools: ['Final Draft', 'WriterDuet', 'Highland / Fountain', 'Beat board tools'],
    resources: ['Practice translating 1 novel chapter into 4 visual scenes', 'Study Screenwriters Association (SWA) best practices'],
    project: 'Complete a formatted 10-page short screenplay with a surprising emotional turn on page 8.',
    roadmap: 'Read scripts → Write 3 shorts & 1 feature draft → Writers room associate → Co-writer → Lead Screenplay Writer'
  },
  {
    id: 'dialogue-writer',
    name: 'Dialogue Writer',
    cluster: 'Writing',
    summary: 'Crafts spoken language that reveals character, dialect, subtext, wit, rhythm and emotional punch.',
    responsibilities: ['Give every character a distinct vocal rhythm', 'Balance subtext with memorable lines', 'Ensure regional dialect authenticity', 'Polish emotional peaks & comic timing'],
    skills: ['Deep ear for everyday speech', 'Subtext mastery', 'Language fluency (idioms & cadence)', 'Comic & dramatic timing'],
    tools: ['Voice memo recorder', 'Bilingual/regional glossaries', 'Screenplay editor'],
    resources: ['Transcribe real café/bus-stop conversations to learn natural interruptions and rhythm'],
    project: 'Rewrite one dramatic argument scene in 2 contrasting dialects (without naming the characters’ backgrounds).',
    roadmap: 'Regional dialogue reels → Additional dialogue writer → Short/web-series dialogue → Feature Dialogue Writer'
  },
  {
    id: 'cinematographer',
    name: 'Cinematographer',
    cluster: 'Camera & Visuals',
    summary: 'Shapes story emotion through lens choice, camera movement, framing, light ratios and visual texture.',
    responsibilities: ['Design visual mood & lens language', 'Light interiors/exteriors for story emotion', 'Compose expressive frames & movement', 'Coordinate camera & lighting crew'],
    skills: ['Light shaping & exposure', 'Color & contrast psychology', 'Framing & blocking', 'Lens optics', 'Technical reliability'],
    tools: ['Cinema cameras', 'Prime & anamorphic lenses', 'Light meter', 'LED/Tungsten fixtures', 'Shot-plan apps'],
    resources: ['Recreate 3 distinct moods (warm nostalgia, noir tension, crisp realism) using only one desk lamp & bedsheet'],
    project: 'Shoot a 60-second visual mood reel with zero dialogue telling a sunrise-to-night emotional story.',
    roadmap: 'Still photography → Camera/lighting tests → AC / Gaffer assistant → Short-film Cinematographer → Feature Cinematographer'
  },
  {
    id: 'dop',
    name: 'Director of Photography (DOP)',
    cluster: 'Camera & Visuals',
    summary: 'Heads the camera and lighting departments on set, turning the director’s vision into consistent theatrical imagery.',
    responsibilities: ['Lead look-development & pre-production color tests', 'Supervise Camera, Grip & Lighting teams', 'Safeguard exposure, continuity & schedule speed', 'Guide DI color grading alongside colorist'],
    skills: ['Visual leadership', 'On-set speed & precision', 'LUT/color pipeline knowledge', 'Technical troubleshooting', 'Cross-department communication'],
    tools: ['ARRI/RED/Sony cinema systems', 'False color/waveforms', 'Pre-vis lighting diagrams', 'DaVinci Resolve look prep'],
    resources: ['Master waveform/false-color exposure checks and lighting floor plans'],
    project: 'Build a complete 1-scene lookbook: floor plan, overhead lighting diagram, lens list and mood frames.',
    roadmap: '2nd AC → 1st AC / Focus Puller → Camera Operator / Associate DOP → Indie DOP → Commercial/Feature DOP'
  },
  {
    id: 'assistant-director',
    name: 'Assistant Director (AD)',
    cluster: 'Direction & Production',
    summary: 'The logistical engine of the film set—bridging creative plans with schedules, crew safety and daily execution.',
    responsibilities: ['Break down scripts by cast, props & locations', 'Prepare daily stripboards & call sheets', 'Manage on-set timing, background extras & lock-ups', 'Keep every department synced & safe'],
    skills: ['Extreme organization', 'Calm communication under pressure', 'Scheduling foresight', 'Empathy & firmness', 'Set safety awareness'],
    tools: ['Call-sheet templates', 'StudioBinder / Movie Magic Scheduling', 'Spreadsheets', 'Walkie-talkie set etiquette'],
    resources: ['Practice breaking down a 3-page script into props, costumes, extras and estimated shoot time'],
    project: 'Create a complete mock Call Sheet and Shot Schedule for a 1-day, 2-location short film shoot.',
    roadmap: 'Production PA / Set Runner → 3rd AD → 2nd AD → 1st AD / Chief Associate Director → Director'
  },
  {
    id: 'music-director',
    name: 'Music Director / Composer',
    cluster: 'Audio & Music',
    summary: 'Elevates emotional arcs through original songs, recurring themes, orchestral palettes and background scoring.',
    responsibilities: ['Create thematic motifs & sonic identity', 'Score scenes to picture with rhythmic precision', 'Collaborate with lyricists, singers & sound designers', 'Deliver stems for final theatrical mix'],
    skills: ['Melody & harmonic craft', 'Picture-spotting intuition', 'Indian classical/folk + global fusion awareness', 'DAW production & live recording'],
    tools: ['Logic Pro / Cubase / Ableton / FL Studio', 'Sample libraries & live instruments', 'SMPTE timecode workflow'],
    resources: ['Download a royalty-free short clip and compose 2 completely different scores (thriller vs. heartwarming)'],
    project: 'Compose a 90-second leitmotif piece with a quiet intro, tension build and triumphant climax.',
    roadmap: 'Home studio demos → Short-film scoring → Music programmer/arranger → Independent singles/OTT → Feature Music Director'
  },
  {
    id: 'editor',
    name: 'Editor',
    cluster: 'Post-Production',
    summary: 'Performs the "final rewrite" of a movie—shaping pace, emotion, eye-trace, performance timing and structure.',
    responsibilities: ['Organize footage, sync audio & build assemblies', 'Refine performance beats & emotional rhythm', 'Collaborate with director on rough & fine cuts', 'Lock picture for sound, VFX & color grading'],
    skills: ['Story rhythm & intuition', 'Performance empathy', 'Ruthless pacing discipline', 'Media management', 'Calm iteration'],
    tools: ['DaVinci Resolve', 'Adobe Premiere Pro', 'Avid Media Composer', 'Final Cut Pro'],
    resources: ['Practice Walter Murch’s Rule of Six: Emotion > Story > Rhythm > Eye-trace > 2D plane > 3D space'],
    project: 'Recut a public-domain short film into a 45-second high-tension trailer using pacing and sound.',
    roadmap: 'DIT/Data Wrangler → Assistant Editor → Trailer/Digital Editor → Short/Web Editor → Feature Editor'
  },
  {
    id: 'art-director',
    name: 'Art Director',
    cluster: 'Visual World',
    summary: 'Executes physical spaces, props, set dressing and architectural authenticity that ground the story world.',
    responsibilities: ['Draft set plans & dressing lists', 'Source authentic regional props & textures', 'Manage construction painters, carpenters & stand-by props', 'Ensure set continuity & camera readiness'],
    skills: ['Spatial design', 'Cultural/historical research', 'Material budgeting', 'Visual detail', 'Team coordination'],
    tools: ['SketchUp / CAD basics', 'Moodboards', 'Prop continuity logs', 'Color swatch kits'],
    resources: ['Photograph everyday rooms and list 10 props that tell the resident’s story without dialogue'],
    project: 'Design a complete prop & dressing moodboard for a middle-class family home across 3 time periods.',
    roadmap: 'Art intern / Prop runner → On-set Dresser → Assistant Art Director → Art Director'
  },
  {
    id: 'producer',
    name: 'Producer',
    cluster: 'Leadership & Business',
    summary: 'Turns a creative dream into a financed, staffed, legally protected, finished and globally distributed motion picture.',
    responsibilities: ['Develop scripts & assemble creative talent', 'Plan realistic budgets & financing', 'Oversee contracts, rights, schedules & safety', 'Guide marketing, festival strategy & distribution'],
    skills: ['Story judgment', 'Financial discipline', 'Negotiation & contracts', 'Risk management', 'Audience intuition'],
    tools: ['Budgeting spreadsheets / Movie Magic Budgeting', 'Pitch decks', 'Schedule & contract trackers'],
    resources: ['Learn basics of copyright, option agreements, music rights and recoupment waterfalls'],
    project: 'Build a realistic 5-slide Pitch Deck + line-item micro-budget for an original 10-minute short film.',
    roadmap: 'Production assistant → Production coordinator → Line Producer → Creative Producer → Feature Producer'
  },
  {
    id: 'sound-designer',
    name: 'Sound Designer',
    cluster: 'Audio & Music',
    summary: 'Builds the immersive sonic world—atmospheres, foley, impacts, dialogue clarity and theatrical spatial dynamics.',
    responsibilities: ['Clean & polish production dialogue (or ADR)', 'Design ambient spaces & narrative sound cues', 'Direct foley & creative effect layering', 'Supervise 5.1 / Dolby Atmos final mix'],
    skills: ['Active ear for detail', 'Acoustic & EQ craft', 'Emotional storytelling with silence', 'Technical mixing standards'],
    tools: ['Pro Tools', 'Reaper / Fairlight', 'iZotope RX', 'Field recorders & boom mics'],
    resources: ['Walk with your eyes closed for 2 minutes and list every distant, mid and close sound layer'],
    project: 'Replace 100% of audio on a 60-second muted clip using only self-recorded room tones and foley.',
    roadmap: 'Boom operator → Sync sound assistant → Foley/Edit assistant → Re-recording mixer → Sound Designer'
  },
  {
    id: 'production-designer',
    name: 'Production Designer',
    cluster: 'Visual World',
    summary: 'Conceives the entire aesthetic architecture of a film alongside the director and DOP—worlds, palettes and eras.',
    responsibilities: ['Define overall visual world & color script', 'Align Art, Costume, Props & Locations', 'Oversee concept art & key set builds', 'Coordinate practical sets with VFX extensions'],
    skills: ['Architecture & design history', 'Color psychology', 'Concept art direction', 'Budget-smart imagination', 'Leadership'],
    tools: ['Photoshop / Blender concepts', 'Physical scale models', 'Material sample decks', 'Color scripts'],
    resources: ['Compare how color palettes shift across Act I, II and III in acclaimed dramas and sci-fi films'],
    project: 'Create a 3-act Color Script & Visual World board for an original Indian sci-fi or historical concept.',
    roadmap: 'Architecture/Art student → Set Designer → Art Director → Production Designer'
  },
  {
    id: 'costume-designer',
    name: 'Costume Designer',
    cluster: 'Visual World',
    summary: 'Reveals character class, era, psychology and evolution silently through fabric, fit, weave and wear.',
    responsibilities: ['Break down costume charts by scene & continuity', 'Research authentic regional textiles & periods', 'Collaborate on palette with Production Designer & DOP', 'Handle distressing, aging & fittings'],
    skills: ['Textile & cultural knowledge', 'Character psychology', 'Color harmony on camera', 'Continuity discipline', 'Budgeting'],
    tools: ['Lookbooks & swatch binders', 'Digital illustration apps', 'Continuity photo logs'],
    resources: ['Study how Indian regional weaves (handloom, cotton, silk, khadi) communicate geography and era instantly'],
    project: 'Design 3 progressive outfits for a single protagonist showing their Act I, II and III transformation.',
    roadmap: 'Fashion/Styling assistant → Set Costumer → Associate Costume Designer → Costume Designer'
  },
  {
    id: 'makeup-artist',
    name: 'Makeup & Hair Artist',
    cluster: 'Visual World',
    summary: 'Shapes realism, beauty, aging, weather effects and prosthetic transformations that survive sharp HD/4K lenses.',
    responsibilities: ['Design natural or dramatic character looks', 'Maintain strict scene-to-scene continuity', 'Execute sweat, rain, dust, injury & aging realism', 'Prioritize actor skin safety & hygiene'],
    skills: ['Skin undertone & camera lighting sense', 'Continuity precision', 'Prosthetics / SFX basics', 'Hygiene & calm professionalism'],
    tools: ['HD/4K camera-friendly kits', 'Continuity photo tablets', 'SFX sculpting basics'],
    resources: ['Test how tungsten, daylight and neon lighting alter foundation tones on camera'],
    project: 'Create a natural-look to weathered-journey continuity photo study on a consenting volunteer.',
    roadmap: 'Makeup course/apprenticeship → Continuity Assistant → Personal/Key Artist → Lead Designer / SFX Artist'
  },
  {
    id: 'vfx-artist',
    name: 'Visual Effects (VFX) Artist',
    cluster: 'Post-Production & Tech',
    summary: 'Extends physical cinema into seamless worlds—set extensions, creatures, weather, compositing and CG storytelling.',
    responsibilities: ['Support on-set tracking & reference capture', 'Execute roto, paint, matchmove, FX or compositing', 'Match physical lens grain, depth & lighting', 'Deliver polished theatrical shots on schedule'],
    skills: ['Eye for real-world physics & light', '3D & compositing logic', 'Patience & iteration', 'Attention to tiny flaws'],
    tools: ['Nuke', 'Blender', 'Houdini', 'Unreal Engine', 'After Effects', 'Maya'],
    resources: ['Study real shadows, lens flares, dust atmospherics and scale cues in everyday photographs'],
    project: 'Composite a seamless futuristic hologram or realistic monsoon atmosphere onto a live smartphone street shot.',
    roadmap: 'Junior Roto/Paint → Compositor / 3D Generalist → Senior Artist → CG Lead → VFX Supervisor'
  }
];

const LESSONS = [
  {
    id: 'lesson-story-screenplay',
    title: 'Story vs. Screenplay',
    module: 'Writing',
    level: 'Beginner',
    duration: '12 min',
    summary: 'A story is WHAT happens emotionally; a screenplay is HOW the audience witnesses it scene by scene in sound and image.',
    example: 'Story: An estranged daughter returns home during a storm to forgive her father. Screenplay: INT. KITCHEN — NIGHT. Rain lashes tin. She notices her childhood drawing still taped beside his medicine chart.',
    exercise: 'Write one 3-line emotional story, then convert it into a visual 6-line screenplay beat with zero explanatory voiceover.',
    diagram: 'story-screenplay',
    terms: ['Logline', 'Treatment', 'Slugline (INT./EXT.)', 'Action Line', 'Subtext']
  },
  {
    id: 'lesson-scriptwriting',
    title: 'Professional Scriptwriting Format',
    module: 'Writing',
    level: 'Beginner',
    duration: '15 min',
    summary: 'Industry format standardizes time: roughly 1 properly formatted page equals 1 minute of screen time.',
    example: 'Use Courier 12pt style: Scene Heading → Action (present tense, max 3–4 lines) → Character Name → Parenthetical (rare) → Dialogue.',
    exercise: 'Format a 2-page conversation inside an auto-rickshaw stuck in evening traffic with a hidden emotional secret.',
    diagram: 'script-page',
    terms: ['Courier 12pt', 'Scene Heading', 'Parenthetical', 'V.O. (Voice Over)', 'O.S. (Off Screen)']
  },
  {
    id: 'lesson-character-dev',
    title: 'Character Development & Arcs',
    module: 'Writing',
    level: 'Beginner',
    duration: '14 min',
    summary: 'Audiences bond with contradictions—desire vs. fear, mask vs. wound, external goal vs. inner transformation.',
    example: 'A fearless rescue driver who secretly refuses to learn how to swim after a childhood loss.',
    exercise: 'Define a protagonist with: External Want, Inner Need, Secret Fear, Defining Flaw and One Unforgettable Habit.',
    diagram: 'character-arc',
    terms: ['Protagonist', 'Antagonist', 'Want vs. Need', 'Ghost/Wound', 'Foil Character']
  },
  {
    id: 'lesson-three-act',
    title: 'Three-Act Structure & Interval Craft',
    module: 'Writing',
    level: 'Beginner',
    duration: '16 min',
    summary: 'Organize momentum cleanly: Setup (Act I) → Confrontation & Reversal (Act II) → Climax & Resolution (Act III).',
    example: 'At the 50% mark (or Indian interval point), flip the protagonist’s plan upside down so Act II Part B raises personal stakes.',
    exercise: 'Map an original 10-minute short film across 5 anchor beats: Hook, Inciting Incident, Midpoint Turn, Low Point, Climax.',
    diagram: 'three-act',
    terms: ['Inciting Incident', 'Plot Point 1', 'Midpoint / Interval', 'All Is Lost', 'Climax']
  },
  {
    id: 'lesson-indian-traditions',
    title: 'Indian Storytelling Traditions',
    module: 'Culture & Story',
    level: 'Beginner',
    duration: '15 min',
    summary: 'Understand Navarasa (nine emotional flavours), collective theatrical highs, family interconnectedness, song-as-emotion and regional texture.',
    example: 'A musical montage can compress 3 years of longing into 2 minutes of emotion more powerfully than 12 dialogue scenes.',
    exercise: 'Pick 3 distinct Rasas (e.g., Hasya/humor, Bhayanaka/fear, Karuna/sorrow) and plan one scene that transitions gracefully between them.',
    diagram: 'navarasa',
    terms: ['Navarasa', 'Interval Block', 'Leitmotif Song', 'Regional Idiom', 'Collective Payoff']
  },
  {
    id: 'lesson-hollywood-techniques',
    title: 'Hollywood Screenplay Techniques',
    module: 'Global Craft',
    level: 'Intermediate',
    duration: '15 min',
    summary: 'Learn visual economy, ticking clocks, plant-and-payoff setup sheets, escalating obstacles and sequence writing.',
    example: 'Plant a broken compass in page 4 as a humorous flaw; pay it off in page 75 when it unexpectedly saves the crew.',
    exercise: 'Design 3 original "plant & payoff" props for a suspenseful thriller or family drama.',
    diagram: 'plant-payoff',
    terms: ['Ticking Clock', 'Setup & Payoff', 'High Concept', 'Sequence Method', 'Show Don’t Tell']
  },
  {
    id: 'lesson-camera-angles',
    title: 'Camera Angles & Shot Sizes',
    module: 'Camera',
    level: 'Beginner',
    duration: '14 min',
    summary: 'Angle changes power: Low angle gives heroic scale, High angle creates vulnerability, Eye-level fosters honesty, Dutch tilt signals unease.',
    example: 'Start a tense interrogation at wide Eye-level, shift to tighter Close-Ups, end on an Extreme Close-Up of trembling fingers.',
    exercise: 'Photograph one friend from 6 sizes (EWS, WS, MS, MCU, CU, ECU) and notice how each changes their emotional feel.',
    diagram: 'shot-sizes',
    terms: ['Extreme Wide (EWS)', 'Medium Close-Up (MCU)', 'Close-Up (CU)', 'Over-the-Shoulder (OTS)', 'POV Shot']
  },
  {
    id: 'lesson-cinematography',
    title: 'Cinematography & Lighting Basics',
    module: 'Camera',
    level: 'Beginner',
    duration: '18 min',
    summary: 'Light creates mood, depth and separation using Key light (main), Fill light (softens shadows) and Back/Rim light (separates subject from background).',
    example: 'High-key soft light suits joyful comedy/family drama; Low-key dramatic contrast suits noir thrillers and intense confrontations.',
    exercise: 'Shoot a 20-second portrait indoors using only window light—first facing the window, then 90° side-lit—and compare emotion.',
    diagram: 'three-point-light',
    terms: ['Key Light', 'Fill Light', 'Rim/Back Light', 'Aspect Ratio', 'Color Temperature']
  },
  {
    id: 'lesson-shot-division',
    title: 'Shot Division & Coverage',
    module: 'Direction',
    level: 'Beginner',
    duration: '12 min',
    summary: 'Break each scene into motivated shots before arriving on set so editors have seamless emotional choices without wasting shoot time.',
    example: 'Master Shot (geography) → Two-shot (relationship) → OTS singles (tension) → Inserts (key prop) → Reaction close-ups.',
    exercise: 'Write a 7-shot division list for a 1-minute tea-shop conversation ending in a quiet betrayal.',
    diagram: 'coverage-flow',
    terms: ['Master Shot', '180-Degree Rule', 'Shot/Reverse Shot', 'Cutaway / Insert', 'Continuity']
  },
  {
    id: 'lesson-storyboarding',
    title: 'Storyboarding & Pre-Visualization',
    module: 'Direction',
    level: 'Beginner',
    duration: '12 min',
    summary: 'Simple stick-figure frames communicate camera framing, movement arrows and composition to crew faster than paragraphs of talk.',
    example: 'Use a solid rectangle for frame, simple silhouette for actor, bold arrow for camera dolly or pan direction.',
    exercise: 'Draw 6 simple storyboard boxes for an exciting chase or surprising reveal—no artistic perfection required.',
    diagram: 'storyboard-grid',
    terms: ['Frame Aspect', 'Motion Arrow', 'Blocking Map', 'Animatic', 'Pre-vis']
  },
  {
    id: 'lesson-editing',
    title: 'Film Editing & Rhythm',
    module: 'Post-Production',
    level: 'Beginner',
    duration: '15 min',
    summary: 'Every cut asks a question or reveals a new feeling. Master J-cuts (audio leads picture), L-cuts (audio trails picture) and Match cuts.',
    example: 'Cutting from a spinning ceiling fan in a cramped room straight to a helicopter rotor transforms time and space instantly.',
    exercise: 'Edit a 30-second morning routine using at least 1 J-cut, 1 L-cut and 1 action match cut.',
    diagram: 'j-l-cut',
    terms: ['J-Cut', 'L-Cut', 'Match Cut', 'Jump Cut', 'Rough Cut vs Fine Cut']
  },
  {
    id: 'lesson-music',
    title: 'Music Composition for Cinema',
    module: 'Audio',
    level: 'Beginner',
    duration: '12 min',
    summary: 'Cinema music shouldn’t duplicate what the audience already sees—it reveals the hidden emotion beneath the frame.',
    example: 'Use a gentle, warm melody during a tense scene to create haunting irony instead of loud horror chords.',
    exercise: 'Spot 3 key moments in your favorite short scene: where music should ENTER, where it should DROP to silence, and why.',
    diagram: 'waveform-arc',
    terms: ['Leitmotif', 'Spotting Session', 'Underscore', 'Temp Track', 'Diegetic Music']
  },
  {
    id: 'lesson-sound-design',
    title: 'Sound Design Essentials',
    module: 'Audio',
    level: 'Beginner',
    duration: '14 min',
    summary: 'Layer four sonic pillars: Dialogue, Room Tone/Ambience, Foley (physical touch) and Creative FX/Hits.',
    example: 'A distant train whistle over silence communicates loneliness instantly with zero lines of dialogue.',
    exercise: 'Record 60 seconds of pure local ambience in 3 different times of day and compare their emotional texture.',
    diagram: 'sound-layers',
    terms: ['Room Tone', 'Foley', 'ADR', 'Sync Sound', 'Ambience Bed']
  },
  {
    id: 'lesson-pre-production',
    title: 'Pre-Production Pipeline',
    module: 'Production',
    level: 'Beginner',
    duration: '13 min',
    summary: 'Movies are saved in prep: locked script, casting, table reads, recce, storyboards, permits, budget and realistic call sheets.',
    example: 'One calm hour of tech recce prevents four panicked hours waiting for sun direction changes on shoot day.',
    exercise: 'Assemble a 1-page pre-production checklist for a zero-budget weekend short film.',
    diagram: 'pipeline-flow',
    terms: ['Tech Recce', 'Script Breakdown', 'Call Sheet', 'Casting Sheet', 'Table Read']
  },
  {
    id: 'lesson-production',
    title: 'On-Set Production Discipline',
    module: 'Production',
    level: 'Beginner',
    duration: '13 min',
    summary: 'Understand call times, slate clapping, sound rolling, safety protocols, DIT card backup (3-2-1 rule) and respectful crew communication.',
    example: 'Never wipe a camera memory card until footage is verified on at least 2 independent backup drives.',
    exercise: 'Practice calling a clean film set roll sequence: "Quiet on set → Roll Sound → Roll Camera → Marker → Action → Cut".',
    diagram: 'set-etiquette',
    terms: ['Slate / Clapperboard', 'DIT Backup', 'Continuity', 'Safety Briefing', 'Wrap Report']
  },
  {
    id: 'lesson-post-production',
    title: 'Post-Production Workflow',
    module: 'Post-Production',
    level: 'Beginner',
    duration: '14 min',
    summary: 'Move methodically: Ingest & backup → Sync → Assembly → Director’s Cut → Picture Lock → Sound/VFX/Music → DI Color Grade → Master DCP.',
    example: 'Lock picture before final sound mix and color grading so costly rework stays minimal.',
    exercise: 'Create a tidy folder structure on your computer for a mock short film (01_FOOTAGE, 02_AUDIO, 03_PROJECT, 04_EXPORTS).',
    diagram: 'post-flow',
    terms: ['Picture Lock', 'DI Color Grading', 'Proxy Editing', 'VFX Plate', 'DCP Master']
  },
  {
    id: 'lesson-distribution',
    title: 'Film Festivals & Distribution',
    module: 'Business',
    level: 'Intermediate',
    duration: '14 min',
    summary: 'Explore theatrical releases, OTT licensing, short-film platforms, film festivals, sales agents and digital creator monetization.',
    example: 'A smart festival strategy starts with Premiere requirements, crisp subtitles, EPK (press kit), poster and a 60-second trailer.',
    exercise: 'Draft an Electronic Press Kit (EPK) outline: Logline, Director’s Statement, Tech Specs, Bio and Poster Concept.',
    diagram: 'distribution-map',
    terms: ['EPK', 'Premiere Status', 'Sales Agent', 'OTT Window', 'Subtitling (SRT)']
  }
];

const PORTFOLIO_TEMPLATES = [
  {
    profession: 'Actor',
    items: ['Clean Headshots (Neutral, Smiling, Character — natural light)', '60–90s Contrast Self-Tape / Showreel', '30s Slate Introduction (Name, Age range, Height, City, Languages)', '1-page Acting Resume & Special Skills', 'Official social/contact card (no sensitive private docs)']
  },
  {
    profession: 'Anchor / Host',
    items: ['90s Hosting Reel (Intro Hook + Interview + Live Stage + News/Promo)', '20s Voice-only MP3 sample', 'Clean Portrait Photos (Traditional & Modern Smart)', 'List of Spoken Languages & Show Formats', 'Sample Event Cue-Sheet / Hosting Script']
  },
  {
    profession: 'Director',
    items: ['2–3 Finished Short Films (clickable Vimeo/YouTube links)', 'Director’s Showreel (60–120s visual mood highlights)', '1–2 Original Pitch Decks / Lookbooks', 'Clear Director’s Statement describing your voice', 'Crew Credits & Festival Laurels (if any)']
  },
  {
    profession: 'Writer',
    items: ['2 Polished Screenplay Samples (10-page short + first 15 pages of feature/pilot)', 'Logline Sheet (5 original registered concepts)', '1-Page Series Bible or Treatment', 'SWA/Copyright registration reference note (do not post full unwatermarked IP publicly)', 'Genres & Languages mastered']
  },
  {
    profession: 'Cinematographer / DOP',
    items: ['90s Cinematography Reel (best lighting & framing)', 'Before/After Lighting Breakdown Slides', 'Camera/Lens/Software Familiarity List', 'Short Film & Indie Credits', 'Visual Mood Stills Gallery']
  },
  {
    profession: 'Singer',
    items: ['2 Contrasting Unedited Live Vocals (classical/folk + contemporary)', 'Clean Studio Demo Links (MP3/WAV)', 'Vocal Range & Languages List', 'Live Stage Performance Clip', 'Brief Musical Bio']
  },
  {
    profession: 'Dancer',
    items: ['60s Freestyle Clip + 90s Choreographed Routine', 'Clear Full-Frame Camera Shot (feet visible)', 'Styles List (Classical, Folk, Contemporary, Hip-hop)', 'Group/Stage Experience Clips', 'Performance Photos']
  },
  {
    profession: 'Content Creator',
    items: ['3 Best Original Videos highlighting Hook, Retention & Voice', 'Audience Niche & Language Focus', 'Clean Media Kit (average reach, skills, formats)', 'Original Scripted Sketch or Mini-Doc Sample', 'Contact Email']
  }
];

const SAFETY_GUIDELINES = [
  {
    title: 'Never Pay "Registration" or "Guaranteed Role" Fees',
    detail: 'Legitimate production houses, casting directors and official TV reality shows do NOT demand upfront money, portfolio packages or bribes in exchange for auditions or selection.'
  },
  {
    title: 'Verify Every Audition Independently',
    detail: 'Cross-check casting announcements on the production company’s verified official website, verified social accounts or trusted industry databases before traveling or sending personal files.'
  },
  {
    title: 'Protect Your Identity & Personal Safety',
    detail: 'Never share Aadhaar/PAN/bank details or intimate photos during initial auditions. Meet unknown contacts only in public offices with a trusted friend or family member.'
  },
  {
    title: 'No Platform Can Guarantee Entry',
    detail: 'Star Director provides original creative tools, learning roadmaps and verified general guidance—never fake casting calls, paid promises or guaranteed selection in films or reality shows.'
  },
  {
    title: 'Protect Your Original Scripts',
    detail: 'Register original scripts and story concepts with recognized bodies (such as SWA India or the Copyright Office) before pitching full documents to third parties.'
  }
];

const OFFICIAL_INFO_LINKS = [
  { name: 'FTII Pune (Film & Television Institute of India)', url: 'https://www.ftii.ac.in', note: 'Official national film institute' },
  { name: 'SRFTI Kolkata (Satyajit Ray Film & TV Institute)', url: 'https://srfti.ac.in', note: 'Official national film institute' },
  { name: 'NSD New Delhi (National School of Drama)', url: 'https://nsd.gov.in', note: 'Official national theatre & acting institute' },
  { name: 'NFDC India & Film Bazaar', url: 'https://www.nfdcindia.com', note: 'Official national film development corporation' },
  { name: 'IFFI Goa (International Film Festival of India)', url: 'https://www.iffigoa.org', note: 'Official international festival' },
  { name: 'Screenwriters Association (SWA India)', url: 'https://www.swaindia.org', note: 'Official script registration & writer rights info' }
];

module.exports = {
  INDUSTRIES,
  STORY_FLAVOURS,
  STORY_SCALES,
  LANGUAGES,
  HOLLYWOOD_CONCEPTS,
  HOLLYWOOD_GENRES,
  ROADMAPS,
  REALITY_SHOWS,
  BIGG_BOSS_GUIDE,
  ANCHORING_TRACKS,
  ANCHORING_SKILLS,
  DEPARTMENTS,
  LESSONS,
  PORTFOLIO_TEMPLATES,
  SAFETY_GUIDELINES,
  OFFICIAL_INFO_LINKS
};
