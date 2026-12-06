import { html, motion, AnimatePresence } from '../lib/reactBridge.js';

export function SlideDetailCard({ branch, audienceMode, onClose }) {
  if (!branch) return null;

  const activeData = audienceMode === 'student' ? branch.slideDetail.student : branch.slideDetail.owner;
  const compareData = audienceMode === 'student' ? branch.slideDetail.owner : branch.slideDetail.student;
  const activeRoleLabel = audienceMode === 'student' ? 'Student Focus' : 'Business Owner Focus';
  const compareRoleLabel = audienceMode === 'student' ? 'For Business Owners' : 'For Students';

  return html`
    <${AnimatePresence} mode="wait">
      <${motion.aside}
        key=${`${branch.id}-${audienceMode}`}
        initial=${{ opacity: 0, y: 18, scale: 0.97 }}
        animate=${{ opacity: 1, y: 0, scale: 1 }}
        exit=${{ opacity: 0, y: 14, scale: 0.97 }}
        transition=${{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Slide Detail Card"
        className="relative lg:fixed lg:bottom-4 lg:left-6 z-30 mx-auto mb-4 lg:mb-0 w-[calc(100vw-2rem)] sm:w-[540px] lg:w-[520px] xl:w-[560px] rounded-2xl p-3.5 backdrop-blur-xl text-slate-100 shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
        style=${{
          background: 'linear-gradient(145deg, rgba(16, 8, 38, 0.92) 0%, rgba(11, 5, 28, 0.86) 100%)',
          border: `1.5px solid ${branch.color}88`,
          boxShadow: `0 18px 48px rgba(0, 0, 0, 0.65), 0 0 28px ${branch.glow}35`,
        }}
      >
        <!-- Header Row -->
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span
                className="text-[9.5px] font-mono font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full"
                style=${{
                  color: branch.color,
                  backgroundColor: branch.softBg,
                  border: `1px solid ${branch.color}50`,
                }}
              >
                ${branch.badge}
              </span>
              <span className="text-[9.5px] font-mono uppercase tracking-wider text-cyan-300/90">
                ${activeRoleLabel}
              </span>
            </div>
            <h2 className="font-display font-bold text-sm text-white leading-snug">
              ${branch.slideDetail.headline}
            </h2>
          </div>

          <button
            type="button"
            onClick=${onClose}
            aria-label="Close Slide Detail Card"
            className="w-5 h-5 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white text-[11px] transition-colors cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>

        <!-- Tailored Summary -->
        <p className="text-[11.5px] text-slate-200/90 leading-snug mb-2">
          ${activeData.summary}
        </p>

        <!-- Real-World Example Box -->
        <div
          className="rounded-xl px-3 py-1.5 mb-2"
          style=${{
            background: 'rgba(255, 255, 255, 0.04)',
            borderLeft: `3px solid ${branch.color}`,
          }}
        >
          <div className="flex items-center justify-between gap-2 mb-0.5">
            <span className="text-[9.5px] font-mono uppercase tracking-wider text-violet-300">
              Real-World Example
            </span>
            <span className="text-[9.5px] font-mono text-emerald-300 truncate">
              ${activeData.metric}
            </span>
          </div>
          <p className="text-[11px] text-slate-100/95 leading-snug">
            ${activeData.example}
          </p>
        </div>

        <!-- Tools + Dual Perspective Strip -->
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-white/10">
          <span className="text-[9.5px] font-mono uppercase text-slate-400 mr-0.5">Tools:</span>
          ${activeData.tools.map(
            (tool) => html`
              <span
                key=${tool}
                className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-white/10 border border-white/15 text-slate-100 whitespace-nowrap"
              >
                ${tool}
              </span>
            `
          )}
        </div>

        <div className="mt-1.5 pt-1.5 border-t border-white/10 flex items-center gap-2 text-[10.5px] text-slate-300/85">
          <span className="font-mono text-[9.5px] uppercase tracking-wider text-fuchsia-300 shrink-0">
            ${compareRoleLabel}:
          </span>
          <span className="truncate">${compareData.metric} · ${compareData.tools.slice(0, 2).join(', ')}</span>
        </div>
      </${motion.aside}>
    </${AnimatePresence}>
  `;
}
