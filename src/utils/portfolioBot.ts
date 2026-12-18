import { portfolioData, type Certification, type Project } from '../data/portfolio';

export type BotAction =
  | { type: 'open-project'; label: string; project: Project }
  | { type: 'scroll'; label: string; targetId: string }
  | { type: 'link'; label: string; href: string }
  | { type: 'copy-email'; label: string };

export interface BotReply {
  text: string;
  bullets?: string[];
  actions?: BotAction[];
  suggestions?: string[];
  isPrivacyNotice?: boolean;
}

const PERSONAL_PRIVACY_PATTERNS: RegExp[] = [
  /\b(how old|your age|his age|age\b|birthday|birth\s?date|born\b|zodiac|horoscope|mbti)\b/i,
  /\b(phone|cell|mobile|telephone|whatsapp|viber|telegram|contact number|phone number)\b/i,
  /\b(home address|street address|where (does he|do you) live|exact address|house|condo|barangay|zip code)\b/i,
  /\b(girlfriend|boyfriend|partner|dating|married|single|relationship|crush|love life|wife|husband|ex\b)\b/i,
  /\b(family|parents|mother|father|mom|dad|sister|brother|sibling|pet|dog|cat)\b/i,
  /\b(salary|net worth|income|bank|money|allowance|rich|poor|how much do you make)\b/i,
  /\b(height|weight|tall|look like|handsome|religion|political|politics|vote|beliefs)\b/i,
  /\b(instagram|ig\b|tiktok|facebook|fb\b|twitter|x account|snapchat|discord|messenger)\b/i,
  /\b(password|secret|private|personal life|personal info|favorite food|favorite anime|favorite movie|hobby|hobbies)\b/i,
];

const PROJECT_ALIASES: Record<string, string[]> = {
  verde: [
    'verde',
    'prj-01',
    'prj01',
    'hydroponic',
    'hydroponics',
    'lettuce',
    'vegetation',
    'thesis',
    'ads1115',
    'gsm',
    'yolov8',
    'yolo',
    'random forest',
  ],
  'ro-water-control': [
    'ro water',
    'ro unit',
    'ro units',
    'prj-02',
    'prj02',
    'closed-loop',
    'closed loop',
    'water quality',
    'alkaline',
    'tds',
    'ph sensor',
  ],
  'index-0-map': [
    'index 0',
    'index0',
    'prj-03',
    'prj03',
    'student services',
    'campus map',
    'leaflet',
  ],
  'solaris-nexus': [
    'solaris',
    'nexus',
    'prj-04',
    'prj04',
    'wuthering',
    'echo build',
    'sonata',
    'ocr',
    'tesseract',
  ],
  chorusglyph: [
    'chorusglyph',
    'chorus',
    'prj-05',
    'prj05',
    'lyric',
    'lyrics',
    'lrclib',
    'romaniz',
    'chrome extension',
    'youtube sync',
    'indexeddb',
  ],
  murmuration: [
    'murmuration',
    'prj-06',
    'prj06',
    'flow-field',
    'flow field',
    'curl-noise',
    'curl noise',
    'boids',
    'synthesizer',
    'synth',
    'audiovisual',
    'particle',
  ],
  synack: [
    'synack',
    'syn-ack',
    'prj-07',
    'prj07',
    'protocol',
    'protocols',
    'packet',
    'wireshark',
    'outage',
    'forensic',
    'bgp',
    'telemetry',
  ],
  inkblade: [
    'inkblade',
    'prj-08',
    'prj08',
    'murim',
    'wuxia',
    'sekiro',
    'rpg',
    'three.js',
    'threejs',
    'glsl',
    'citadel',
    'posture',
    'sword',
    'bosses',
  ],
};

function normalize(input: string): string {
  return input.toLowerCase().trim();
}

function shortTitle(project: Project): string {
  return project.title.split('—')[0].split(':')[0].trim();
}

function buildProjectActions(project: Project): BotAction[] {
  const actions: BotAction[] = [
    { type: 'open-project', label: `Inspect ${project.code}`, project },
  ];
  if (project.liveUrl) {
    actions.push({ type: 'link', label: 'Live Demo', href: project.liveUrl });
  }
  if (project.repoUrl) {
    actions.push({ type: 'link', label: 'GitHub Repo', href: project.repoUrl });
  }
  return actions;
}

