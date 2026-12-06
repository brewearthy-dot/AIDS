import { html, motion } from '../lib/reactBridge.js';

export function CyberHandOverlay({ activeColor = '#A855F7', isExpanded = false }) {
  return html`
    <div
      className=${`fixed -bottom-4 -right-2 pointer-events-none select-none z-10 w-[165px] sm:w-[210px] lg:w-[255px] xl:w-[290px] overflow-visible transition-opacity duration-500 ${
        isExpanded ? 'opacity-20 lg:opacity-45' : 'opacity-45 lg:opacity-95'
      }`}
      aria-hidden="true"
    >
      <!-- Upward Hologram Projection Cone emanating from the Cybernetic Hand -->
      <${motion.div}
        animate=${{
          opacity: isExpanded ? [0.42, 0.65, 0.42] : [0.28, 0.46, 0.28],
          scaleY: [0.98, 1.03, 0.98],
        }}
        transition=${{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[36%] right-[24%] w-[420px] h-[460px] origin-bottom-right"
        style=${{
          background: `conic-gradient(from 195deg at 88% 96%, transparent 0deg, ${activeColor}2e 18deg, rgba(56, 189, 248, 0.22) 34deg, rgba(168, 85, 247, 0.14) 48deg, transparent 65deg)`,
          filter: 'blur(26px)',
        }}
      />

      <!-- Floating Cybernetic Hand SVG -->
      <${motion.div}
        animate=${{ y: [0, -8, 0], rotate: [0, -0.7, 0] }}
        transition=${{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-full"
      >
        <svg
          viewBox="0 0 420 410"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto drop-shadow-[0_0_28px_rgba(168,85,247,0.45)]"
        >
          <defs>
            <linearGradient id="cyberMetal" x1="120" y1="60" x2="380" y2="400" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B256B" />
              <stop offset="45%" stopColor="#1E113F" />
              <stop offset="100%" stopColor="#0D0620" />
            </linearGradient>
            <linearGradient id="cyberRim" x1="80" y1="40" x2="360" y2="380" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#E879F9" />
            </linearGradient>
            <linearGradient id="holoBeam" x1="210" y1="185" x2="120" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.65" />
              <stop offset="60%" stopColor="#A855F7" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="palmCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="35%" stopColor="#38BDF8" />
              <stop offset="75%" stopColor="#A855F7" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
            </radialGradient>
            <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <!-- Subtle Emitter Light Rays rising from Palm -->
          <polygon points="195,180 40,10 150,5 225,165" fill="url(#holoBeam)" opacity="0.48" />
          <polygon points="215,172 135,0 245,0 242,162" fill="url(#holoBeam)" opacity="0.34" />

          <!-- Forearm & Mechanical Wrist Cuff -->
          <path
            d="M275 305 L390 420 L255 420 L195 322 Z"
            fill="url(#cyberMetal)"
            stroke="url(#cyberRim)"
            strokeWidth="2"
          />
          <path
            d="M206 314 C232 292, 266 284, 294 294 L304 316 C272 308, 238 318, 214 338 Z"
            fill="#190D38"
            stroke="#38BDF8"
            strokeWidth="1.8"
            filter="url(#neonGlow)"
          />
          <line x1="234" y1="332" x2="275" y2="395" stroke="#C084FC" strokeWidth="2.4" strokeOpacity="0.7" />
          <line x1="258" y1="322" x2="308" y2="395" stroke="#38BDF8" strokeWidth="2.4" strokeOpacity="0.7" />
          <circle cx="248" cy="312" r="5" fill="#38BDF8" filter="url(#neonGlow)" />
          <circle cx="276" cy="306" r="4" fill="#E879F9" filter="url(#neonGlow)" />

          <!-- Main Cybernetic Palm Chassis -->
          <path
            d="M150 228 C142 198, 162 172, 198 164 L256 168 C286 178, 304 214, 296 254 L286 292 C258 296, 224 304, 196 312 L162 272 Z"
            fill="url(#cyberMetal)"
            stroke="url(#cyberRim)"
            strokeWidth="2.2"
          />
          <path
            d="M174 232 L198 188 L248 190 L272 232 L256 274 L202 280 Z"
            fill="#12082B"
            stroke="#A855F7"
            strokeWidth="1.4"
            strokeOpacity="0.85"
          />

          <!-- Glowing Hologram Emitter Core in Palm -->
          <circle cx="223" cy="228" r="28" fill="url(#palmCore)" opacity="0.8" />
          <circle cx="223" cy="228" r="14" fill="none" stroke="#38BDF8" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="223" cy="228" r="6" fill="#FFFFFF" filter="url(#neonGlow)" />

          <!-- Thumb -->
          <g>
            <path d="M156 244 L112 214 L126 196 L168 214 Z" fill="url(#cyberMetal)" stroke="#C084FC" strokeWidth="1.8" />
            <path d="M112 214 L76 178 C71 172, 76 162, 85 164 L126 196 Z" fill="url(#cyberMetal)" stroke="#38BDF8" strokeWidth="1.8" />
            <circle cx="118" cy="204" r="4.2" fill="#38BDF8" filter="url(#neonGlow)" />
            <circle cx="84" cy="171" r="3.2" fill="#E879F9" filter="url(#neonGlow)" />
          </g>

          <!-- Index Finger -->
          <g>
            <path d="M168 178 L152 126 L170 121 L188 171 Z" fill="url(#cyberMetal)" stroke="#C084FC" strokeWidth="1.7" />
            <path d="M152 126 L138 82 L155 77 L170 121 Z" fill="url(#cyberMetal)" stroke="#38BDF8" strokeWidth="1.7" />
            <path d="M138 82 L130 52 C129 45, 139 42, 144 48 L155 77 Z" fill="#281552" stroke="#38BDF8" strokeWidth="1.8" />
            <circle cx="161" cy="124" r="3.6" fill="#C084FC" filter="url(#neonGlow)" />
            <circle cx="146" cy="80" r="3.2" fill="#38BDF8" filter="url(#neonGlow)" />
            <circle cx="137" cy="49" r="3.5" fill="#FFFFFF" filter="url(#neonGlow)" />
          </g>

          <!-- Middle Finger -->
          <g>
            <path d="M198 166 L192 108 L211 106 L218 165 Z" fill="url(#cyberMetal)" stroke="#C084FC" strokeWidth="1.7" />
            <path d="M192 108 L188 60 L206 58 L211 106 Z" fill="url(#cyberMetal)" stroke="#38BDF8" strokeWidth="1.7" />
            <path d="M188 60 L187 28 C187 21, 198 20, 201 27 L206 58 Z" fill="#281552" stroke="#38BDF8" strokeWidth="1.8" />
            <circle cx="201" cy="107" r="3.8" fill="#C084FC" filter="url(#neonGlow)" />
            <circle cx="197" cy="59" r="3.3" fill="#38BDF8" filter="url(#neonGlow)" />
            <circle cx="194" cy="27" r="3.6" fill="#FFFFFF" filter="url(#neonGlow)" />
          </g>

          <!-- Ring Finger -->
          <g>
            <path d="M234 168 L244 114 L262 118 L252 172 Z" fill="url(#cyberMetal)" stroke="#C084FC" strokeWidth="1.7" />
            <path d="M244 114 L256 70 L273 74 L262 118 Z" fill="url(#cyberMetal)" stroke="#38BDF8" strokeWidth="1.7" />
            <path d="M256 70 L264 42 C266 36, 276 38, 276 45 L273 74 Z" fill="#281552" stroke="#E879F9" strokeWidth="1.8" />
            <circle cx="253" cy="116" r="3.6" fill="#C084FC" filter="url(#neonGlow)" />
            <circle cx="264" cy="72" r="3.1" fill="#38BDF8" filter="url(#neonGlow)" />
            <circle cx="270" cy="43" r="3.3" fill="#FFFFFF" filter="url(#neonGlow)" />
          </g>

          <!-- Pinky Finger -->
          <g>
            <path d="M270 184 L294 142 L310 150 L286 192 Z" fill="url(#cyberMetal)" stroke="#C084FC" strokeWidth="1.7" />
            <path d="M294 142 L314 108 L328 116 L310 150 Z" fill="url(#cyberMetal)" stroke="#E879F9" strokeWidth="1.7" />
            <path d="M314 108 L326 86 C330 80, 339 84, 336 91 L328 116 Z" fill="#281552" stroke="#E879F9" strokeWidth="1.8" />
            <circle cx="302" cy="146" r="3.3" fill="#C084FC" filter="url(#neonGlow)" />
            <circle cx="321" cy="112" r="2.9" fill="#E879F9" filter="url(#neonGlow)" />
            <circle cx="331" cy="88" r="3.1" fill="#FFFFFF" filter="url(#neonGlow)" />
          </g>

          <!-- Glowing Circuit Traces Across Hand -->
          <path
            d="M223 242 L223 288 M208 228 L175 232 M238 228 L270 232 M214 214 L182 174 M232 214 L244 172"
            stroke="#38BDF8"
            strokeWidth="1.4"
            strokeOpacity="0.8"
            filter="url(#neonGlow)"
          />

          <ellipse
            cx="210"
            cy="148"
            rx="72"
            ry="14"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.2"
            strokeDasharray="6 5"
            opacity="0.55"
          />
        </svg>
      </${motion.div}>
    </div>
  `;
}
