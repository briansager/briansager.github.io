import type { Project, ProjectMetric } from './portfolio';

export interface ProjectVisualTheme {
  shortTitle: string;
  punchySubtitle: string;
  /** Optional custom portrait collector plate for the 3D Project Orbit */
  orbitalPlateSrc?: string;
  /** Optional gallery image index for the 3D Project Orbit cover (defaults to 0) */
  orbitalImageIndex?: number;
  /** Optional CSS object-position for the 3D Project Orbit cover */
  orbitalObjectPosition?: string;
  /** Optional base zoom factor for the 3D Project Orbit cover */
  orbitalZoom?: number;
  accentLight: string;
  accentDark: string;
  accentSoftLight: string;
  accentSoftDark: string;
  heroBgLight: string;
  heroBgDark: string;
  cardTintLight: string;
  cardTintDark: string;
  headlineMetric: ProjectMetric;
  quickMetrics: ProjectMetric[];
}

export const PROJECT_THEMES: Record<string, ProjectVisualTheme> = {
  verde: {
    shortTitle: 'VERDE',
    punchySubtitle: 'EDGE AI HYDROPONICS & SENSOR-VISION FUSION',
    accentLight: '#059669',
    accentDark: '#10B981',
    accentSoftLight: 'rgba(16, 185, 129, 0.18)',
    accentSoftDark: 'rgba(16, 185, 129, 0.16)',
    heroBgLight:
      'radial-gradient(ellipse 85% 78% at 50% 40%, rgba(16, 185, 129, 0.28) 0%, rgba(209, 250, 229, 0.72) 44%, rgba(243, 246, 255, 0.96) 100%)',
    heroBgDark:
      'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(16, 185, 129, 0.22) 0%, rgba(6, 36, 28, 0.62) 48%, rgba(11, 15, 20, 0.98) 100%)',
    cardTintLight: 'rgba(5, 150, 105, 0.06)',
    cardTintDark: 'rgba(16, 185, 129, 0.08)',
    headlineMetric: { value: '96.67%', label: 'YOLOv8 mAP@0.5' },
    quickMetrics: [
      { value: '96.67%', label: 'YOLOv8 mAP@0.5' },
      { value: '4.9 sec', label: 'Max Response' },
      { value: '20 / 20', label: 'Verified States' },
      { value: '2,200', label: 'Training Images' },
    ],
  },
  'ro-water-control': {
    shortTitle: 'RO Water Control',
    punchySubtitle: 'AUTONOMOUS CLOSED-LOOP pH & TDS CONTROLLER',
    accentLight: '#0284C7',
    accentDark: '#38BDF8',
    accentSoftLight: 'rgba(14, 165, 233, 0.18)',
    accentSoftDark: 'rgba(56, 189, 248, 0.16)',
    heroBgLight:
      'radial-gradient(ellipse 85% 78% at 50% 40%, rgba(14, 165, 233, 0.28) 0%, rgba(224, 242, 254, 0.76) 44%, rgba(243, 246, 255, 0.96) 100%)',
    heroBgDark:
      'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(56, 189, 248, 0.2) 0%, rgba(12, 34, 52, 0.62) 48%, rgba(11, 15, 20, 0.98) 100%)',
    cardTintLight: 'rgba(2, 132, 199, 0.06)',
    cardTintDark: 'rgba(56, 189, 248, 0.08)',
    headlineMetric: { value: '7 / 7', label: 'Control Objectives' },
    quickMetrics: [
      { value: 'pH + TDS', label: 'Dual-Loop Sense' },
      { value: '7 / 7', label: 'Objectives Met' },
      { value: 'Arduino', label: 'Closed-Loop MCU' },
      { value: 'I2C LCD', label: 'Live Readout' },
    ],
  },
  'index-0-map': {
    shortTitle: 'Index 0 Map',
    punchySubtitle: 'RELATIONAL CAMPUS SERVICES & LEAFLET GIS',
    accentLight: '#D97706',
    accentDark: '#F59E0B',
    accentSoftLight: 'rgba(245, 158, 11, 0.2)',
    accentSoftDark: 'rgba(245, 158, 11, 0.16)',
    heroBgLight:
      'radial-gradient(ellipse 85% 78% at 50% 40%, rgba(245, 158, 11, 0.28) 0%, rgba(254, 243, 199, 0.74) 44%, rgba(243, 246, 255, 0.96) 100%)',
    heroBgDark:
      'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(245, 158, 11, 0.2) 0%, rgba(45, 30, 10, 0.58) 48%, rgba(11, 15, 20, 0.98) 100%)',
    cardTintLight: 'rgba(217, 119, 6, 0.06)',
    cardTintDark: 'rgba(245, 158, 11, 0.08)',
    headlineMetric: { value: 'SQL + GIS', label: 'PostgreSQL · Leaflet' },
    quickMetrics: [
      { value: 'PostgreSQL', label: 'Relational Schema' },
      { value: 'Leaflet', label: 'Interactive Map' },
      { value: 'Flask', label: 'Python API' },
      { value: 'Full QA', label: 'Validated Flows' },
    ],
  },
  'solaris-nexus': {
    shortTitle: 'Solaris Nexus',
    punchySubtitle: 'ON-DEVICE OCR & WEIGHTED BUILD SCORER',
    orbitalImageIndex: 1,
    orbitalObjectPosition: '8% 20%',
    orbitalZoom: 1.18,
    accentLight: '#DC2626',
    accentDark: '#F85149',
    accentSoftLight: 'rgba(220, 38, 38, 0.18)',
    accentSoftDark: 'rgba(248, 81, 73, 0.18)',
    heroBgLight:
      'radial-gradient(ellipse 85% 78% at 50% 40%, rgba(239, 68, 68, 0.28) 0%, rgba(254, 226, 226, 0.78) 44%, rgba(243, 246, 255, 0.96) 100%)',
    heroBgDark:
      'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(239, 68, 68, 0.24) 0%, rgba(62, 16, 20, 0.62) 48%, rgba(11, 15, 20, 0.98) 100%)',
    cardTintLight: 'rgba(220, 38, 38, 0.06)',
    cardTintDark: 'rgba(248, 81, 73, 0.08)',
    headlineMetric: { value: 'Client OCR', label: 'Zero Server Upload' },
    quickMetrics: [
      { value: 'S – D', label: 'Build Grading' },
      { value: '5-Echo', label: 'Stat Weights' },
      { value: 'Tesseract', label: 'In-Browser OCR' },
      { value: '0 Server', label: 'Client-Side Parse' },
    ],
  },
  chorusglyph: {
    shortTitle: 'ChorusGlyph',
    punchySubtitle: 'MULTILINGUAL LYRIC SYNC & CHROME EXTENSION',
    orbitalImageIndex: 1,
    orbitalObjectPosition: '8% 34%',
    orbitalZoom: 1.16,
    accentLight: '#16A34A',
    accentDark: '#1ED760',
    accentSoftLight: 'rgba(29, 185, 84, 0.18)',
    accentSoftDark: 'rgba(30, 215, 96, 0.16)',
    heroBgLight:
      'radial-gradient(ellipse 85% 78% at 50% 40%, rgba(29, 185, 84, 0.26) 0%, rgba(220, 252, 231, 0.78) 44%, rgba(243, 246, 255, 0.96) 100%)',
    heroBgDark:
      'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(29, 185, 84, 0.24) 0%, rgba(12, 42, 22, 0.64) 48%, rgba(11, 15, 20, 0.98) 100%)',
    cardTintLight: 'rgba(22, 163, 74, 0.06)',
    cardTintDark: 'rgba(30, 215, 96, 0.08)',
    headlineMetric: { value: '318 Tests', label: 'Passing Suite' },
    quickMetrics: [
      { value: '318', label: 'Passing Tests' },
      { value: '4 Scripts', label: 'JP · ZH · KO · TH' },
      { value: 'MV3 Ext', label: 'YouTube Sync' },
      { value: 'IndexedDB', label: 'Offline Cache' },
    ],
  },
  murmuration: {
    shortTitle: 'Murmuration',
    punchySubtitle: '60 FPS FLOW-FIELD & POLYPHONIC WEB AUDIO SYNTH',
    accentLight: '#4F46E5',
    accentDark: '#818CF8',
    accentSoftLight: 'rgba(99, 102, 241, 0.18)',
    accentSoftDark: 'rgba(129, 140, 248, 0.16)',
    heroBgLight:
      'radial-gradient(ellipse 85% 78% at 50% 40%, rgba(99, 102, 241, 0.28) 0%, rgba(224, 231, 255, 0.78) 44%, rgba(243, 246, 255, 0.96) 100%)',
    heroBgDark:
      'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(99, 102, 241, 0.24) 0%, rgba(22, 24, 62, 0.62) 48%, rgba(11, 15, 20, 0.98) 100%)',
    cardTintLight: 'rgba(79, 70, 229, 0.06)',
    cardTintDark: 'rgba(129, 140, 248, 0.08)',
    headlineMetric: { value: '60 FPS', label: 'Curl-Noise Engine' },
    quickMetrics: [
      { value: '60 FPS', label: 'Canvas Engine' },
      { value: '5 Modes', label: 'Physics Fields' },
      { value: 'Web Audio', label: 'Polyphonic Synth' },
      { value: '.webm', label: '1-Click Capture' },
    ],
  },
  synack: {
    shortTitle: 'SynAck',
    punchySubtitle: 'INTERACTIVE PACKET TELEMETRY & OUTAGE FORENSICS',
    accentLight: '#0891B2',
    accentDark: '#22D3EE',
    accentSoftLight: 'rgba(6, 182, 212, 0.18)',
    accentSoftDark: 'rgba(34, 211, 238, 0.16)',
    heroBgLight:
      'radial-gradient(ellipse 85% 78% at 50% 40%, rgba(6, 182, 212, 0.28) 0%, rgba(207, 250, 254, 0.76) 44%, rgba(243, 246, 255, 0.96) 100%)',
    heroBgDark:
      'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(34, 211, 238, 0.22) 0%, rgba(8, 40, 52, 0.62) 48%, rgba(11, 15, 20, 0.98) 100%)',
    cardTintLight: 'rgba(8, 145, 178, 0.06)',
    cardTintDark: 'rgba(34, 211, 238, 0.08)',
    headlineMetric: { value: '39 Protocols', label: 'L2 – L7 Simulated' },
    quickMetrics: [
      { value: '39', label: 'Protocols' },
      { value: 'L2 – L7', label: 'Packet X-Ray' },
      { value: '5 Cases', label: 'Outage Forensics' },
      { value: '50 Langs', label: 'i18n + RTL' },
    ],
  },
  inkblade: {
    shortTitle: 'InkBlade',
    punchySubtitle: '3D MURIM OPEN-WORLD ENGINE & POSTURE COMBAT AI',
    accentLight: '#E11D48',
    accentDark: '#F87171',
    accentSoftLight: 'rgba(225, 29, 72, 0.18)',
    accentSoftDark: 'rgba(248, 113, 113, 0.16)',
    heroBgLight:
      'radial-gradient(ellipse 85% 78% at 50% 40%, rgba(244, 63, 94, 0.26) 0%, rgba(255, 228, 230, 0.76) 44%, rgba(243, 246, 255, 0.96) 100%)',
    heroBgDark:
      'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(239, 68, 68, 0.22) 0%, rgba(50, 14, 18, 0.6) 48%, rgba(11, 15, 20, 0.98) 100%)',
    cardTintLight: 'rgba(220, 38, 38, 0.06)',
    cardTintDark: 'rgba(248, 113, 113, 0.08)',
    headlineMetric: { value: '10K × 10K', label: 'Open-World Engine' },
    quickMetrics: [
      { value: '10K × 10K', label: 'Open World' },
      { value: '60 FPS', label: '280m LOD Cull' },
      { value: '10 Bosses', label: '50 Archetypes' },
      { value: '300+', label: 'GPU-Instanced' },
    ],
  },
};

