export function HeroTopology() {
  return (
    <div className="hud-frame relative overflow-hidden rounded-md border border-white/[0.09] bg-[#060d14]/90 shadow-[0_40px_120px_-50px_rgba(34,211,238,0.35)]">
      <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5">
            <span className="size-1.5 rounded-full bg-rose-400/70" />
            <span className="size-1.5 rounded-full bg-amber-300/70" />
            <span className="size-1.5 rounded-full bg-emerald-400/70" />
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
            live topology / lab_03
          </span>
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-emerald-300">
          <span className="size-1.5 animate-pulse-dot rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          connected
        </span>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 overflow-hidden">
          <div className="hero-scanline h-10 w-full" />
        </div>

        <svg
          viewBox="0 0 640 560"
          className="h-auto w-full"
          role="img"
          aria-label="Animated network topology with a router, two switches, four PCs, and VLAN traffic moving across an 802.1Q trunk."
        >
          <defs>
            <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="rgba(148,163,184,0.075)" strokeWidth="1" />
            </pattern>
            <radialGradient id="hero-glow" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="rgba(34,211,238,0.10)" />
              <stop offset="70%" stopColor="rgba(34,211,238,0.02)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <filter id="hero-blur" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>

          <rect width="640" height="560" fill="#060d14" />
          <rect width="640" height="560" fill="url(#hero-grid)" />
          <rect width="640" height="560" fill="url(#hero-glow)" />

          {/* Links */}
          <g fill="none" strokeLinecap="round">
            <path d="M320 106 V188" stroke="rgba(34,211,238,0.4)" strokeWidth="1.6" strokeDasharray="4 5" />
            <path d="M320 238 V376" stroke="rgba(34,211,238,0.55)" strokeWidth="1.8" strokeDasharray="5 6" />
            <path d="M112 182 L286 208" stroke="rgba(148,163,184,0.23)" strokeWidth="1.3" />
            <path d="M112 318 L286 238" stroke="rgba(148,163,184,0.23)" strokeWidth="1.3" />
            <path d="M354 402 L528 354" stroke="rgba(148,163,184,0.23)" strokeWidth="1.3" />
            <path d="M354 430 L528 502" stroke="rgba(148,163,184,0.23)" strokeWidth="1.3" />

            <path d="M320 106 V188" stroke="rgba(34,211,238,0.9)" strokeWidth="1.5" strokeDasharray="2 10" className="animate-dash-flow" />
            <path d="M320 238 V376" stroke="rgba(34,211,238,0.9)" strokeWidth="1.5" strokeDasharray="2 10" className="animate-dash-flow" />
          </g>

          {/* Moving packets */}
          <g fill="#22d3ee" filter="url(#hero-glow)">
            <circle r="4">
              <animateMotion dur="2.6s" repeatCount="indefinite" path="M112 182 L286 208" />
              <animate attributeName="opacity" values="0;1;1;0" dur="2.6s" repeatCount="indefinite" />
            </circle>
            <circle r="4">
              <animateMotion dur="2.6s" begin="0.9s" repeatCount="indefinite" path="M320 238 V376" />
              <animate attributeName="opacity" values="0;1;1;0" dur="2.6s" begin="0.9s" repeatCount="indefinite" />
            </circle>
            <circle r="4">
              <animateMotion dur="2.6s" begin="1.8s" repeatCount="indefinite" path="M354 402 L528 354" />
              <animate attributeName="opacity" values="0;1;1;0" dur="2.6s" begin="1.8s" repeatCount="indefinite" />
            </circle>
            <circle r="3.5" fill="#34d399">
              <animateMotion dur="3.4s" begin="0.4s" repeatCount="indefinite" path="M112 318 L286 238" />
              <animate attributeName="opacity" values="0;1;1;0" dur="3.4s" begin="0.4s" repeatCount="indefinite" />
            </circle>
            <circle r="3.5" fill="#34d399">
              <animateMotion dur="3.4s" begin="1.6s" repeatCount="indefinite" path="M320 238 V376" />
              <animate attributeName="opacity" values="0;1;1;0" dur="3.4s" begin="1.6s" repeatCount="indefinite" />
            </circle>
          </g>

          {/* Router */}
          <g transform="translate(320 74)">
            <circle r="34" fill="rgba(52,211,153,0.06)" />
            <circle r="24" fill="#08141c" stroke="#34d399" strokeWidth="1.5" />
            <path
              d="M-10-10l6-6m0 0-6 0m6 0 0 6M10 10l-6 6m0 0 6 0m-6 0 0-6M10-10l6-6m0 0-6 0m6 0 0 6M-10 10l-6 6m0 0 6 0m-6 0 0-6"
              stroke="#34d399"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <text y="50" textAnchor="middle" fill="#d6e2ee" fontSize="11" fontFamily="var(--font-jetbrains-mono)" letterSpacing="1.5">
              MAIN-RTR
            </text>
            <text y="65" textAnchor="middle" fill="#4b6478" fontSize="8" fontFamily="var(--font-jetbrains-mono)" letterSpacing="1.2">
              192.168.10.1 / .20.1
            </text>
          </g>

          {/* Main switch */}
          <g transform="translate(320 214)">
            <rect x="-54" y="-28" width="108" height="56" rx="4" fill="rgba(34,211,238,0.04)" stroke="rgba(34,211,238,0.14)" />
            <rect x="-36" y="-15" width="72" height="30" rx="3" fill="#08141c" stroke="#22d3ee" strokeWidth="1.4" />
            <path d="M-25 10h9M-9 10h9M7 10h9M23 10h9" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M-25 2h50" stroke="rgba(34,211,238,0.35)" strokeWidth="1" />
            <text y="43" textAnchor="middle" fill="#d6e2ee" fontSize="11" fontFamily="var(--font-jetbrains-mono)" letterSpacing="1.5">
              MAIN-SW
            </text>
            <text y="57" textAnchor="middle" fill="#4b6478" fontSize="8" fontFamily="var(--font-jetbrains-mono)" letterSpacing="1.2">
              CORE / 802.1Q
            </text>
          </g>

          {/* Sub switch */}
          <g transform="translate(320 404)">
            <rect x="-54" y="-28" width="108" height="56" rx="4" fill="rgba(34,211,238,0.04)" stroke="rgba(34,211,238,0.14)" />
            <rect x="-36" y="-15" width="72" height="30" rx="3" fill="#08141c" stroke="#22d3ee" strokeWidth="1.4" />
            <path d="M-25 10h9M-9 10h9M7 10h9M23 10h9" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M-25 2h50" stroke="rgba(34,211,238,0.35)" strokeWidth="1" />
            <text y="43" textAnchor="middle" fill="#d6e2ee" fontSize="11" fontFamily="var(--font-jetbrains-mono)" letterSpacing="1.5">
              SUB-SW
            </text>
            <text y="57" textAnchor="middle" fill="#4b6478" fontSize="8" fontFamily="var(--font-jetbrains-mono)" letterSpacing="1.2">
              ACCESS / FLOOR 2
            </text>
          </g>

          {/* PCs on main */}
          <g transform="translate(112 168)">
            <rect x="-26" y="-19" width="52" height="34" rx="3" fill="#0b1722" stroke="#94a3b8" strokeWidth="1.2" />
            <path d="M-9 22h18M0 15v7" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" />
            <text y="42" textAnchor="middle" fill="#9fb0c2" fontSize="9" fontFamily="var(--font-jetbrains-mono)">
              PC0 · VLAN 10
            </text>
          </g>
          <g transform="translate(112 330)">
            <rect x="-26" y="-19" width="52" height="34" rx="3" fill="#0b1722" stroke="#94a3b8" strokeWidth="1.2" />
            <path d="M-9 22h18M0 15v7" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" />
            <text y="42" textAnchor="middle" fill="#9fb0c2" fontSize="9" fontFamily="var(--font-jetbrains-mono)">
              PC2 · VLAN 20
            </text>
          </g>

          {/* PCs on sub */}
          <g transform="translate(536 340)">
            <rect x="-26" y="-19" width="52" height="34" rx="3" fill="#0b1722" stroke="#94a3b8" strokeWidth="1.2" />
            <path d="M-9 22h18M0 15v7" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" />
            <text y="42" textAnchor="middle" fill="#9fb0c2" fontSize="9" fontFamily="var(--font-jetbrains-mono)">
              PC4 · VLAN 10
            </text>
          </g>
          <g transform="translate(536 488)">
            <rect x="-26" y="-19" width="52" height="34" rx="3" fill="#0b1722" stroke="#94a3b8" strokeWidth="1.2" />
            <path d="M-9 22h18M0 15v7" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" />
            <text y="42" textAnchor="middle" fill="#9fb0c2" fontSize="9" fontFamily="var(--font-jetbrains-mono)">
              PC6 · VLAN 20
            </text>
          </g>

          <text x="336" y="176" fill="rgba(148,163,184,0.55)" fontSize="8" fontFamily="var(--font-jetbrains-mono)" letterSpacing="1.2">
            VLAN 10
          </text>
          <text x="336" y="302" fill="rgba(52,211,153,0.65)" fontSize="8" fontFamily="var(--font-jetbrains-mono)" letterSpacing="1.2">
            VLAN 20
          </text>
          <text x="336" y="330" fill="rgba(34,211,238,0.7)" fontSize="8" fontFamily="var(--font-jetbrains-mono)" letterSpacing="1.2">
            TRUNK
          </text>
        </svg>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060d14] via-[#060d14]/60 to-transparent" />
      </div>

      <div className="border-t border-white/[0.07] px-4 py-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="size-1 rounded-full bg-cyan-400" />
            VLAN 10
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1 rounded-full bg-emerald-400" />
            VLAN 20
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-px w-4 border-t border-dashed border-cyan-400/70" />
            802.1Q trunk
          </span>
          <span className="ml-auto hidden text-slate-600 sm:inline">
            TTL 127 · 1 routed hop
          </span>
        </div>
      </div>
    </div>
  );
}
