export interface StatItem {
  value: string;
  label: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectGalleryGroup {
  title: string;
  images: ProjectImage[];
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  period?: string;
  category: 'Embedded & Edge AI' | 'Embedded Systems' | 'Software & Web';
  featured?: boolean;
  summary: string;
  stack: string[];
  tags: string[];
  skillDomains: string[];
  highlights: string[];
  metrics?: ProjectMetric[];
  galleries?: ProjectGalleryGroup[];
  statusNote?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillGroup {
  id: string;
  pin: string;
  title: string;
  items: string[];
}

export type CertificationCategory =
  | 'Cloud & AI'
  | 'Networking'
  | 'Software & Computing'
  | 'Cybersecurity';

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  category: CertificationCategory;
  badgeSrc?: string;
  certificateSrc?: string;
  lightBadgeBg?: boolean;
  // TODO: Add verificationUrl for each credential if you want direct external verification links
  verificationUrl?: string;
  summary?: string;
  skills?: string[];
}

export interface RecognitionItem {
  title: string;
  imageSrc: string;
  alt: string;
}

export interface InvolvementItem {
  category: string;
  title: string;
  organization?: string;
  roleAndDate: string;
  description: string;
  subItems?: string[];
}

export interface SupplementaryDesignItem {
  title: string;
  imageSrc: string;
  alt: string;
}

export const portfolioData = {
  profile: {
    name: 'Brian James S. Sager',
    shortName: 'BRIAN.SAGER',
    eyebrow: 'Computer Engineering · FEU Tech · Class of 2027',
    headlineLead: 'Building at the intersection of',
    headlineAccent: 'hardware, AI & software.',
    bio: 'I develop embedded and IoT systems, deploy machine learning at the edge, and build software tools. I enjoy taking projects from circuit-level implementation to working prototypes and user-facing applications.',
    focusAreas: ['Embedded Systems', 'Edge AI', 'IoT', 'Software Development'],
    degree: 'BS Computer Engineering',
    institution: 'FEU Institute of Technology',
    location: 'Philippines',
    expectedGraduation: 'September 2027',
    availabilityBadge: 'Seeking Internship Opportunities',
    availabilityDetail: 'Open to internship opportunities and collaborative engineering projects.',
    portraitSrc: '/assets/images/brian-james-sager.png',
    portraitAlt: 'Portrait of Brian James S. Sager',
    logoSrc: '/assets/favicon.svg',
    // TODO: Add a short phone number or city if you want them shown in the profile card
    links: {
      email: 'brianjames.sager@gmail.com',
      github: 'https://github.com/briansager',
      linkedin: 'https://www.linkedin.com/in/brianjamessager/',
      // TODO: Optionally replace with a local PDF in /assets/resume.pdf if you prefer self-hosting
      resume: 'https://drive.google.com/file/d/1j1gN5e4bcDv6skbp8YWYmEVY2mq6qcPW/view?usp=drive_link',
      briefcase: 'https://paraverse.feutech.edu.ph/briefcase/profile/706113202T',
      credly: 'https://www.credly.com/users/brian-james-sager',
    },
  },

  stats: [
    { value: '96.67%', label: 'YOLOv8 mAP@0.5 · VERDE' },
    { value: '4.9 sec', label: 'System response · verified' },
    { value: '3rd', label: 'Program rank · 2025–26' },
    { value: '3.72 / 4.00', label: 'Academic GPA' },
  ] as StatItem[],

  projects: [
    {
      id: 'verde',
      code: 'PRJ-01',
      title: 'VERDE — Vegetation Environment Real-time Detection Engine',
      subtitle: 'Featured Thesis Project',
      period: '2026–27',
      category: 'Embedded & Edge AI',
      featured: true,
      summary:
        'A hydroponics monitoring system combining water-quality sensors and computer vision to assess plant and nutrient conditions, then deliver confidence-scored recommendations and alerts.',
      stack: ['Raspberry Pi 5', 'YOLOv8', 'Random Forest', 'Python', 'ADS1115', 'GSM', 'Relay Control'],
      tags: ['IoT', 'Embedded Systems', 'YOLOv8', 'Random Forest', 'Raspberry Pi 5'],
      skillDomains: ['programming', 'embedded', 'ai-cv', 'networking-cloud'],
      metrics: [
        { value: '96.67%', label: 'YOLOv8 mAP@0.5' },
        { value: '4.9 s', label: 'Max response time' },
        { value: '20 / 20', label: 'Verified combinations' },
        { value: '2,200', label: 'Training images' },
      ],
      highlights: [
        'Led a four-member thesis team in building a functioning hydroponics prototype with sensor–vision fusion.',
        'Trained YOLOv8 on 2,200 images (96.67% mAP@0.5) and a Random Forest classifier on approximately 5,000 sensor readings (100% 5-fold cross-validation), then deployed both on Raspberry Pi 5.',
        'Built and wired sensors, camera, ADS1115, relay-controlled pumps, and associated hardware; performed soldering and circuit testing, configured Raspberry Pi OS, and helped teammates establish remote access.',
      ],
      galleries: [
        {
          title: 'Prototype hardware',
          images: [
            { src: '/assets/images/verde-rack.jpg', alt: 'VERDE Full rack', caption: 'Full rack' },
            { src: '/assets/images/verde-pi-box.jpg', alt: 'VERDE Pi 5 + GSM + relays', caption: 'Pi 5 + GSM + relays' },
            { src: '/assets/images/verde-sensor-box.jpg', alt: 'VERDE Sensor box', caption: 'Sensor box' },
            { src: '/assets/images/verde-relay-box.jpg', alt: 'VERDE Pump + relay box', caption: 'Pump + relay box' },
          ],
        },
        {
          title: 'Computer vision & dashboard',
          images: [
            { src: '/assets/images/verde-yolo.jpg', alt: 'VERDE YOLOv8 detection', caption: 'YOLOv8 detection' },
            { src: '/assets/images/verde-dashboard.jpg', alt: 'VERDE Live readings + RF status', caption: 'Live readings + RF status' },
          ],
        },
        {
          title: 'Monitoring visualizations',
          images: [
            { src: '/assets/images/verde-ph-crop.jpg', alt: 'VERDE pH trend', caption: 'pH trend' },
            { src: '/assets/images/verde-ec-crop.jpg', alt: 'VERDE EC trend', caption: 'EC trend' },
            { src: '/assets/images/verde-turbidity-crop.jpg', alt: 'VERDE Turbidity trend', caption: 'Turbidity trend' },
            { src: '/assets/images/verde-water-temp.jpg', alt: 'VERDE Water temp trend', caption: 'Water temp trend' },
            { src: '/assets/images/verde-humidity.jpg', alt: 'VERDE Humidity trend', caption: 'Humidity trend' },
          ],
        },
      ],
      // TODO: Add repoUrl or liveUrl/documentation link for VERDE if publicly available
    },
    {
      id: 'ro-water-control',
      code: 'PRJ-02',
      title: 'Closed-Loop Water Quality Control System for RO Units (pH and TDS)',
      category: 'Embedded Systems',
      summary:
        'Working Arduino closed-loop controller that monitors pH and TDS and automatically runs RO or alkaline filtration until water is within safe limits.',
      stack: ['Arduino Uno', 'C++', 'pH & TDS Sensors', 'I2C LCD', 'Relay Control', 'Soldering'],
      tags: ['Arduino', 'C++', 'Sensors', 'Hardware'],
      skillDomains: ['programming', 'embedded'],
      highlights: [
        'Built and soldered the hardware for a working Arduino system that monitors pH and TDS and automatically runs RO or alkaline filtration until water is within safe limits.',
        'Reviewed the Arduino code against the project’s 7 objectives (threshold checks, relay control, recirculation) and designed the containers and materials.',
      ],
      galleries: [
        {
          title: 'Hardware & readout',
          images: [
            {
              src: '/assets/images/ro-enclosure.jpg',
              alt: 'Closed-loop water quality controller enclosure with pumps and reservoir',
              caption: 'Enclosure, pumps, and reservoir',
            },
            {
              src: '/assets/images/ro-electronics.jpg',
              alt: 'Inside the controller showing relays, pH and TDS boards, and status LEDs',
              caption: 'Relays, pH and TDS boards, status LEDs',
            },
            {
              src: '/assets/images/ro-lcd.jpg',
              alt: 'Controller LCD showing water quality status',
              caption: 'LCD status readout',
            },
          ],
        },
      ],
      // TODO: Add period and repoUrl for Closed-Loop Water Quality Control System if available
    },
    {
      id: 'index-0-map',
      code: 'PRJ-03',
      title: 'Index 0 Student Services Map',
      subtitle: 'Web-Based Student Services Map',
      category: 'Software & Web',
      summary:
        'Co-developed a web-based student services map with relational SQL schemas, interactive Leaflet mapping, and validated navigation workflows.',
      stack: ['React', 'Flask (Python)', 'PostgreSQL', 'Leaflet', 'Git', 'GitHub', 'Flowcharting', 'Manual QA Testing'],
      tags: ['React', 'Flask', 'PostgreSQL', 'Leaflet'],
      skillDomains: ['programming', 'web', 'db-tools'],
      highlights: [
        'Co-developed a web-based student services map, organizing the SQL tables and planning features through a system flowchart.',
        'Ran manual QA testing against the project objectives and delivered the full demo.',
        'Helped validate the map’s navigation and the project’s overall navigation and usability.',
      ],
      galleries: [
        {
          title: 'Interface overview',
          images: [
            { src: '/assets/images/index0-filter-1.jpg', alt: 'Index 0 student services map interface, image segment 1', caption: 'Interface overview · 01' },
            { src: '/assets/images/index0-filter-2.jpg', alt: 'Index 0 student services map interface, image segment 2', caption: 'Interface overview · 02' },
            { src: '/assets/images/index0-filter-3.jpg', alt: 'Index 0 student services map interface, image segment 3', caption: 'Interface overview · 03' },
          ],
        },
      ],
      // TODO: Add period, liveUrl, and repoUrl for Index 0 Student Services Map if available
    },
    {
      id: 'solaris-nexus',
      code: 'PRJ-04',
      title: 'Solaris Nexus: Wuthering Waves Echo Build Scorer',
      category: 'Software & Web',
      summary:
        'Open-source solo web app that scores five-Echo builds using character-specific stat weights, detects active Sonata set bonuses, and includes client-side OCR.',
      stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Tesseract.js', 'Git', 'GitHub', 'Vercel'],
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'OCR'],
      skillDomains: ['programming', 'web', 'db-tools'],
      highlights: [
        'Built an open-source web app as a solo project that scores five-Echo builds using character-specific stat weights, detects active Sonata set bonuses, and grades each build from S to D.',
        'Added in-browser OCR (Tesseract.js) so Echo screenshots are read on the user’s device with no server upload. The parser is still being improved.',
        'Designed the data model and a mobile-responsive, game-style dark UI, with automatic deployment from GitHub to Vercel.',
      ],
      liveUrl: 'https://wuthering-waves-build-tracker.vercel.app/',
      repoUrl: 'https://github.com/briansager/SolarisNexus',
      galleries: [
        {
          title: 'Interface & features',
          images: [
            { src: '/assets/images/solaris-nexus-1.png', alt: 'Solaris Nexus five-Echo build scorer and stat weight dashboard', caption: 'Five-Echo build scorer and stat weight dashboard' },
            { src: '/assets/images/solaris-nexus-2.png', alt: 'Solaris Nexus on-device Tesseract.js OCR screenshot reader', caption: 'On-device Tesseract.js OCR screenshot reader' },
            { src: '/assets/images/solaris-nexus-3.png', alt: 'Solaris Nexus Sonata set bonus detection and S-D grade breakdown', caption: 'Sonata set bonus detection and S–D grade breakdown' },
          ],
        },
      ],
    },
    {
      id: 'chorusglyph',
      code: 'PRJ-05',
      title: 'ChorusGlyph: Multilingual Lyric Workspace',
      category: 'Software & Web',
      summary:
        'Web app and optional Chrome/Edge extension for reading, romanizing, and synchronizing timed lyrics across Japanese, Chinese, Korean, and Thai with YouTube playback.',
      stack: ['React', 'TypeScript', 'Vite', 'IndexedDB', 'Chrome Extension Manifest V3', 'Vercel'],
      tags: ['React', 'TypeScript', 'IndexedDB', 'Chrome Extension'],
      skillDomains: ['programming', 'web', 'db-tools'],
      highlights: [
        'Built a web app for reading and following lyrics with romanization support for Japanese, Chinese, Korean, and Thai. Users can enter lyrics manually, load local LRC files, or search LRCLIB and review results before applying them.',
        'An optional Chrome/Edge extension synchronizes timed lyrics with YouTube playback, including pause, seek, and song-change handling.',
        'Added manual timing offsets, provider comparison, editable readings, and local IndexedDB caching, with language-aware formatting that improves romanized lyric spacing while preserving provider output and user corrections.',
        'The workspace is being refined to bring lyrics into view sooner and make everyday controls easier to access.',
      ],
      galleries: [
        {
          title: 'Interface & features',
          images: [
            { src: '/assets/images/chorusglyph-1.png', alt: 'ChorusGlyph synchronized lyrics view with romanized readings', caption: 'Synchronized lyrics view with romanized readings' },
            { src: '/assets/images/chorusglyph-2.png', alt: 'ChorusGlyph LRCLIB search and YouTube Chrome/Edge extension sync', caption: 'LRCLIB search and YouTube Chrome/Edge extension sync' },
            { src: '/assets/images/chorusglyph-3.png', alt: 'ChorusGlyph timing offset controls and editable reading panel', caption: 'Timing offset controls and editable reading panel' },
          ],
        },
      ],
      statusNote:
        'Active development. Latest reported validation: 318 passing tests, successful TypeScript checks, and production and extension builds.',
      // TODO: Add liveUrl and repoUrl for ChorusGlyph once public
    },
    {
      id: 'murmuration',
      code: 'PRJ-06',
      title: 'Murmuration',
      subtitle: 'Interactive Audiovisual Flow-Field & Web Audio Synthesizer',
      category: 'Software & Web',
      summary:
        'A zero-backend, browser-based audiovisual instrument that pairs a 60fps particle physics engine with a native Web Audio polyphonic synthesizer and real-time music choreography.',
      stack: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Framer Motion',
        'HTML5 Canvas 2D',
        'Web Audio API',
        'MediaRecorder API',
      ],
      tags: ['React', 'TypeScript', 'Canvas 2D', 'Web Audio', 'MediaRecorder'],
      skillDomains: ['programming', 'web', 'db-tools'],
      highlights: [
        'High-Performance Canvas Engine: Runs 5 live-switchable physics modes (Murmuration, Vortex, Boids, Harmonic Grid, Gravity Wells) using a coarse 2D curl-noise flow grid, zero-allocation Int32Array spatial hashing, batched draw calls, and deltaTime-normalized HiDPI rendering.',
        'Native Web Audio Synth & Music Choreography: Features a built-in polyphonic ambient synth (4 musical scales, 3 timbres, master compressor) alongside real-time reactivity for System/Tab audio, Microphone, and local Audio/MP4 video files—complete with a centered scrubbable player hub and beat/visualizer-spike synced radial waves.',
        'Zero-Cost Sharing & Capture: Encodes full audiovisual patches into URL hashes (#patch=...) with zero backend, plus 5 curated presets, distraction-free Zen Mode, and 1-click client-side .webm video+audio recording via canvas.captureStream() and MediaRecorder.',
      ],
      liveUrl: 'https://briansager.github.io/Murmuration/',
      repoUrl: 'https://github.com/briansager/Murmuration',
      galleries: [
        {
          title: 'Interface & features',
          images: [
            { src: '/assets/images/murmuration-1.png', alt: 'Murmuration real-time 60fps curl-noise particle flow field', caption: 'Real-time 60fps curl-noise particle flow field' },
            { src: '/assets/images/murmuration-2.png', alt: 'Murmuration embedded VisualizerHub player with beat-synced radial waves', caption: 'Embedded VisualizerHub player with beat-synced radial waves' },
            { src: '/assets/images/murmuration-3.png', alt: 'Murmuration ControlDock with Web Audio synth and multi-mode physics controls', caption: 'ControlDock with Web Audio synth and multi-mode physics controls' },
          ],
        },
      ],
    },
    {
      id: 'synack',
      code: 'PRJ-07',
      title: 'SynAck',
      subtitle: 'Interactive Network Protocol Simulator & Telemetry Console',
      category: 'Software & Web',
      summary:
        'An interactive network telemetry console and packet-level protocol simulator featuring 39 internet protocols, cinematic SVG topology animations, Wireshark-style filtering, forensic outage debugging, and 50-language i18n with RTL support.',
      stack: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Framer Motion',
        'SVG',
        'Web Audio API',
        'Networking',
      ],
      tags: ['React', 'TypeScript', 'Networking', 'SVG', 'Web Audio'],
      skillDomains: ['programming', 'web', 'networking-cloud', 'db-tools'],
      highlights: [
        '39 Interactive Protocols (Modular Registry): Full L2/L3/L4/L7 simulations across Core (TCP, UDP, IP, IPv6, BGP, DHCP, DNS, ICMP, IGMP, Ethernet, PPPoE), Application (HTTP, WebSocket, WebRTC, QUIC, SIP, RTSP, RTMP, SMTP, IMAP, POP3, FTP, SMB, Proxies, Modbus), and Security/VPN (HTTPS/TLS 1.3, SSH, WireGuard, IPsec, OpenVPN, OAuth 2.0 PKCE, mTLS, WPA3, gRPC, MQTT).',
        'Cinematic SVG Topology & Dual Parallel Lanes: Custom quadratic Bézier dual-lane directional cables (separate outbound/inbound marching-dash lanes with arrowheads), progressive node discovery, smooth auto-framing Cinematic Camera, plus Sequence Diagram and Race Comparison views.',
        'Packet X-Ray & Wireshark Display Filter: Click any frame to inspect structured L2–L7 headers and Hex/ASCII dumps, and filter captures live using a custom zero-dependency recursive-descent parser (tcp && size>100, dns, error, src:, port:).',
        '"Debug the Outage" Forensic Mode: 5 interactive incident scenarios (Expired TLS Cert, Firewall Drop on 443, DNS NXDOMAIN, TCP Reset Loop, BGP Route Leak) where users inspect failing packets to diagnose the root cause.',
        'Live Network Conditions & Shareable Scenarios: Real-time Latency (0–500ms), Jitter (0–150ms), and Packet Loss (0–40%) sliders with presets (Fiber, 4G LTE, Flaky 3G, Satellite), reliable vs. unreliable drop/retransmit physics, and URL-hash deep-linking (also mirrored on GitHub Pages at https://briansager.github.io/SynAck/).',
        '50-Language i18n + RTL & Telemetry Audio: 50 languages (English, Filipino, + top 48 global internet languages) with automatic RTL layout flipping (ar, he, ur, fa), OS-synced DAY/DARK/NIGHT themes, and a synthesized Web Audio telemetry engine.',
      ],
      liveUrl: 'https://syn-ack.vercel.app/',
      repoUrl: 'https://github.com/briansager/SynAck',
      galleries: [
        {
          title: 'Interface & features',
          images: [
            { src: '/assets/images/synack-1.png', alt: 'SynAck dual-lane SVG network topology simulating live packet flow', caption: 'Dual-lane SVG network topology simulating live packet flow' },
            { src: '/assets/images/synack-2.png', alt: 'SynAck Packet X-Ray L2-L7 inspector and Wireshark display filter', caption: 'Packet X-Ray L2–L7 inspector and Wireshark display filter' },
            { src: '/assets/images/synack-3.png', alt: 'SynAck Debug the Outage forensic incident mode and sequence view', caption: 'Debug the Outage forensic incident mode and sequence view' },
          ],
        },
      ],
    },
    {
      id: 'inkblade',
      code: 'PRJ-08',
      title: 'InkBlade',
      subtitle:
        '3D Murim Open-World Action RPG — Solo Design, Engine Architecture, Procedural Rigging, Combat AI & Shaders',
      category: 'Software & Web',
      summary:
        'A browser-playable 3D Wuxia/Murim open-world action RPG inspired by Sekiro, Shadow Fight 2, and Phantom Blade Zero—built 100% client-side across 25 milestones with a 10,000 × 10,000 open world, posture-driven melee combat, and zero backend.',
      stack: [
        'Three.js',
        'GLSL',
        'Vanilla JS',
        'Game Engine',
        'Procedural 3D',
        'Web Audio API',
        'HTML5 Canvas 2D',
        'Vite',
      ],
      tags: ['Three.js', 'GLSL', 'Game Engine', 'Procedural 3D', 'Web Audio'],
      skillDomains: ['programming', 'web', 'db-tools'],
      metrics: [
        { value: '10,000 × 10,000', label: 'Open World' },
        { value: '10', label: 'Bosses' },
        { value: '50', label: 'Enemy Archetypes' },
        { value: '300+', label: 'GPU-Instanced Disciples' },
        { value: '25', label: 'Milestones' },
      ],
      highlights: [
        'Procedural 3D Character Rigs & PBR Material Pipeline: Articulated skeletal rigs with spring-physics cloth chains, two-handed weapon grip tracking, real-time player color customization, and an offscreen-canvas procedural PBR texture generator (3×3 Sobel tangent-space normal and roughness maps).',
        'Posture-Based Martial Arts Combat & Tactical AI: 4-hit light combos, charged heavies, directional deflects/guards, 4-stage kicks, 5-tier Secret Martial Arts ultimates, ledge-mantle climbing, swimming, Smart Soft-Lock, plus 10 towering bosses (up to 2.15× scale) and 152 roaming encounters across 50 enemy archetypes with active guard/deflect counters and pack flanking.',
        '10,000 × 10,000 Adaptive Open World & GPU-Instanced Citadels: Adaptive 840m × 840m terrain patch with shader-clipped horizon mesh and 280m LOD culling for 60 FPS traversal across 4 mounts; includes 2 walled villages (48 buildings, 30 routine NPCs), 36 POIs, 42 sculpted chests, and 3 colossal Faction Citadels with Qi-barrier gauntlets and ~300 GPU-instanced (THREE.InstancedMesh) sect disciples.',
        'Minimalist Diamond HUD, Progression & Binary ID3 Audio: Phantom Blade Zero-inspired rotated-diamond HUD (◇), centralized SVG icon grids, meridian skill tree, 5-tier weapons, 5-Act Regressor Quest Log, 3-slot localStorage saves, a custom binary ID3v2/ID3v1 MP3 metadata parser for a live "Now Playing" pill, spatial Web Audio foley, and a Sumi-e Photo Mode with PNG export.',
      ],
      liveUrl: 'https://briansager.github.io/InkBlade/',
      repoUrl: 'https://github.com/briansager/InkBlade',
      galleries: [
        {
          title: 'Gameplay & systems',
          images: [
            { src: '/assets/images/inkblade-1.png', alt: 'InkBlade 10,000 x 10,000 3D Murim open world and Faction Citadel vista', caption: '10,000 × 10,000 3D Murim open world and Faction Citadel vista' },
            { src: '/assets/images/inkblade-2.png', alt: 'InkBlade posture-based melee boss combat with minimalist Diamond HUD', caption: 'Posture-based melee boss combat with minimalist Diamond HUD' },
            { src: '/assets/images/inkblade-3.png', alt: 'InkBlade meridian skill tree, inventory, and Sumi-e Photo Mode showcase', caption: 'Meridian skill tree, inventory, and Sumi-e Photo Mode showcase' },
          ],
        },
      ],
    },
  ] as Project[],

  skills: [
    {
      id: 'programming',
      pin: 'IO-01',
      title: 'Programming',
      items: ['Python', 'C++', 'Java', 'JavaScript', 'TypeScript', 'HTML/CSS', 'HDL', 'Assembly'],
    },
    {
      id: 'embedded',
      pin: 'IO-02',
      title: 'Embedded & Hardware',
      items: ['Raspberry Pi', 'Arduino', 'ESP', 'PCB & CAD design', '3D modeling', 'Circuit testing'],
    },
    {
      id: 'ai-cv',
      pin: 'IO-03',
      title: 'AI & Computer Vision',
      items: ['YOLOv8', 'OpenCV', 'PyTorch', 'scikit-learn', 'Random Forest'],
    },
    {
      id: 'web',
      pin: 'IO-04',
      title: 'Web Development',
      items: ['React', 'Flask', 'Tailwind CSS', 'Vite'],
    },
    {
      id: 'db-tools',
      pin: 'IO-05',
      title: 'Database & Tools',
      items: ['SQL', 'PostgreSQL', 'Git', 'GitHub', 'Quartus', 'AutoCAD'],
    },
    {
      id: 'networking-cloud',
      pin: 'IO-06',
      title: 'Networking & Cloud',
      items: ['Cisco networking coursework', 'AWS Academy Cloud Foundations'],
    },
  ] as SkillGroup[],

  education: {
    degree: 'BS Computer Engineering',
    institution: 'FEU Institute of Technology, Philippines',
    expectedGraduation: 'Expected graduation: September 2027',
    highlights: [
      'Financial Academic Scholarship (75% tuition)',
      '3rd Year GPA: 3.72/4.00, ranked 3rd in the program (2025–2026)',
      'Top Performing Student, School Year 2025–2026',
      'Dean’s Silver Lister · 1st–3rd Term, 2025–2026',
    ],
    recognitions: [
      {
        title: 'Top Performing Student · 2025–2026',
        imageSrc: '/assets/images/top-performing-student.png',
        alt: 'Top Performing Student recognition',
      },
      {
        title: 'Dean’s Silver Lister · Term 1',
        imageSrc: '/assets/images/deans-lister-1.webp',
        alt: "Dean's Silver Lister recognition, term 1",
      },
      {
        title: 'Dean’s Silver Lister · Term 2',
        imageSrc: '/assets/images/deans-lister-2.webp',
        alt: "Dean's Silver Lister recognition, term 2",
      },
      {
        title: 'Dean’s Silver Lister · Term 3',
        imageSrc: '/assets/images/deans-lister-3.webp',
        alt: "Dean's Silver Lister recognition, term 3",
      },
    ] as RecognitionItem[],
  },

  certifications: [
    // December 2026 Credentials (most recent first)
    {
      id: 'cert-16',
      title: 'TestMu AI Software Testing Professional Certificate',
      issuer: 'TestMu AI / LinkedIn Learning',
      date: 'Dec 15, 2026',
      credentialId: '661d74b7b637ff423aeff9b277edc955373eece8736c19e05fe9b467353f8cdd',
      category: 'Software & Computing',
      verificationUrl:
        'https://www.linkedin.com/learning/certificates/661d74b7b637ff423aeff9b277edc955373eece8736c19e05fe9b467353f8cdd',
      // TODO: Uncomment once added to public/assets/images/
      // badgeSrc: '/assets/images/cert-16.png',
      // certificateSrc: '/assets/images/certificate-16.png',
    },
    {
      id: 'cert-17',
      title: 'GenAI Powered Data Analytics Job Simulation',
      issuer: 'Tata (via Forage)',
      date: 'Dec 13, 2026',
      credentialId: '6b1e8bd2faf61708804c733d',
      category: 'Cloud & AI',
      verificationUrl:
        'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_693cf7a7528d5410e583b5f0_1765611484214_completion_certificate.pdf',
      // TODO: Uncomment once added to public/assets/images/
      // badgeSrc: '/assets/images/cert-17.png',
      // certificateSrc: '/assets/images/certificate-17.png',
    },

    // Cloud & AI Engineering
    {
      id: 'cert-03',
      title: 'Oracle Agentic AI Certified Foundations Associate',
      issuer: 'Oracle',
      date: 'Nov 24, 2026',
      credentialId: '333586950AAI26OFA',
      category: 'Cloud & AI',
      badgeSrc: '/assets/images/cert-03.png',
      certificateSrc: '/assets/images/certificate-03.png',
    },
    {
      id: 'cert-13',
      title: 'Hugging Face Agents Course – Certificate of Excellence',
      issuer: 'Hugging Face',
      date: 'Nov 2026',
      credentialId: 'briansager',
      category: 'Cloud & AI',
      badgeSrc: '/assets/images/cert-13.jpg',
      certificateSrc: '/assets/images/certificate-13.png',
      lightBadgeBg: true,
    },
    {
      id: 'cert-01',
      title: 'Edge AI – Edge Impulse',
      issuer: 'Edge Impulse',
      date: 'Nov 25, 2026',
      category: 'Cloud & AI',
      badgeSrc: '/assets/images/cert-01.png',
      certificateSrc: '/assets/images/certificate-01.png',
    },
    {
      id: 'cert-10',
      title: 'AWS Academy Graduate – Cloud Foundations',
      issuer: 'Amazon Web Services (AWS Academy)',
      category: 'Cloud & AI',
      badgeSrc: '/assets/images/cert-10.png',
      certificateSrc: '/assets/images/certificate-10.png',
    },

    // Networking & Operations
    {
      id: 'cert-02',
      title: 'Cisco Certified Support Technician (CCST) Networking',
      issuer: 'Cisco',
      date: 'Nov 26, 2026',
      category: 'Networking',
      badgeSrc: '/assets/images/cert-02.png',
      certificateSrc: '/assets/images/certificate-02.png',
      lightBadgeBg: true,
    },
    {
      id: 'cert-04',
      title: 'NetOps Certified Engineer (NTO-101)',
      issuer: 'Appkademiya',
      date: 'Nov 24, 2026',
      category: 'Networking',
      badgeSrc: '/assets/images/cert-04.png',
      certificateSrc: '/assets/images/certificate-04.png',
    },
    {
      id: 'cert-07',
      title: 'CCNA: Enterprise Networking, Security, and Automation',
      issuer: 'Cisco Networking Academy',
      category: 'Networking',
      badgeSrc: '/assets/images/cert-07.png',
      certificateSrc: '/assets/images/certificate-07.png',
    },
    {
      id: 'cert-08',
      title: 'CCNA: Switching, Routing, and Wireless Essentials',
      issuer: 'Cisco Networking Academy',
      category: 'Networking',
      badgeSrc: '/assets/images/cert-08.png',
      certificateSrc: '/assets/images/certificate-08.png',
    },
    {
      id: 'cert-09',
      title: 'CCNA: Introduction to Networks',
      issuer: 'Cisco Networking Academy',
      category: 'Networking',
      badgeSrc: '/assets/images/cert-09.png',
      certificateSrc: '/assets/images/certificate-09.png',
    },

    // Software & Scientific Computing
    {
      id: 'cert-12',
      title: 'IT Specialist – Python',
      issuer: 'Certiport / Pearson',
      category: 'Software & Computing',
      badgeSrc: '/assets/images/cert-12.png',
      certificateSrc: '/assets/images/certificate-12.png',
    },
    {
      id: 'cert-11',
      title: 'IT Specialist – Java',
      issuer: 'Certiport / Pearson',
      category: 'Software & Computing',
      badgeSrc: '/assets/images/cert-11.png',
      certificateSrc: '/assets/images/certificate-11.png',
    },
    {
      id: 'cert-14',
      title: 'Machine Learning Onramp',
      issuer: 'MathWorks',
      date: 'Nov 28, 2026',
      category: 'Software & Computing',
      badgeSrc: '/assets/images/cert-14.jpg',
      certificateSrc: '/assets/images/certificate-14.png',
      lightBadgeBg: true,
    },
    {
      id: 'cert-15',
      title: 'MATLAB Onramp',
      issuer: 'MathWorks',
      date: 'Nov 28, 2026',
      category: 'Software & Computing',
      badgeSrc: '/assets/images/cert-15.jpg',
      certificateSrc: '/assets/images/certificate-15.png',
      lightBadgeBg: true,
    },

    // Cybersecurity
    {
      id: 'cert-05',
      title: 'Cybersecurity Fundamentals',
      issuer: 'IBM',
      date: 'Nov 22, 2026',
      category: 'Cybersecurity',
      badgeSrc: '/assets/images/cert-05.png',
      certificateSrc: '/assets/images/certificate-05.png',
    },
    {
      id: 'cert-06',
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco',
      date: 'Nov 21, 2026',
      category: 'Cybersecurity',
      badgeSrc: '/assets/images/cert-06.png',
      certificateSrc: '/assets/images/certificate-06.png',
    },
  ] as Certification[],

  involvement: [
    {
      category: 'Event Organization',
      title: 'AI in Network Security',
      roleAndDate: 'Organizer · May 2026',
      description: 'Helped organize a seminar focused on AI applications in network security.',
      subItems: [
        'Automation Mindset: Think Like an Efficiency Engineer — Participant, May 2026',
        'OpenAI Campus Launch: Early Prompt Engineering — Attendee, June 2026',
        'CODEX for Technical Users (AI Campus Launch) — Attendee, June 2026',
      ],
    },
    {
      category: 'Organization',
      title: 'Computer Engineering Organization',
      organization: 'FEU Institute of Technology',
      roleAndDate: 'Member · September 2023 – present',
      description: 'Participates in organization events and activities, including CpEO: Pioneers of Progress (2025).',
    },
  ] as InvolvementItem[],

  supplementaryDesign: {
    note: 'STS group projects designed in Canva, with research input from my group.',
    items: [
      {
        title: 'GMOs in the Philippines',
        imageSrc: '/assets/images/gmo-poster.jpg',
        alt: 'Poster on Bt corn and GMOs in the Philippines',
      },
      {
        title: 'Bioprinting in Bioengineering',
        imageSrc: '/assets/images/bioprinting-poster.jpg',
        alt: 'Poster on bioprinting applications in bioengineering',
      },
      {
        title: 'Bioengineering Innovations',
        imageSrc: '/assets/images/bioengineering-innovations.jpg',
        alt: 'Infographic on bioengineering innovations in personalized health care',
      },
    ] as SupplementaryDesignItem[],
  },
};