export function getProjectTheme(project: Project): ProjectVisualTheme {
  return (
    PROJECT_THEMES[project.id] ?? {
      shortTitle: project.title,
      punchySubtitle: (project.subtitle ?? project.category).toUpperCase(),
      accentLight: '#0284C7',
      accentDark: '#38BDF8',
      accentSoftLight: 'rgba(2, 132, 199, 0.12)',
      accentSoftDark: 'rgba(56, 189, 248, 0.16)',
      heroBgLight:
        'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(2, 132, 199, 0.14) 0%, rgba(248, 250, 252, 0.96) 100%)',
      heroBgDark:
        'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(56, 189, 248, 0.18) 0%, rgba(11, 15, 20, 0.98) 100%)',
      cardTintLight: 'rgba(2, 132, 199, 0.06)',
      cardTintDark: 'rgba(56, 189, 248, 0.08)',
      headlineMetric: project.metrics?.[0] ?? {
        value: `${project.stack.length}`,
        label: 'Core Technologies',
      },
      quickMetrics:
        project.metrics?.slice(0, 4) ?? [
          { value: project.code, label: 'Project ID' },
          { value: `${project.stack.length}`, label: 'Technologies' },
          { value: `${project.highlights.length}`, label: 'Key Deliverables' },
          { value: project.category.split(' ')[0], label: 'Domain' },
        ],
    }
  );
}

function hexToRgbChannels(hex: string): string {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return '56 189 248';
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r} ${g} ${b}`;
}

export function getProjectAccentStyle(
  project: Project,
  theme: 'light' | 'dark',
): Record<`--${string}`, string> {
  const visual = getProjectTheme(project);
  const isDark = theme === 'dark';
  const accent = isDark ? visual.accentDark : visual.accentLight;
  const soft = isDark ? visual.accentSoftDark : visual.accentSoftLight;

  return {
    '--accent-primary': accent,
    '--accent-primary-rgb': hexToRgbChannels(accent),
    '--spotlight-glow': soft,
    '--spotlight-border': accent,
  };
}

