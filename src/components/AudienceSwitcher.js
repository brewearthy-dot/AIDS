import { html, motion } from '../lib/reactBridge.js';
import { AUDIENCE_MODES } from '../data/mindMapData.js';

export function AudienceSwitcher({ audienceMode, onChangeMode, isFullscreen, onToggleFullscreen }) {
  const modes = [AUDIENCE_MODES.student, AUDIENCE_MODES.owner];

  return html`
    <div className="flex items-center gap-2.5">
      <!-- Glassmorphic Audience Switcher Pill -->
      <div
        role="group"
        aria-label="Audience Mode Switcher"
        className="relative flex items-center p-1 rounded-full bg-[#12072b]/75 border border-violet-400/35 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45),0_0_18px_rgba(168,85,247,0.22)]"
      >
        ${modes.map((mode) => {
          const isSelected = audienceMode === mode.id;
          return html`
            <button
              key=${mode.id}
              type="button"
              onClick=${() => onChangeMode(mode.id)}
              aria-pressed=${isSelected}
              className=${`relative z-10 px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-display font-semibold tracking-wide transition-colors duration-200 cursor-pointer focus:outline-none ${
                isSelected ? 'text-slate-950' : 'text-violet-100/80 hover:text-white'
              }`}
            >
              ${isSelected
                ? html`
                    <${motion.span}
                      layoutId="audience-pill-bg"
                      transition=${{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full -z-10"
                      style=${{
                        background:
                          mode.id === 'student'
                            ? 'linear-gradient(135deg, #67E8F9 0%, #FFFFFF 100%)'
                            : 'linear-gradient(135deg, #E879F9 0%, #FFFFFF 100%)',
                        boxShadow: `0 0 18px ${mode.accent}88`,
                      }}
                    />
                  `
                : null}
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style=${{
                    backgroundColor: isSelected ? '#0F172A' : mode.accent,
                  }}
                />
                ${mode.label}
              </span>
            </button>
          `;
        })}
      </div>

      <!-- Minimal Floating Full-Screen Classroom Button -->
      <button
        type="button"
        onClick=${onToggleFullscreen}
        title=${isFullscreen ? 'Exit Classroom Full-Screen (F)' : 'Enter Classroom Full-Screen (F)'}
        aria-label=${isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
        className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#12072b]/75 hover:bg-violet-900/50 border border-violet-400/35 hover:border-cyan-300/60 backdrop-blur-xl text-violet-100 hover:text-white text-xs font-mono transition-all shadow-[0_6px_24px_rgba(0,0,0,0.45)] cursor-pointer focus:outline-none"
      >
        <svg className="w-4 h-4 text-cyan-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          ${isFullscreen
            ? html`
                <path d="M8 3v3a2 2 0 0 1-2 2H3" />
                <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
                <path d="M3 16h3a2 2 0 0 1 2 2v3" />
                <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
              `
            : html`
                <path d="M3 7V3h4" />
                <path d="M21 7V3h-4" />
                <path d="M3 17v4h4" />
                <path d="M21 17v4h-4" />
              `}
        </svg>
        <span className="hidden sm:inline">${isFullscreen ? 'Exit' : 'Classroom'}</span>
      </button>
    </div>
  `;
}