function buildProjectReply(project: Project, q: string): BotReply {
  const name = shortTitle(project);
  const actions = buildProjectActions(project);

  // Sub-intent A: Project-specific GitHub / Repo / Live Demo / Link
  if (/\b(github|repo|repository|source\s?code|live|demo|play|playable|try|url|link|website|deployed)\b/.test(q)) {
    const wantsRepoOnly = /\b(github|repo|repository|source\s?code)\b/.test(q) && !/\b(live|demo|play|try)\b/.test(q);
    const wantsLiveOnly = /\b(live|demo|play|playable|try|website|deployed)\b/.test(q) && !/\b(github|repo|source)\b/.test(q);

    if (wantsRepoOnly) {
      if (project.repoUrl) {
        return {
          text: `Here is the public GitHub repository for ${project.code} (${name}): ${project.repoUrl}`,
          bullets: project.liveUrl ? [`Live demo is also deployed at ${project.liveUrl}`] : undefined,
          actions,
          suggestions: [`What tech stack does ${name} use?`, 'Show all GitHub repos', 'Live demos?'],
        };
      }
      return {
        text: `${project.code} (${name}) does not have a public GitHub repository linked in the portfolio yet. You can inspect its full architecture, specs, and gallery directly in the case study modal.`,
        bullets: project.statusNote ? [project.statusNote] : [`Category: ${project.category}`],
        actions,
        suggestions: ['Show his GitHub repos', `What tech stack does ${name} use?`, 'Live demos?'],
      };
    }

    if (wantsLiveOnly) {
      if (project.liveUrl) {
        return {
          text: `${project.code} (${name}) is live and playable/accessible right now at ${project.liveUrl}`,
          bullets:
            project.id === 'synack'
              ? ['Also mirrored on GitHub Pages at https://briansager.github.io/SynAck/']
              : project.repoUrl
                ? [`Open-source code available on GitHub (${project.repoUrl})`]
                : undefined,
          actions,
          suggestions: [`${name} tech stack?`, 'Show all live demos', 'Show his GitHub'],
        };
      }
      return {
        text: `${project.code} (${name}) doesn't have a public live web demo linked${project.category.includes('Embedded') ? ' since it is a physical hardware prototype' : ' yet'}. You can inspect its full breakdown and screenshots below.`,
        bullets: project.statusNote ? [project.statusNote] : undefined,
        actions,
        suggestions: ['Show all live demos', `What tech stack does ${name} use?`, 'Show all projects'],
      };
    }

    // Both or generic "link"
    const linksSummary: string[] = [];
    if (project.liveUrl) linksSummary.push(`Live Demo: ${project.liveUrl}`);
    if (project.repoUrl) linksSummary.push(`GitHub Repo: ${project.repoUrl}`);
    if (linksSummary.length === 0) {
      linksSummary.push('No external live URL or public repo is listed yet; full case study and gallery are inside the portfolio.');
    }

    return {
      text: `Here are the available portfolio links for ${project.code} · ${name}:`,
      bullets: linksSummary,
      actions,
      suggestions: [`${name} tech stack?`, 'Show his GitHub', 'Show all live demos'],
    };
  }

  // Sub-intent B: Project-specific Metrics / Accuracy / Performance / Scale / Numbers
  if (
    /\b(accuracy|map|metric|metrics|stat|stats|benchmark|performance|fps|fast|speed|response|time|how many|count|number of|size|scale|boss|bosses|enemy|enemies|protocol|protocols|test|tests|validation|images|readings|milestones|modes|languages)\b/.test(
      q,
    )
  ) {
    const bullets: string[] = [];

    if (project.metrics && project.metrics.length > 0) {
      bullets.push(...project.metrics.map((m) => `${m.label}: ${m.value}`));
    }
    if (project.id === 'verde') {
      bullets.push('Random Forest classifier: ~5,000 sensor readings with 100% 5-fold cross-validation on Raspberry Pi 5');
    } else if (project.id === 'synack') {
      bullets.push(
        '39 interactive L2/L3/L4/L7 internet protocols',
        '5 forensic "Debug the Outage" incident scenarios',
        'Live network controls: Latency (0–500ms), Jitter (0–150ms), Packet Loss (0–40%)',
        '50-language i18n with automatic RTL layout flipping (ar, he, ur, fa)',
      );
    } else if (project.id === 'murmuration') {
      bullets.push(
        '60 FPS HiDPI Canvas 2D engine with zero-allocation Int32Array spatial hashing',
        '5 live-switchable physics modes (Murmuration, Vortex, Boids, Harmonic Grid, Gravity Wells)',
        'Built-in polyphonic Web Audio synth: 4 musical scales, 3 timbres, 5 curated presets',
      );
    } else if (project.id === 'chorusglyph') {
      bullets.push(
        '4 romanized languages: Japanese, Chinese, Korean, and Thai',
        'Validation: 318 passing tests, passing TypeScript checks, production + Chrome/Edge Manifest V3 extension builds',
      );
    } else if (project.id === 'ro-water-control') {
      bullets.push('Validated against 7 system objectives covering pH & TDS thresholds, relay actuation, and recirculation');
    } else if (project.id === 'solaris-nexus') {
      bullets.push('Scores 5-Echo builds from S to D grade using character-specific stat weights + on-device Tesseract.js OCR');
    } else if (project.id === 'inkblade') {
      bullets.push(
        '60 FPS traversal via adaptive 840m × 840m terrain patch & 280m LOD culling',
        '152 roaming encounters, 2 walled villages (48 buildings, 30 NPCs), 36 POIs, 42 chests, 3 Faction Citadels',
      );
    } else if (project.statusNote) {
      bullets.push(project.statusNote);
    }

    return {
      text: `Key numbers & verified metrics for ${project.code} · ${name}:`,
      bullets,
      actions,
      suggestions: [`What tech stack does ${name} use?`, `Brian's role in ${name}?`, 'Show all projects'],
    };
  }

  // Sub-intent C: Project-specific Tech Stack / Hardware / Sensors / Languages
  if (/\b(stack|tech|technologies|tools|hardware|sensor|sensors|built with|made with|written in|language|languages|library|libraries|framework|components|parts)\b/.test(q)) {
    const bullets: string[] = [`Core stack: ${project.stack.join(' · ')}`];
    if (project.id === 'verde') {
      bullets.push('Hardware wiring: Raspberry Pi 5, camera module, ADS1115 ADC, water-quality sensors, GSM module, and relay-controlled pumps.');
    } else if (project.id === 'ro-water-control') {
      bullets.push('Hardware build: Arduino Uno, pH & TDS sensor boards, I2C LCD readout, relays, pumps, status LEDs, and custom-soldered enclosure.');
    } else if (project.id === 'index-0-map') {
      bullets.push('Architecture: React frontend + Leaflet interactive map backed by Flask (Python) and PostgreSQL SQL schemas.');
    } else if (project.id === 'solaris-nexus') {
      bullets.push('100% client-side OCR via Tesseract.js (zero server uploads), deployed from GitHub to Vercel.');
    } else if (project.id === 'chorusglyph') {
      bullets.push('Browser storage & sync: IndexedDB local caching + optional Chrome/Edge Manifest V3 extension for YouTube.');
    } else if (project.id === 'murmuration') {
      bullets.push('Browser APIs: HTML5 Canvas 2D, Web Audio API polyphonic synth, and MediaRecorder (.webm capture) with zero backend.');
    } else if (project.id === 'synack') {
      bullets.push('Custom SVG dual-lane Bézier topology, zero-dependency recursive-descent Wireshark filter parser, and Web Audio telemetry.');
    } else if (project.id === 'inkblade') {
      bullets.push('Three.js + GLSL shaders, Vanilla JS engine, procedural skeletal rigging & Sobel PBR texture generator, and binary ID3v2/ID3v1 audio parser.');
    }

    return {
      text: `${project.code} (${name}) is built with ${project.stack.join(', ')}.`,
      bullets,
      actions,
      suggestions: [`${name} metrics?`, `${name} live demo?`, 'Show all technical skills'],
    };
  }

  // Sub-intent D: Project-specific Role / Team / Solo / Contribution
  if (/\b(role|solo|team|group|alone|contribution|what did brian do|responsibilit|led|co-developed)\b/.test(q)) {
    return {
      text: `Brian's role and contributions on ${project.code} · ${name}:`,
      bullets: project.highlights,
      actions,
      suggestions: [`${name} tech stack?`, `${name} metrics?`, 'Show all projects'],
    };
  }

  // Sub-intent E: Default crisp project overview
  const metricLine =
    project.metrics && project.metrics.length > 0
      ? `Metrics: ${project.metrics.map((m) => `${m.value} (${m.label})`).join(' · ')}`
      : null;

  const bullets: string[] = [
    `Category: ${project.category}${project.period ? ` · ${project.period}` : ''}`,
    `Stack: ${project.stack.join(', ')}`,
  ];
  if (metricLine) bullets.push(metricLine);
  if (project.statusNote) bullets.push(project.statusNote);
  if (project.highlights[0]) bullets.push(project.highlights[0]);

  return {
    text: `${project.code} · ${project.title}: ${project.summary}`,
    bullets,
    actions,
    suggestions: [`${name} metrics?`, `${name} tech stack?`, 'Show all projects'],
  };
}

