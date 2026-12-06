import { html } from '../lib/reactBridge.js';
import { MIND_MAP_BRANCHES } from '../data/mindMapData.js';

export function PresentationControls({
  activeBranchId,
  onPrevSlide,
  onNextSlide,
  onSelectBranch,
}) {
  const activeIdx = MIND_MAP_BRANCHES.findIndex((b) => b.id === activeBranchId);
  const slideLabel = activeIdx === -1 ? 'Overview' : `${activeIdx + 1} / ${MIND_MAP_BRANCHES.length}`;

  return html`
    <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-[#12072b]/75 border border-violet-400/35 backdrop-blur-xl shadow-[0_8px_28px_rgba(0,0,0,0.45)]">
      <button
        type="button"
        onClick=${onPrevSlide}
        title="Previous Slide (Left Arrow)"
        aria-label="Previous Slide"
        className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-mono text-white transition-colors cursor-pointer"
      >
        ←
      </button>

      <!-- Slide Dots -->
      <div className="hidden sm:flex items-center gap-1.5 px-1">
        <button
          type="button"
          onClick=${() => onSelectBranch(null)}
          title="Overview (All 6 Branches)"
          aria-label="Overview"
          className=${`h-2 rounded-full transition-all cursor-pointer ${
            activeIdx === -1 ? 'w-5 bg-white shadow-[0_0_8px_#fff]' : 'w-2 bg-white/30 hover:bg-white/60'
          }`}
        />
        ${MIND_MAP_BRANCHES.map((branch, idx) => {
          const isCurrent = idx === activeIdx;
          return html`
            <button
              key=${branch.id}
              type="button"
              onClick=${() => onSelectBranch(branch.id)}
              title=${`${branch.index}. ${branch.title}`}
              aria-label=${`Slide ${branch.index}: ${branch.title}`}
              className="h-2 rounded-full transition-all cursor-pointer"
              style=${{
                width: isCurrent ? '20px' : '8px',
                backgroundColor: isCurrent ? branch.color : 'rgba(255,255,255,0.28)',
                boxShadow: isCurrent ? `0 0 10px ${branch.color}` : 'none',
              }}
            />
          `;
        })}
      </div>

      <span className="text-[11px] font-mono text-violet-200/95 px-1 whitespace-nowrap">
        ${slideLabel}
      </span>

      <button
        type="button"
        onClick=${onNextSlide}
        title="Next Slide (Right Arrow)"
        aria-label="Next Slide"
        className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-mono text-white transition-colors cursor-pointer"
      >
        →
      </button>
    </div>
  `;
}
