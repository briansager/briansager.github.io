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

export interface ProjectLayerDetails {
  heading: string;
  summary: string;
  points: string[];
  stack: string[];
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
  backend: ProjectLayerDetails;
  frontend: ProjectLayerDetails;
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

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  mode: string;
  status: string;
  logoSrc: string;
  logoAlt: string;
  summary: string;
  responsibilities: string[];
}

export interface CaseStudyProject {
  id: string;
  index: string;
  title: string;
  category: string;
  problem: string;
  role: string;
  stack: string[];
  metricValue: string;
  metricLabel: string;
  testingNote: string;
  ciPlaceholder: string;
  liveUrl?: string;
  repoUrl?: string;
  sourceNote?: string;
  images: ProjectImage[];
}

export interface AlsoBuiltItem {
  id: string;
  title: string;
  summary: string;
  stack: string;
  repoUrl: string;
  liveUrl?: string;
}

export const portfolioData = {
  profile: {
    name: 'Brian James S. Sager',
    shortName: 'Brian James S. Sager',
    roleTarget: 'Junior Backend / Software / QA Engineer',
    eyebrow: 'Junior Backend / Software / QA Engineer · Graduating Sep 2027',
    headlineLead: 'Backend APIs and systems built',
    headlineAccent: 'with validation and testing in mind.',
    proofStatement:
      'I build backend APIs, relational schemas, and software tools with a focus on input validation, predictable error handling, and thorough testing. Alongside my Computer Engineering coursework and my full-stack thesis combining embedded hardware, backend app development, and AI (computer vision and machine learning), the projects below show how I approach software development.',
    bio: 'I build backend APIs, relational schemas, and software tools with a focus on input validation, predictable error handling, and thorough testing.',
    focusAreas: ['Backend APIs', 'Schema Design', 'QA & Testing', 'Systems & Edge AI'],
    degree: 'BS Computer Engineering',
    institution: 'FEU Institute of Technology',
    location: 'Philippines',
    expectedGraduation: 'Sep 2027',
    availabilityBadge: 'Open to Junior Backend, Software & QA Roles',
    availabilityDetail:
      'I am open to junior backend, software, and QA engineering opportunities. Feel free to reach out by email or LinkedIn if you would like to discuss a role or any of the projects above.',
    portraitSrc: '/assets/images/brian-james-sager.png',
    portraitAlt: 'Portrait of Brian James S. Sager',
    logoSrc: '/assets/favicon.svg',
    experiences: [
      {
        id: 'flyrank',
        role: 'Backend AI Engineer Intern',
        company: 'FlyRank AI',
        mode: 'Remote',
        status: 'Current',
        logoSrc: '/assets/images/flyrank.png',
        logoAlt: 'FlyRank AI logo',
        summary:
          'Building and testing backend APIs, AI-driven workflows, and reliable server-side pipelines.',
        responsibilities: [
          'Develop and maintain backend services and AI workflow integrations.',
          'Validate payloads, error handling, and reliability across API endpoints.',
        ],
      },
      {
        id: 'oikos',
        role: 'Junior IT Associate',
        company: 'Oikos Technologies',
        mode: 'Remote',
        status: 'Current',
        logoSrc: '/assets/images/oikos.png',
        logoAlt: 'Oikos Technologies logo',
        summary:
          'Develop, maintain, and test websites, applications, and digital platforms while preparing technical documentation and project updates.',
        responsibilities: [
          'Develop, maintain, and test websites, applications, and digital platforms.',
          'Prepare technical documentation, reports, and project updates.',
          'Create digital content, update client accounts, and collaborate to deliver tasks on time.',
        ],
      },
    ] as ExperienceItem[],
    links: {
      email: 'brianjames.sager@gmail.com',
      github: 'https://github.com/briansager',
      linkedin: 'https://www.linkedin.com/in/brianjamessager/',
      resume: 'https://drive.google.com/file/d/1j1gN5e4bcDv6skbp8YWYmEVY2mq6qcPW/view?usp=drive_link',
      briefcase: 'https://paraverse.feutech.edu.ph/briefcase/profile/706113202T',
      credly: 'https://www.credly.com/users/brian-james-sager',
      personalPortfolioUrl: 'https://briansager.github.io/personal-portfolio/',
    },
  },

  flagshipCaseStudies: [
    {
      id: 'synack',
      index: '01',
      title: 'SynAck',
      category: 'Network Protocol Simulator',
      problem:
        'Engineers and learners struggle to inspect how real packet handshakes fail under latency, jitter, and packet loss without spinning up multi-host labs.',
      role:
        'Solo Engineer: built the 39-protocol state registry, zero-dependency recursive-descent Wireshark display filter parser, and live impairment physics.',
      stack: [
        'TypeScript',
        'React',
        'Vite',
        'Recursive-Descent Parser',
        'SVG Topology',
        'L2-L7 Protocols',
      ],
      metricValue: '39 protocols',
      metricLabel: 'L2-L7 registry · 0-500ms latency & 0-40% packet-loss emulation',
      testingNote:
        'Verified across 5 deterministic forensic outage scenarios (expired TLS cert, port 443 firewall drop, DNS NXDOMAIN, TCP reset loop, BGP route leak) and malformed filter query inputs.',
      ciPlaceholder: 'CI / automated test badge: pending setup',
      liveUrl: 'https://syn-ack.vercel.app/',
      repoUrl: 'https://github.com/briansager/SynAck',
      images: [
        {
          src: '/assets/images/synack-1.png',
          alt: 'SynAck dual-lane SVG network topology simulating live packet flow',
          caption: 'Dual-lane packet-flow topology',
        },
        {
          src: '/assets/images/synack-2.png',
          alt: 'SynAck Packet X-Ray L2-L7 inspector and Wireshark display filter',
          caption: 'Wireshark display filter & Packet X-Ray',
        },
        {
          src: '/assets/images/synack-3.png',
          alt: 'SynAck Debug the Outage forensic incident mode',
          caption: 'Forensic outage diagnostics',
        },
      ],
    },
    {
      id: 'index-0-map',
      index: '02',
      title: 'Index 0',
      category: 'Web-Based Student Services Map',
      problem:
        'Students searching for campus offices lacked a structured relational directory connected to an interactive building map.',
      role:
        'SQL Database Schema Designer & Manual QA Testing Lead: organized PostgreSQL tables, planned feature flows via system flowchart, validated Flask/React endpoints, and led the final demo.',
      stack: ['Flask (Python)', 'PostgreSQL', 'SQL Schema Design', 'React', 'Leaflet', 'Manual QA'],
      metricValue: '100% objectives',
      metricLabel: 'Verified through end-to-end manual QA walkthroughs & demo sign-off',
      testingNote:
        'Executed a structured manual QA test checklist covering SQL query filtering, campus navigation paths, and edge-case lookups against all project objectives prior to demo delivery.',
      ciPlaceholder: 'CI / pytest badge: pending setup',
      sourceNote: 'Academic team repository (walkthrough available on request)',
      images: [
        {
          src: '/assets/images/index0-filter-1.jpg',
          alt: 'Index 0 student services map interface overview 1',
          caption: 'Interactive campus services filter view',
        },
        {
          src: '/assets/images/index0-filter-2.jpg',
          alt: 'Index 0 student services map interface overview 2',
          caption: 'Relational directory & location lookup',
        },
        {
          src: '/assets/images/index0-filter-3.jpg',
          alt: 'Index 0 student services map interface overview 3',
          caption: 'Validated navigation flow',
        },
      ],
    },
    {
      id: 'verde',
      index: '03',
      title: 'VERDE',
      category: 'IoT Hydroponics, Backend App & Edge AI Thesis',
      problem:
        'Hydroponics monitoring setups rarely combine leaf-level computer vision with live water-chemistry telemetry to surface actionable nutrient alerts in time.',
      role:
        'Thesis Team Lead (4 members): built the backend application and telemetry pipeline, trained YOLOv8 (CV) and Random Forest (ML) models, deployed inference on Raspberry Pi 5 with OpenCV and Tailscale remote access, and wired ADS1115 sensors, relays, and GSM hardware.',
      stack: [
        'Python',
        'Backend App',
        'Raspberry Pi 5',
        'YOLOv8',
        'Random Forest',
        'OpenCV',
        'Tailscale',
        'ADS1115',
        'GSM',
      ],
      metricValue: '96.67% mAP@0.5',
      metricLabel: '20/20 combinations verified · 4.9 s max response time',
      testingNote:
        'Validated on physical hardware across all 20/20 plant-and-nutrient combinations under a 4.9-second max response cap, with 100% 5-fold cross-validation on ~5,000 sensor readings and 2,200 labeled images.',
      ciPlaceholder: 'CI / pytest badge: pending setup',
      sourceNote: 'Computer Engineering thesis codebase (architecture & metrics walkthrough available on request)',
      images: [
        {
          src: '/assets/images/verde-rack.jpg',
          alt: 'VERDE hydroponics prototype rack',
          caption: 'Full hydroponics rack prototype',
        },
        {
          src: '/assets/images/verde-yolo.jpg',
          alt: 'VERDE YOLOv8 plant detection output',
          caption: 'YOLOv8 plant detection (96.67% mAP@0.5)',
        },
        {
          src: '/assets/images/verde-dashboard.jpg',
          alt: 'VERDE live readings and Random Forest status dashboard',
          caption: 'Live sensor telemetry & RF status',
        },
      ],
    },
  ] as CaseStudyProject[],

  alsoBuilt: [
    {
      id: 'inkblade',
      title: 'InkBlade',
      summary: 'Browser-playable 3D Murim open-world action RPG built 100% client-side with procedural rigging and combat AI.',
      stack: 'Three.js · GLSL · Vanilla JS',
      repoUrl: 'https://github.com/briansager/InkBlade',
      liveUrl: 'https://briansager.github.io/InkBlade/',
    },
  ] as AlsoBuiltItem[],

  keyCertificationIds: [
    'cert-02',
    'cert-10',
    'cert-03',
    'cert-18',
    'cert-16',
    'cert-17',
  ] as string[],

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
      backend: {
        heading: 'Edge AI Pipeline, Hardware Control & Sensing',
        summary:
          'Runs dual edge-ML inference, multi-sensor ADC sampling, relay pump actuation, and GSM alerting directly on Raspberry Pi 5 with verified sub-5-second system response.',
        points: [
          'Trained YOLOv8 on 2,200 hydroponic plant images (96.67% mAP@0.5) and a Random Forest classifier on ~5,000 sensor readings (100% 5-fold cross-validation), deploying both models on Raspberry Pi 5.',
          'Fused visual plant health detections with water-quality sensor readings across 20/20 verified plant-and-nutrient combinations within a 4.9 s max response time.',
          'Wired, soldered, and circuit-tested the camera, ADS1115 analog-to-digital converter, pH/EC/turbidity/temperature/humidity sensors, relay-controlled pumps, and GSM alert module.',
          'Configured Raspberry Pi OS on the edge node and set up remote access so the four-member thesis team could inspect and deploy updates reliably.',
        ],
        stack: ['Raspberry Pi 5', 'Python', 'YOLOv8', 'Random Forest', 'ADS1115', 'Relay Control', 'GSM'],
      },
      frontend: {
        heading: 'Live Monitoring Dashboard & Trend Visualizations',
        summary:
          'Presents real-time sensor telemetry, Random Forest status readouts, YOLOv8 detection outputs, and historical trend charts for actionable hydroponics decisions.',
        points: [
          'Displays live water-quality telemetry alongside Random Forest classification status so growers can see nutrient conditions at a glance.',
          'Surfaces YOLOv8 plant detection outputs paired with confidence-scored nutrient and plant health recommendations.',
          'Plots dedicated historical monitoring charts for pH, electrical conductivity (EC), turbidity, water temperature, and ambient humidity.',
          'Pairs visual dashboard indicators with GSM alerts so critical threshold deviations are surfaced even away from the rack.',
        ],
        stack: ['Live Telemetry UI', 'YOLOv8 Visual Feed', 'RF Status Readout', 'Trend Charts', 'Alert Notifications'],
      },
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
      backend: {
        heading: 'Closed-Loop Firmware, Sensing & Relay Stage',
        summary:
          'Autonomous Arduino Uno C++ control loop reading dual pH and TDS probes and switching relay-driven RO and alkaline filtration paths until readings return to safe limits.',
        points: [
          'Verified Arduino C++ firmware against all 7 project objectives covering pH/TDS threshold checks, relay switching, and automated water recirculation.',
          'Built and soldered the physical electronics stage integrating the Arduino Uno, pH and TDS conditioning boards, relay modules, and pump wiring.',
          'Designed the physical reservoir, tubing routing, and enclosure layout to support continuous closed-loop testing and filtration cycling.',
        ],
        stack: ['Arduino Uno', 'C++ Firmware', 'pH & TDS Sensors', 'Relay Control', 'Soldering'],
      },
      frontend: {
        heading: 'On-Enclosure I2C LCD & Hardware Status Indicators',
        summary:
          'Standalone physical operator interface mounted directly on the controller chassis for immediate water-quality readout without needing a connected PC.',
        points: [
          'Drives an I2C LCD panel displaying real-time water-quality status and active control feedback directly on the unit.',
          'Integrates hardware status LEDs inside the electronics bay to confirm active relay states and filtration stage switching at a glance.',
          'Organizes reservoir levels, pump lines, and readout visibility so operators can verify safe-limit recovery during live runs.',
        ],
        stack: ['I2C LCD Display', 'Status LEDs', 'Enclosure Readout'],
      },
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
      backend: {
        heading: 'Flask API, PostgreSQL Schema & System Planning',
        summary:
          'Structured Python Flask backend backed by normalized PostgreSQL tables, planned through system flowcharts and verified through end-to-end manual QA.',
        points: [
          'Organized PostgreSQL relational SQL tables to store student services locations, categories, and map metadata cleanly.',
          'Connected Flask (Python) server routes to query and serve structured campus services data to the web client.',
          'Mapped feature flows via a system flowchart prior to implementation and executed manual QA testing against every project objective before delivering the full demo.',
        ],
        stack: ['Flask (Python)', 'PostgreSQL', 'SQL Schema Design', 'System Flowcharting', 'Manual QA Testing'],
      },
      frontend: {
        heading: 'React & Leaflet Interactive Student Map',
        summary:
          'Interactive web mapping interface helping students locate and filter campus services with clear, usability-tested navigation flows.',
        points: [
          'Built the browser interface in React paired with Leaflet to render interactive campus service locations and filterable overlays.',
          'Structured filter controls and service views so students can narrow down offices quickly without clutter.',
          'Validated both map-level navigation and full-application usability through hands-on walkthroughs prior to demo delivery.',
        ],
        stack: ['React', 'Leaflet', 'Interactive Filters', 'Navigation UX'],
      },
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
      backend: {
        heading: 'Zero-Backend Scoring Engine & On-Device OCR',
        summary:
          'Runs 100% client-side with a typed data model, character-specific stat weight evaluator, Sonata set bonus detector, and in-browser Tesseract.js OCR with zero server uploads.',
        points: [
          'Designed the TypeScript data model and scoring engine evaluating five-Echo builds against character-specific stat weights to assign S through D grades.',
          'Implemented automatic Sonata set bonus detection across equipped Echo configurations.',
          'Integrated in-browser Tesseract.js OCR so user Echo screenshots are parsed locally on-device with zero server upload (parser actively being refined).',
          'Configured automated CI/CD publishing directly from GitHub to Vercel.',
        ],
        stack: ['TypeScript', 'Tesseract.js OCR', 'Stat Weight Engine', 'Data Modeling', 'Vercel'],
      },
      frontend: {
        heading: 'Game-Style Dark UI & Build Scorecards',
        summary:
          'Mobile-responsive React and Tailwind CSS interface styled around Wuthering Waves visual cues for fast Echo entry, OCR screenshot inspection, and grade visualization.',
        points: [
          'Crafted a mobile-responsive, game-style dark UI using React, Vite, and Tailwind CSS.',
          'Presents five-Echo build scorecards, per-stat weight breakdowns, active Sonata set badges, and clear S to D grade readouts.',
          'Provides an interactive screenshot upload and OCR review workflow directly in the browser.',
        ],
        stack: ['React', 'Vite', 'Tailwind CSS', 'Responsive Dark UI'],
      },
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
      backend: {
        heading: 'Extension Sync Bridge, LRCLIB Pipeline & IndexedDB',
        summary:
          'Client-first architecture combining a Chrome/Edge Manifest V3 sync bridge, LRCLIB search/comparison, multilingual romanization formatting, local IndexedDB persistence, and 318 automated tests.',
        points: [
          'Built an optional Chrome/Edge Manifest V3 extension that bridges YouTube playback state (play, pause, seek, and track changes) to synchronize timed lyrics accurately.',
          'Implemented LRCLIB lookup, local LRC file parsing, provider comparison, and language-aware romanization formatting for Japanese, Chinese, Korean, and Thai that improves spacing while preserving provider output and user edits.',
          'Added local IndexedDB caching so tracks, timing offsets, and corrected readings persist offline across sessions.',
          'Validated across 318 passing automated tests, TypeScript checks, and production web plus extension builds.',
        ],
        stack: ['TypeScript', 'Chrome Extension MV3', 'IndexedDB', 'LRCLIB Integration', '318 Automated Tests'],
      },
      frontend: {
        heading: 'Synchronized Multilingual Lyric Workspace',
        summary:
          'Focused React and Vite reading workspace designed to surface timed lyrics, romanized readings, provider reviews, and offset controls with minimal friction.',
        points: [
          'Renders live synchronized timed lyrics paired with clearly spaced romanized readings across Japanese, Chinese, Korean, and Thai.',
          'Supports manual lyric entry, local LRC file loading, and side-by-side LRCLIB result previews before applying a track.',
          'Includes accessible timing offset controls and inline editable reading panels so users can refine romanizations without leaving the lyric view.',
        ],
        stack: ['React', 'Vite', 'Timed Lyric Reader', 'Inline Reading Editor'],
      },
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
      backend: {
        heading: 'Zero-Backend Physics Engine, Web Audio & Capture',
        summary:
          'Runs 60 FPS curl-noise particle simulation, polyphonic audio synthesis, real-time FFT reactivity, URL-hash patch encoding, and client-side .webm recording entirely in the browser.',
        points: [
          'Executes 5 live-switchable physics modes (Murmuration, Vortex, Boids, Harmonic Grid, Gravity Wells) powered by a coarse 2D curl-noise flow grid and zero-allocation Int32Array spatial hashing.',
          'Synthesizes audio natively via the Web Audio API (polyphonic ambient synth with 4 scales, 3 timbres, and master compressor) while analyzing System/Tab audio, Microphone, and local Audio/MP4 inputs in real time.',
          'Encodes complete audiovisual patches into shareable URL hashes (#patch=...) with zero server infrastructure.',
          'Records synchronized video and audio directly on the client to .webm using canvas.captureStream() and the MediaRecorder API.',
        ],
        stack: ['TypeScript', 'Int32Array Spatial Hash', 'Web Audio API', 'MediaRecorder API', 'URL Hash State'],
      },
      frontend: {
        heading: 'HiDPI Canvas 2D Stage & Interactive Controls',
        summary:
          'Responsive audiovisual instrument UI built with React, Tailwind CSS, Framer Motion, and batched HTML5 Canvas 2D rendering with Zen Mode and beat-synced choreography.',
        points: [
          'Renders smooth deltaTime-normalized HiDPI visuals via batched HTML5 Canvas 2D draw calls.',
          'Features a centered, scrubbable VisualizerHub media player paired with beat and visualizer-spike synced radial shockwaves.',
          'Provides a tactile ControlDock for switching 5 curated presets, tuning physics and synth parameters, and toggling distraction-free Zen Mode.',
        ],
        stack: ['React', 'HTML5 Canvas 2D', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      },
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
      backend: {
        heading: '39-Protocol Simulation Engine & Filter Parser',
        summary:
          'Modular client-side network simulation engine covering 39 L2-L7 protocols, real-time network impairment physics, a custom Wireshark display filter parser, and forensic outage scenarios.',
        points: [
          'Simulates 39 internet protocols across Core (TCP, UDP, IP, IPv6, BGP, DHCP, DNS, ICMP, IGMP, Ethernet, PPPoE), Application (HTTP, WebSocket, WebRTC, QUIC, SIP, RTSP, RTMP, SMTP, IMAP, POP3, FTP, SMB, Proxies, Modbus), and Security/VPN (TLS 1.3, SSH, WireGuard, IPsec, OpenVPN, OAuth 2.0 PKCE, mTLS, WPA3, gRPC, MQTT).',
          'Parses Wireshark-style live capture queries (tcp && size>100, dns, error, src:, port:) with a zero-dependency recursive-descent parser.',
          'Models Latency (0-500ms), Jitter (0-150ms), and Packet Loss (0-40%) with reliable vs. unreliable drop/retransmit physics, network presets, and URL-hash deep linking.',
          'Drives 5 interactive "Debug the Outage" forensic scenarios (Expired TLS Cert, Firewall Drop on 443, DNS NXDOMAIN, TCP Reset Loop, BGP Route Leak) plus synthesized Web Audio telemetry.',
        ],
        stack: ['TypeScript', '39-Protocol Registry', 'Recursive-Descent Parser', 'Network Physics', 'Web Audio API'],
      },
      frontend: {
        heading: 'Cinematic SVG Topology, X-Ray Inspector & 50-Lang i18n',
        summary:
          'High-clarity React, Tailwind CSS, and Framer Motion console visualizing bidirectional packet flows, frame headers, hex dumps, and multi-view protocol diagrams in 50 languages.',
        points: [
          'Draws dual parallel quadratic Bézier SVG cables with marching-dash directional lanes, progressive node discovery, and an auto-framing Cinematic Camera.',
          'Includes dedicated Sequence Diagram and Race Comparison views alongside a clickable L2-L7 Packet X-Ray inspector with structured headers and Hex/ASCII dumps.',
          'Supports 50 languages (English, Filipino, and 48 top global internet languages) with automatic RTL layout flipping (ar, he, ur, fa) and OS-synced DAY/DARK/NIGHT themes.',
        ],
        stack: ['React', 'SVG Topology', 'Framer Motion', 'Tailwind CSS', '50-Lang i18n + RTL'],
      },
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
      backend: {
        heading: '3D Game Engine, Procedural Rigging & Combat AI',
        summary:
          'Custom 100% client-side Three.js and GLSL game engine architected across 25 milestones with open-world LOD streaming, procedural PBR generation, tactical combat AI, and binary audio parsing.',
        points: [
          'Streams a 10,000 x 10,000 open world at 60 FPS using an adaptive 840m x 840m terrain patch, shader-clipped horizon mesh, 280m LOD culling, 4 mounts, 2 walled villages (48 buildings, 30 routine NPCs), 36 POIs, 42 chests, and 3 Faction Citadels with ~300 GPU-instanced (THREE.InstancedMesh) sect disciples.',
          'Builds articulated skeletal rigs with spring-physics cloth chains, two-handed weapon grip tracking, and an offscreen-canvas PBR generator producing 3x3 Sobel tangent-space normal and roughness maps.',
          'Drives posture-based combat and AI across 10 towering bosses (up to 2.15x scale) and 152 roaming encounters across 50 enemy archetypes with directional deflects, guard counters, pack flanking, Smart Soft-Lock, climbing, and swimming.',
          'Persists 3-slot localStorage saves, synthesizes spatial Web Audio foley, and parses binary ID3v2/ID3v1 MP3 headers directly in JavaScript.',
        ],
        stack: ['Three.js', 'GLSL Shaders', 'Vanilla JS', 'Procedural 3D', 'Combat AI', 'Web Audio API', 'Binary ID3 Parser'],
      },
      frontend: {
        heading: 'Minimalist Diamond HUD, Progression UI & Photo Mode',
        summary:
          'Atmospheric Wuxia interface inspired by Phantom Blade Zero, pairing clean rotated-diamond HUD telemetry with progression menus, real-time character customization, and Sumi-e capture.',
        points: [
          'Displays a rotated-diamond HUD (◇) and centralized SVG icon grids that keep melee combat sightlines unobstructed.',
          'Includes full progression screens covering the meridian skill tree, 5-tier weapons and inventory, and the 5-Act Regressor Quest Log.',
          'Provides real-time player color customization, a live "Now Playing" track metadata pill fed by the binary ID3 parser, and a Sumi-e Photo Mode with direct PNG export.',
        ],
        stack: ['HTML5 Canvas 2D', 'Diamond HUD', 'SVG Icon Grids', 'Skill Tree & Quest UI', 'Sumi-e Photo Mode'],
      },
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
      id: 'cert-18',
      title: 'Docker Foundations Professional Certificate',
      issuer: 'Docker / LinkedIn Learning',
      category: 'Cloud & AI',
      badgeSrc: '/assets/images/docker-logo.png',
      certificateSrc: '/assets/images/docker-cert.png',
      lightBadgeBg: true,
    },
    {
      id: 'cert-16',
      title: 'TestMu AI Software Testing Professional Certificate',
      issuer: 'TestMu AI / LinkedIn Learning',
      date: 'Dec 15, 2026',
      credentialId: '661d74b7b637ff423aeff9b277edc955373eece8736c19e05fe9b467353f8cdd',
      category: 'Software & Computing',
      verificationUrl:
        'https://www.linkedin.com/learning/certificates/661d74b7b637ff423aeff9b277edc955373eece8736c19e05fe9b467353f8cdd',
      badgeSrc: '/assets/images/cert-16.png',
      certificateSrc: '/assets/images/certificate-16.png',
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
      badgeSrc: '/assets/images/cert-17.png',
      certificateSrc: '/assets/images/certificate-17.png',
      lightBadgeBg: true,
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