function findMatchedProjectsByQuery(q: string): Project[] {
  const scored: { project: Project; score: number }[] = [];

  for (const project of portfolioData.projects) {
    let score = 0;
    const aliases = PROJECT_ALIASES[project.id] ?? [];

    for (const alias of aliases) {
      if (q.includes(alias)) {
        score += alias.length >= 6 ? 10 : 6;
      }
    }

    if (q.includes(project.code.toLowerCase())) score += 14;
    if (q.includes(project.id.toLowerCase())) score += 14;

    if (score > 0) {
      scored.push({ project, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.project);
}

function formatCertLine(c: Certification): string {
  const parts = [c.title, c.issuer];
  if (c.date) parts.push(c.date);
  return parts.join(' · ');
}

export const STARTER_QUESTIONS: string[] = [
  'Current roles & experience?',
  'Show me his GitHub',
  'What is VERDE’s accuracy?',
  'List his certifications',
  'What is his GPA?',
  'Personal portfolio archive?',
];

export function answerPortfolioQuestion(rawQuestion: string): BotReply {
  const q = normalize(rawQuestion);
  const {
    profile,
    projects,
    skills,
    education,
    certifications,
    involvement,
    supplementaryDesign,
  } = portfolioData;

  if (!q) {
    return {
      text: `I'm X-Sager. Ask me specific questions from ${profile.name}'s portfolio: GitHub repos, live demos, VERDE metrics, GPA, certifications, or internship availability.`,
      suggestions: STARTER_QUESTIONS.slice(0, 4),
    };
  }

  // 1. STRICT PERSONAL PRIVACY GUARDRAIL (never answer personal/private questions)
  if (PERSONAL_PRIVACY_PATTERNS.some((pattern) => pattern.test(q))) {
    return {
      isPrivacyNotice: true,
      text: `X-Sager only shares professional information from Brian's portfolio, with no personal or private details. You can ask about his projects, GitHub repos, tech stack, GPA & honors, ${certifications.length} certifications, or internship availability.`,
      suggestions: ['Show me his GitHub', 'What is his GPA?', 'What is VERDE’s accuracy?', 'Internship status?'],
    };
  }

  // 2. GREETINGS / BOT IDENTITY ("who are you?", "what is X-Sager?", "hi", "help")
  if (
    /^(hi|hello|hey|yo|sup|good\s?(morning|afternoon|evening)|help|what can you do|commands?)\b/.test(q) ||
    /\b(who are you|what are you|your name|x-?sager)\b/.test(q)
  ) {
    return {
      text: "Hello! I'm X-Sager, Brian James S. Sager's portfolio assistant. Ask me about his current roles at FlyRank AI and Oikos Technologies, his projects (SynAck, Index 0, VERDE), GitHub repos, GPA, certifications, or resume.",
      suggestions: STARTER_QUESTIONS.slice(0, 4),
    };
  }

  // 2b. CURRENT EXPERIENCE / ROLES (FlyRank AI + Oikos Technologies)
  if (
    /\b(flyrank|oikos|experience|current role|current roles|work experience|job|jobs|associate|working at|where does he work)\b/.test(
      q,
    )
  ) {
    return {
      text: `${profile.name} currently holds two active remote technical roles alongside his Computer Engineering degree:`,
      bullets: profile.experiences.flatMap((exp) => [
        `${exp.role} at ${exp.company} (${exp.status} · ${exp.mode}): ${exp.summary}`,
      ]),
      actions: [
        { type: 'scroll', label: 'View Experience', targetId: 'top' },
        { type: 'link', label: 'LinkedIn', href: profile.links.linkedin },
        { type: 'link', label: 'Resume (PDF)', href: profile.links.resume },
      ],
      suggestions: ['Show me his GitHub', 'What is VERDE’s accuracy?', 'List his certifications'],
    };
  }

  // 2c. PERSONAL / CREATIVE PORTFOLIO ARCHIVE
  if (/\b(personal portfolio|creative archive|creative portfolio|old portfolio|archive)\b/.test(q)) {
    return {
      text: `Brian's preserved Personal & Creative Portfolio archive is hosted at ${profile.links.personalPortfolioUrl}.`,
      bullets: [
        'Features his interactive dark-mode archive, project orbit, and creative web experiments.',
      ],
      actions: [
        { type: 'link', label: 'Open Personal Portfolio', href: profile.links.personalPortfolioUrl },
        { type: 'scroll', label: 'View Archive Link', targetId: 'about-contact' },
      ],
      suggestions: ['Current roles & experience?', 'Show me his GitHub', 'List his certifications'],
    };
  }

  // 3. SPECIFIC PROJECT MATCH FIRST (so "SynAck GitHub", "VERDE accuracy", "InkBlade bosses" stay laser-focused!)
  const matchedProjects = findMatchedProjectsByQuery(q);
  if (matchedProjects.length === 1) {
    return buildProjectReply(matchedProjects[0], q);
  }
  if (matchedProjects.length > 1 && /\b(project|projects|build|built|tell me about|explain|what is|compare|stack|demo|repo|github)\b/.test(q)) {
    return {
      text: `I found ${matchedProjects.length} projects matching your question:`,
      bullets: matchedProjects.map((p) => `${p.code} · ${shortTitle(p)}: ${p.summary}`),
      actions: matchedProjects.slice(0, 3).map((p) => ({
        type: 'open-project',
        label: `Inspect ${p.code}`,
        project: p,
      })),
      suggestions: matchedProjects.slice(0, 3).map((p) => `Tell me about ${shortTitle(p)}`),
    };
  }

  // 4. SPECIFIC DIRECT LINKS & PROFILE LOOKUPS (split cleanly instead of one generic dump!)
  const repoProjects = projects.filter((p) => Boolean(p.repoUrl));
  const liveProjects = projects.filter((p) => Boolean(p.liveUrl));

  // 4a. GitHub / Repos / Source code
  if (/\b(github|git\s?hub|repo|repos|repository|repositories|source\s?code|open[\s-]?source)\b/.test(q)) {
    return {
      text: `Brian's GitHub profile is github.com/briansager. He has ${repoProjects.length} public repositories featured directly in this portfolio:`,
      bullets: repoProjects.map(
        (p) => `${p.code} · ${shortTitle(p)}: ${p.repoUrl?.replace('https://github.com/', '')}`,
      ),
      actions: [
        { type: 'link', label: 'GitHub Profile', href: profile.links.github },
        ...repoProjects.map((p) => ({
          type: 'link' as const,
          label: shortTitle(p),
          href: p.repoUrl as string,
        })),
      ],
      suggestions: ['Show live demos', 'Tell me about SynAck', 'Tell me about InkBlade'],
    };
  }

  // 4b. Live Demos / Deployed Apps / Playable
  if (/\b(live\s?demo|live\s?demos|demos?|deployed|playable|try\s+his|try\s+out|live\s+links?|live\s+apps?)\b/.test(q)) {
    return {
      text: `Brian has ${liveProjects.length} live deployed web apps you can launch right in your browser:`,
      bullets: liveProjects.map(
        (p) => `${p.code} · ${shortTitle(p)}: ${p.subtitle || p.summary}`,
      ),
      actions: liveProjects.map((p) => ({
        type: 'link',
        label: `${shortTitle(p)} Demo`,
        href: p.liveUrl as string,
      })),
      suggestions: ['Show me his GitHub', 'Tell me about Murmuration', 'Tell me about InkBlade'],
    };
  }

  // 4c. LinkedIn
  if (/\blinkedin\b/.test(q)) {
    return {
      text: `Here is ${profile.name}'s LinkedIn profile (${profile.degree} at ${profile.institution} · ${profile.availabilityBadge}).`,
      actions: [
        { type: 'link', label: 'Open LinkedIn', href: profile.links.linkedin },
        { type: 'link', label: 'Resume (PDF)', href: profile.links.resume },
      ],
      suggestions: ['Show me his GitHub', 'Email address?', 'Internship status?'],
    };
  }

  // 4d. Resume / CV
  if (/\b(resume|cv|curriculum vitae|pdf)\b/.test(q)) {
    return {
      text: `You can view or download ${profile.name}'s Resume (PDF) directly via the link below.`,
      bullets: [
        `${profile.degree}, ${profile.institution} (${education.expectedGraduation})`,
        `3.72 / 4.00 GPA · Ranked 3rd in Program · ${certifications.length} Verified Certifications`,
        `${projects.length} Engineering Projects across Embedded Systems, Edge AI, Networking & Web`,
      ],
      actions: [
        { type: 'link', label: 'Open Resume (PDF)', href: profile.links.resume },
        { type: 'copy-email', label: 'Copy Email' },
      ],
      suggestions: ['Show me his GitHub', 'Internship status?', 'List his certifications'],
    };
  }

  // 4e. Email
  if (/\b(email|e-mail|gmail|mail\s?address|mailto)\b/.test(q)) {
    return {
      text: `You can reach Brian by email at ${profile.links.email}.`,
      actions: [
        { type: 'copy-email', label: 'Copy Email' },
        { type: 'link', label: 'Send Email', href: `mailto:${profile.links.email}` },
      ],
      suggestions: ['Resume (PDF)?', 'Show his LinkedIn', 'Internship status?'],
    };
  }

  // 4f. Credly
  if (/\b(credly|digital\s?badges?)\b/.test(q)) {
    return {
      text: `Brian's verified badges are hosted on Credly, alongside ${certifications.length} credentials documented in this portfolio.`,
      actions: [
        { type: 'link', label: 'Open Credly Profile', href: profile.links.credly },
        { type: 'scroll', label: 'View Certificates', targetId: 'about-contact' },
      ],
      suggestions: ['List his certifications', 'Cisco certifications?', 'Oracle & AI certifications?'],
    };
  }

  // 4g. FEU Tech Briefcase / Paraverse
  if (/\b(briefcase|paraverse)\b/.test(q)) {
    return {
      text: `Here is Brian's official FEU Institute of Technology Paraverse Briefcase profile.`,
      actions: [
        { type: 'link', label: 'Open FEU Briefcase', href: profile.links.briefcase },
        { type: 'scroll', label: 'Education & Honors', targetId: 'about-contact' },
      ],
      suggestions: ['What is his GPA?', 'Show his LinkedIn', 'Show me his GitHub'],
    };
  }

  // 4h. Location
  if (/\b(location|where.*based|which country|what country|based in|philippines)\b/.test(q)) {
    return {
      text: `Brian is based in the ${profile.location} (remote-ready) and studies at ${profile.institution}.`,
      actions: [
        { type: 'copy-email', label: 'Copy Email' },
        { type: 'link', label: 'LinkedIn', href: profile.links.linkedin },
      ],
      suggestions: ['Current roles & experience?', 'When does he graduate?', 'Show me his GitHub'],
    };
  }

  // 4i. Internship / Availability / Hiring / General Contact
  if (/\b(intern|internship|ojt|available|availability|hire|hiring|contact|reach\s+out|collaborat|work with)\b/.test(q)) {
    return {
      text: `${profile.name} is currently a Backend AI Engineer Intern at FlyRank AI and a Junior IT Associate at Oikos Technologies, and is open to junior backend, software, and QA engineering opportunities.`,
      bullets: [
        `Email: ${profile.links.email}`,
        `Location: ${profile.location} (Remote-ready) · Expected Graduation: ${profile.expectedGraduation}`,
        `Focus areas: ${profile.focusAreas.join(', ')}`,
      ],
      actions: [
        { type: 'copy-email', label: 'Copy Email' },
        { type: 'link', label: 'Resume (PDF)', href: profile.links.resume },
        { type: 'link', label: 'LinkedIn', href: profile.links.linkedin },
      ],
      suggestions: ['Current roles & experience?', 'Show me his GitHub', 'What is his GPA?'],
    };
  }

  // 5. SPECIFIC ACADEMIC SUB-INTENTS (GPA, Scholarship, Honors/Rank, Graduation/School)
  if (/\b(gpa|gwa|grade|grades|grade point)\b/.test(q)) {
    return {
      text: `Brian's 3rd-year GPA is 3.72 / 4.00, ranking 3rd in the ${education.degree} program at ${profile.institution} (2025–2026).`,
      bullets: [
        'Dean’s Silver Lister · 1st–3rd Term, 2025–2026',
        'Top Performing Student, School Year 2025–2026',
      ],
      actions: [{ type: 'scroll', label: 'View Academic Record', targetId: 'top' }],
      suggestions: ['Does he have a scholarship?', 'When does he graduate?', 'List his certifications'],
    };
  }

  if (/\b(scholar|scholarship|tuition)\b/.test(q)) {
    return {
      text: `Brian holds a Financial Academic Scholarship covering 75% of tuition at ${profile.institution}.`,
      bullets: ['3rd Year GPA: 3.72 / 4.00 · Ranked 3rd in BS Computer Engineering (2025–2026)'],
      actions: [{ type: 'scroll', label: 'View Academic Record', targetId: 'top' }],
      suggestions: ['Academic honors & awards?', 'When does he graduate?', 'Tell me about VERDE'],
    };
  }

  if (/\b(dean|lister|rank|ranked|top performing|honors?|awards?|recognition|recognitions)\b/.test(q)) {
    return {
      text: `Brian's academic honors and recognitions at ${profile.institution}:`,
      bullets: education.highlights,
      actions: [{ type: 'scroll', label: 'Inspect Recognitions', targetId: 'top' }],
      suggestions: ['List his certifications', 'Leadership & organizations?', 'Tell me about VERDE'],
    };
  }

  if (/\b(graduat|class of|year level|what year|school|university|college|feu|degree|major|course|education|study|studying)\b/.test(q)) {
    return {
      text: `Brian is a 4th-year ${education.degree} student at ${education.institution} (${education.expectedGraduation}).`,
      bullets: [
        '3rd Year GPA: 3.72 / 4.00 (Ranked 3rd in the program, 2025–2026)',
        'Financial Academic Scholarship (75% tuition)',
        `Core focus: ${profile.focusAreas.join(' · ')}`,
      ],
      actions: [{ type: 'scroll', label: 'View Education', targetId: 'top' }],
      suggestions: ['Academic honors?', 'List his certifications', 'Internship status?'],
    };
  }

  // 6. CERTIFICATIONS (filtered by issuer/topic or full count/breakdown)
  if (
    /\b(cert|certs|certificate|certificates|certification|certifications|credential|credentials|badge|badges|docker|ccna|ccst|aws|oracle|hugging\s?face|edge impulse|netops|appkademiya|ibm|cybersecurity|mathworks|matlab|certiport|pearson|testmu|forage|tata|geldium|qa|quality assurance|software testing|data analytics|genai)\b/.test(
      q,
    )
  ) {
    const stopWords = new Set([
      'cert',
      'certs',
      'certificate',
      'certificates',
      'certification',
      'certifications',
      'credential',
      'credentials',
      'badge',
      'badges',
      'list',
      'his',
      'have',
      'does',
      'what',
      'show',
      'about',
      'many',
      'how',
      'all',
      'the',
      'and',
      'for',
      'any',
      'verified',
    ]);

    const keywords = q
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 2 && !stopWords.has(w));

    const specificMatches =
      keywords.length > 0
        ? certifications.filter((c) => {
            const hay = `${c.title} ${c.issuer} ${c.category} ${c.credentialId ?? ''} ${c.summary ?? ''} ${(c.skills ?? []).join(' ')}`.toLowerCase();
            return keywords.some((kw) => hay.includes(kw));
          })
        : [];

    if (specificMatches.length > 0 && specificMatches.length < certifications.length) {
      const verifyActions: BotAction[] = specificMatches
        .filter((c): c is Certification & { verificationUrl: string } => Boolean(c.verificationUrl))
        .slice(0, 2)
        .map((c) => ({
          type: 'link',
          label: `Verify ${c.title.split(' ')[0]}`,
          href: c.verificationUrl,
        }));

      return {
        text: `Brian holds ${specificMatches.length} matching verified credential${specificMatches.length === 1 ? '' : 's'}:`,
        bullets: specificMatches.map(formatCertLine),
        actions: [
          ...verifyActions,
          { type: 'scroll', label: 'Inspect Certificates', targetId: 'about-contact' },
          { type: 'link', label: 'Credly Profile', href: profile.links.credly },
        ],
        suggestions: [`Show all ${certifications.length} certifications`, 'Networking projects?', 'Technical skills'],
      };
    }

    const byCat = ['Cloud & AI', 'Networking', 'Software & Computing', 'Cybersecurity'].map((cat) => {
      const items = certifications.filter((c) => c.category === cat);
      return `${cat} (${items.length}): ${items.map((i) => i.title).join('; ')}`;
    });

    return {
      text: `Brian holds ${certifications.length} verified certifications and courses across 4 domains:`,
      bullets: byCat,
      actions: [
        { type: 'scroll', label: `View All ${certifications.length} Certificates`, targetId: 'about-contact' },
        { type: 'link', label: 'Credly Profile', href: profile.links.credly },
      ],
      suggestions: ['Cisco certifications?', 'Docker & AI certifications?', 'What is his GPA?'],
    };
  }

  // 7. SUPPLEMENTARY DESIGN WORK (Canva / Posters / Infographics / STS)
  if (/\b(canva|poster|posters|infographic|infographics|gmo|bt corn|bioprinting|bioengineering|supplementary|sts)\b/.test(q)) {
    return {
      text: `Brian's supplementary visual design archive (${supplementaryDesign.items.length} Canva items): ${supplementaryDesign.note}`,
      bullets: supplementaryDesign.items.map((item) => `${item.title}: ${item.alt}`),
      actions: [{ type: 'scroll', label: 'View in Credentials', targetId: 'credentials' }],
      suggestions: ['Show all projects', 'List his certifications', 'Show me his GitHub'],
    };
  }

  // 8. LEADERSHIP / INVOLVEMENT / SEMINARS / CPEO
  if (
    /\b(leader|leadership|involvement|org|organization|club|cpeo|seminar|seminars|workshop|workshops|event|events|organizer|activity|activities|openai|codex)\b/.test(
      q,
    )
  ) {
    const bullets = involvement.flatMap((item) => {
      const base = `${item.title} (${item.roleAndDate}): ${item.description}`;
      return item.subItems ? [base, ...item.subItems.map((s) => `Workshop: ${s}`)] : [base];
    });

    return {
      text: "Here is Brian's academic leadership, CpEO membership, and technical workshop involvement:",
      bullets,
      actions: [{ type: 'scroll', label: 'Jump to Credentials', targetId: 'credentials' }],
      suggestions: ['What is his GPA?', 'List his certifications', 'Tell me about VERDE'],
    };
  }

  // 9. CATEGORY-FILTERED PROJECT QUERIES & COUNTS
  if (/\b(featured|best|flagship|main|top)\s+(project|work|build)\b/.test(q) || /\bthesis\b/.test(q)) {
    return buildProjectReply(projects[0], q);
  }

  if (/\b(hardware|embedded|iot|sensor|sensors|pcb|circuit|solder|raspberry|arduino)\b/.test(q) && /\b(project|projects|build|built|work|make|made)\b/.test(q)) {
    const hw = projects.filter((p) => p.skillDomains.includes('embedded'));
    return {
      text: `Brian has built ${hw.length} hardware & embedded systems prototypes:`,
      bullets: hw.map((p) => `${p.code} · ${shortTitle(p)}: ${p.stack.slice(0, 5).join(', ')}`),
      actions: hw.map((p) => ({ type: 'open-project', label: `Inspect ${p.code}`, project: p })),
      suggestions: ['What is VERDE’s accuracy?', 'Tell me about RO Water Control', 'Embedded skills?'],
    };
  }

  if (/\b(ai|ml|machine learning|computer vision|cv|edge ai)\b/.test(q) && /\b(project|projects|build|built|work)\b/.test(q)) {
    const aiProjects = projects.filter((p) => p.skillDomains.includes('ai-cv') || p.id === 'solaris-nexus');
    return {
      text: `Brian's AI & computer-vision-related builds (${aiProjects.length}):`,
      bullets: aiProjects.map((p) => `${p.code} · ${shortTitle(p)}: ${p.summary}`),
      actions: aiProjects.map((p) => ({ type: 'open-project', label: `Inspect ${p.code}`, project: p })),
      suggestions: ['What is VERDE’s accuracy?', 'Oracle & AI certifications?', 'What are his core skills?'],
    };
  }

  if (/\b(network|networking|security|cyber)\b/.test(q) && /\b(project|projects|build|built|work)\b/.test(q)) {
    const net = projects.filter((p) => p.skillDomains.includes('networking-cloud'));
    return {
      text: `Brian's networking-related builds (${net.length}):`,
      bullets: net.map((p) => `${p.code} · ${shortTitle(p)}: ${p.summary}`),
      actions: net.map((p) => ({ type: 'open-project', label: `Inspect ${p.code}`, project: p })),
      suggestions: ['SynAck protocols & metrics?', 'Cisco certifications?', 'Show me his GitHub'],
    };
  }

  if (
    /\b(web|software|full[\s-]?stack|frontend|react|game|3d|audio|all)\s+(project|projects|builds?|work)\b/.test(q) ||
    /\b(how many projects|projects|portfolio|what has he built|what did he build|show.*work)\b/.test(q)
  ) {
    const filtered = /\b(web|software|full[\s-]?stack|frontend)\b/.test(q)
      ? projects.filter((p) => p.category === 'Software & Web')
      : /\b(game|3d)\b/.test(q)
        ? projects.filter((p) => p.id === 'inkblade' || p.id === 'murmuration')
        : projects;

    return {
      text: `Brian's portfolio features ${filtered.length} engineering project${filtered.length === 1 ? '' : 's'} (${projects.length} total across hardware, Edge AI, networking, and web):`,
      bullets: filtered.map((p) => `${p.code} · ${shortTitle(p)} (${p.category})`),
      actions: [
        { type: 'scroll', label: 'Browse Selected Work', targetId: 'work' },
        { type: 'open-project', label: 'Inspect VERDE', project: projects[0] },
        { type: 'open-project', label: 'Inspect SynAck', project: projects[6] },
      ],
      suggestions: ['What is VERDE’s accuracy?', 'Show live demos', 'Show me his GitHub'],
    };
  }

  // 10. SPECIFIC SKILL / TECH STACK VERIFICATION ("Does he know Python / React / C++ / AutoCAD / Rust?")
  const allSkillEntries = skills.flatMap((group) =>
    group.items.map((item) => ({ item, group })),
  );
  const directSkillHits = allSkillEntries.filter(({ item }) => {
    const lower = item.toLowerCase();
    return (
      q.includes(lower) ||
      (lower === 'c++' && /\bcpp\b/.test(q)) ||
      (lower === 'javascript' && /\bjs\b/.test(q)) ||
      (lower === 'typescript' && /\bts\b/.test(q)) ||
      (lower === 'esp' && /\besp32\b/.test(q)) ||
      (lower === 'postgresql' && /\bpostgres\b/.test(q)) ||
      (lower === 'pcb & cad design' && /\b(pcb|cad)\b/.test(q)) ||
      (lower === '3d modeling' && /\b3d\b/.test(q)) ||
      (lower === 'html/css' && /\b(html|css)\b/.test(q))
    );
  });

  if (directSkillHits.length > 0) {
    const uniqueNames = Array.from(new Set(directSkillHits.map((h) => h.item)));
    const matchingProjects = projects.filter((p) => {
      const hay = `${p.stack.join(' ')} ${p.tags.join(' ')} ${p.summary}`.toLowerCase();
      return (
        uniqueNames.some((n) => hay.includes(n.toLowerCase())) ||
        directSkillHits.some((h) => p.skillDomains.includes(h.group.id))
      );
    });

    return {
      text: `Yes, ${uniqueNames.join(', ')} ${uniqueNames.length === 1 ? 'is' : 'are'} part of Brian's portfolio skill set.`,
      bullets: [
        ...directSkillHits.map((h) => `${h.item} · ${h.group.title} (${h.group.pin})`),
        ...(matchingProjects.length > 0
          ? [
              `Used in: ${matchingProjects
                .slice(0, 4)
                .map((p) => `${p.code} ${shortTitle(p)}`)
                .join(', ')}`,
            ]
          : []),
      ],
      actions: [
        { type: 'scroll', label: 'View Selected Work', targetId: 'work' },
        ...(matchingProjects[0]
          ? [{ type: 'open-project' as const, label: `Inspect ${matchingProjects[0].code}`, project: matchingProjects[0] }]
          : []),
      ],
      suggestions: ['Show all technical skills', 'Show me his GitHub', 'List his certifications'],
    };
  }

  if (/\b(does he know|do you know|experience with|familiar with|can he use|proficient in|use\s+\w+\?)\b/.test(q)) {
    return {
      text: `That specific skill isn't explicitly listed in Brian's portfolio. Here are his 6 documented technical domains:`,
      bullets: skills.map((g) => `${g.title}: ${g.items.join(', ')}`),
      actions: [{ type: 'scroll', label: 'View Selected Work', targetId: 'work' }],
      suggestions: ['Show all projects', 'List his certifications', 'Current roles & experience?'],
    };
  }

  // 11. GENERAL SKILLS / TECH STACK OVERVIEW
  if (/\b(skill|skills|stack|tech|technologies|languages|tools|framework|frameworks|hardware|embedded|ai|vision|cloud)\b/.test(q)) {
    return {
      text: `Brian's portfolio spans ${skills.length} technical domains from embedded hardware to full-stack backend systems:`,
      bullets: skills.map((g) => `${g.title}: ${g.items.join(', ')}`),
      actions: [{ type: 'scroll', label: 'View Selected Work', targetId: 'work' }],
      suggestions: ['What is VERDE’s accuracy?', 'Show me his GitHub', 'List his certifications'],
    };
  }

  // 12. ABOUT BRIAN / WHO IS BRIAN / SUMMARY / BIO
  if (/\b(who is|about brian|about him|introduce|introduction|summary|profile|bio|background|focus|engineer)\b/.test(q)) {
    return {
      text: `${profile.name} is a 4th-year ${profile.degree} student at ${profile.institution} (Class of 2027, 3.72/4.00 GPA, ranked 3rd in the program). ${profile.bio}`,
      bullets: [
        `Focus areas: ${profile.focusAreas.join(' · ')}`,
        `Portfolio highlights: ${projects.length} builds (led by VERDE at 96.67% mAP@0.5) & ${certifications.length} verified certifications`,
        `Status: ${profile.availabilityBadge}`,
      ],
      actions: [
        { type: 'open-project', label: 'Inspect Flagship (VERDE)', project: projects[0] },
        { type: 'link', label: 'Resume (PDF)', href: profile.links.resume },
        { type: 'link', label: 'GitHub', href: profile.links.github },
      ],
      suggestions: ['Show me his GitHub', 'What is his GPA?', 'Show live demos'],
    };
  }

  // 13. FALLBACK IF PROJECT MATCHED INDIRECTLY
  if (matchedProjects.length > 0) {
    return buildProjectReply(matchedProjects[0], q);
  }

  // 14. POLITE OUT-OF-SCOPE REDIRECT
  return {
    text: "X-Sager can only answer questions using facts from Brian's portfolio. Try asking about his GitHub, live demos, VERDE accuracy, InkBlade bosses, GPA, scholarship, certifications, or internship availability.",
    suggestions: STARTER_QUESTIONS.slice(0, 4),
  };
}
