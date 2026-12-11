interface ProjectEmblemProps {
  projectId: string;
  accent: string;
  className?: string;
}

/**
 * Bespoke K/DA THE BADDEST-inspired geometric vector emblems for PRJ-01..PRJ-08.
 * Designed with sharp chrome/obsidian architectural lines, faceted diamonds, and zero raster clutter.
 */
export function ProjectEmblem({ projectId, accent, className = 'h-24 w-24' }: ProjectEmblemProps) {
  const gradId = `emblem-prism-${projectId}`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="48%" stopColor={accent} stopOpacity="0.95" />
          <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Subtle architectural outer reticle shared across all 8 emblems */}
      <path
        d="M18 30V18H30M90 18H102V30M102 90V102H90M30 102H18V90"
        stroke="rgba(248, 250, 252, 0.28)"
        strokeWidth="1.5"
        strokeLinecap="square"
      />

      {projectId === 'verde' && (
        /* PRJ-01 VERDE: Precision botanical leaf-prism inside YOLOv8 targeting diamond */
        <g>
          <polygon
            points="60,16 104,60 60,104 16,60"
            stroke={`url(#${gradId})`}
            strokeWidth="2"
            fill="rgba(16, 185, 129, 0.08)"
          />
          <path
            d="M60 28C74 40 78 58 60 88C42 58 46 40 60 28Z"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            fill="rgba(16, 185, 129, 0.16)"
          />
          <path d="M60 32V86" stroke={accent} strokeWidth="1.8" />
          <path d="M60 52L70 44M60 64L49 56M60 72L69 64" stroke="#FFFFFF" strokeWidth="1.4" strokeOpacity="0.85" />
          <circle cx="60" cy="60" r="21" stroke={accent} strokeWidth="1.2" strokeDasharray="3 5" />
          <path d="M52 60H68M60 52V68" stroke={accent} strokeWidth="1.2" strokeOpacity="0.7" />
        </g>
      )}

      {projectId === 'ro-water-control' && (
        /* PRJ-02 RO WATER CONTROL: Faceted liquid droplet + closed-loop orbital feedback arcs */
        <g>
          <circle cx="60" cy="60" r="38" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="5 5" />
          <path
            d="M32 42A34 34 0 0 1 88 42"
            stroke={`url(#${gradId})`}
            strokeWidth="2.2"
            strokeLinecap="square"
          />
          <path d="M84 34L89 43L80 44" stroke={accent} strokeWidth="2" strokeLinecap="square" />
          <path
            d="M88 78A34 34 0 0 1 32 78"
            stroke={`url(#${gradId})`}
            strokeWidth="2.2"
            strokeLinecap="square"
          />
          <path d="M36 86L31 77L40 76" stroke={accent} strokeWidth="2" strokeLinecap="square" />
          <path
            d="M60 29L77 58C80 68 72 80 60 80C48 80 40 68 43 58L60 29Z"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            fill="rgba(56, 189, 248, 0.16)"
          />
          <path d="M47 63L54 58L60 65L66 57L73 62" stroke={accent} strokeWidth="1.8" />
        </g>
      )}

      {projectId === 'index-0-map' && (
        /* PRJ-03 INDEX 0 MAP: Isometric architectural diamond beacon + GIS grid vectors */
        <g>
          <polygon
            points="60,64 102,82 60,100 18,82"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.6"
            fill="rgba(245, 158, 11, 0.08)"
          />
          <path d="M39 73L81 91M81 73L39 91" stroke={accent} strokeWidth="1.2" strokeOpacity="0.6" />
          <path
            d="M60 20L82 44L60 76L38 44L60 20Z"
            stroke={`url(#${gradId})`}
            strokeWidth="2.4"
            fill="rgba(245, 158, 11, 0.16)"
          />
          <polygon points="60,34 69,44 60,54 51,44" fill="#FFFFFF" />
          <circle cx="60" cy="82" r="4" fill={accent} />
        </g>
      )}

      {projectId === 'solaris-nexus' && (
        /* PRJ-04 SOLARIS NEXUS: 5-facet crystalline echo star + precision grading reticle */
        <g>
          <polygon
            points="60,16 98,44 84,92 36,92 22,44"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.6"
            fill="rgba(167, 139, 250, 0.08)"
          />
          <polygon
            points="60,24 70,50 96,60 70,70 60,96 50,70 24,60 50,50"
            stroke={`url(#${gradId})`}
            strokeWidth="2.2"
            fill="rgba(167, 139, 250, 0.2)"
          />
          <polygon points="60,44 72,60 60,76 48,60" stroke="#FFFFFF" strokeWidth="2" fill="rgba(15, 23, 42, 0.75)" />
          <circle cx="60" cy="60" r="4" fill={accent} />
        </g>
      )}

      {projectId === 'chorusglyph' && (
        /* PRJ-05 CHORUSGLYPH: Sculptural diamond tuning glyph + synchronized lyric wave bars */
        <g>
          <polygon
            points="60,18 98,60 60,102 22,60"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.6"
            fill="rgba(244, 114, 182, 0.08)"
          />
          <path d="M30 60H90" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
          <rect x="36" y="50" width="4" height="20" rx="1" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="45" y="38" width="4" height="44" rx="1" fill={accent} />
          <rect x="54" y="28" width="4" height="64" rx="1" fill="#FFFFFF" />
          <rect x="63" y="36" width="4" height="48" rx="1" fill={`url(#${gradId})`} />
          <rect x="72" y="44" width="4" height="32" rx="1" fill={accent} />
          <rect x="81" y="52" width="4" height="16" rx="1" fill="#FFFFFF" fillOpacity="0.85" />
        </g>
      )}

      {projectId === 'murmuration' && (
        /* PRJ-06 MURMURATION: Curl-noise particle vortex streamlines + harmonic nodes */
        <g>
          <circle cx="60" cy="60" r="38" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />
          <path
            d="M24 62C30 34 56 22 82 34C96 42 98 64 84 78C72 90 48 90 38 76C30 66 36 46 52 42C66 39 76 50 70 62"
            stroke={`url(#${gradId})`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M30 48C46 28 74 28 88 50C98 66 84 90 60 92"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeDasharray="4 6"
            strokeOpacity="0.7"
          />
          <polygon points="60,52 68,60 60,68 52,60" fill={accent} />
          <circle cx="82" cy="34" r="3" fill="#FFFFFF" />
          <circle cx="38" cy="76" r="2.5" fill={accent} />
          <circle cx="88" cy="58" r="2.5" fill="#FFFFFF" />
        </g>
      )}

      {projectId === 'synack' && (
        /* PRJ-07 SYNACK: Interlocking L2-L7 network packet chevrons & 3-way handshake prism */
        <g>
          <path d="M26 42L60 22L94 42" stroke={`url(#${gradId})`} strokeWidth="2.4" />
          <path d="M26 60L60 40L94 60" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M26 78L60 58L94 78" stroke={accent} strokeWidth="2.4" />
          <path d="M36 92L60 78L84 92" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" />
          <path d="M60 22V96" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="3 4" />
          <polygon points="60,34 66,40 60,46 54,40" fill={accent} />
          <polygon points="60,52 66,58 60,64 54,58" fill="#FFFFFF" />
        </g>
      )}

      {projectId === 'inkblade' && (
        /* PRJ-08 INKBLADE: Diagonal Murim blade slash bisecting an angular diamond crest */
        <g>
          <polygon
            points="60,18 96,60 60,102 24,60"
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="1.8"
            fill="rgba(248, 113, 113, 0.08)"
          />
          <path d="M22 96L98 20" stroke={`url(#${gradId})`} strokeWidth="4" strokeLinecap="square" />
          <path d="M30 98L100 28" stroke={accent} strokeWidth="1.5" strokeOpacity="0.85" />
          <path d="M34 34L52 52M68 68L86 86" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="square" />
          <polygon points="60,48 72,60 60,72 48,60" stroke="#FFFFFF" strokeWidth="2" fill="rgba(7,9,15,0.85)" />
          <polygon points="60,55 65,60 60,65 55,60" fill={accent} />
        </g>
      )}
    </svg>
  );
}
