import { html, useState, useEffect, useCallback } from './lib/reactBridge.js';
import { AUDIENCE_MODES, MIND_MAP_BRANCHES } from './data/mindMapData.js';
import { CyberTunnelBg } from './components/CyberTunnelBg.js';
import { CyberHandOverlay } from './components/CyberHandOverlay.js';
import { AudienceSwitcher } from './components/AudienceSwitcher.js';
import { MindMapStage } from './components/MindMapStage.js';
import { SlideStage } from './components/SlideStage.js';
import { PresentationControls } from './components/PresentationControls.js';

export function App() {
  const [audienceMode, setAudienceMode] = useState('student');
  const [activeBranchId, setActiveBranchId] = useState(null);
  const [activeSubNodeId, setActiveSubNodeId] = useState(null);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeBranch = MIND_MAP_BRANCHES.find((b) => b.id === activeBranchId) || null;
  const activeColor = activeBranch ? activeBranch.color : AUDIENCE_MODES[audienceMode].accent;

  const selectBranch = useCallback(
    (branchId, explicitDirection = null) => {
      const oldIdx = MIND_MAP_BRANCHES.findIndex((b) => b.id === activeBranchId);
      const newIdx = MIND_MAP_BRANCHES.findIndex((b) => b.id === branchId);
      if (explicitDirection !== null) {
        setSlideDirection(explicitDirection);
      } else if (oldIdx !== -1 && newIdx !== -1) {
        setSlideDirection(newIdx >= oldIdx ? 1 : -1);
      } else {
        setSlideDirection(1);
      }
      setActiveBranchId(branchId);
      setActiveSubNodeId(null);
    },
    [activeBranchId]
  );

  const stepSlide = useCallback(
    (direction) => {
      const currentIndex = MIND_MAP_BRANCHES.findIndex((b) => b.id === activeBranchId);
      if (direction === 1) {
        if (currentIndex === -1) {
          selectBranch(MIND_MAP_BRANCHES[0].id, 1);
        } else if (currentIndex === MIND_MAP_BRANCHES.length - 1) {
          selectBranch(null, 1);
        } else {
          selectBranch(MIND_MAP_BRANCHES[currentIndex + 1].id, 1);
        }
      } else {
        if (currentIndex === -1) {
          selectBranch(MIND_MAP_BRANCHES[MIND_MAP_BRANCHES.length - 1].id, -1);
        } else if (currentIndex === 0) {
          selectBranch(null, -1);
        } else {
          selectBranch(MIND_MAP_BRANCHES[currentIndex - 1].id, -1);
        }
      }
    },
    [activeBranchId, selectBranch]
  );

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepSlide(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepSlide(-1);
      } else if (e.key === 'Escape') {
        selectBranch(null, -1);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      } else if (e.key >= '1' && e.key <= '6') {
        const target = MIND_MAP_BRANCHES[Number(e.key) - 1];
        if (target) selectBranch(target.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stepSlide, selectBranch, toggleFullscreen]);

  return html`
    <div
      className=${`relative min-h-screen w-full overflow-x-hidden overflow-y-auto lg:overflow-hidden flex flex-col justify-between text-white ${
        isFullscreen ? 'classroom-fullscreen' : ''
      }`}
    >
      <!-- 1. 3D Perspective Grid Tunnel & Glowing Neon-Violet "AI" Watermark -->
      <${CyberTunnelBg} activeColor=${activeColor} />

      <!-- 2. Top HUD Bar -->
      <header className="relative z-30 w-full px-4 sm:px-6 pt-3.5 sm:pt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#12072b]/70 border border-violet-400/30 backdrop-blur-xl">
          <span
            className="w-2.5 h-2.5 rounded-full animate-pulse"
            style=${{
              backgroundColor: activeColor,
              boxShadow: `0 0 10px ${activeColor}`,
            }}
          />
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-xs sm:text-sm tracking-wider uppercase text-white">
              AI Impact Hub
            </span>
            <span className="hidden 2xl:inline text-[11px] font-mono text-violet-200/75">
              ${AUDIENCE_MODES[audienceMode].tagline}
            </span>
          </div>
        </div>

        <div className="order-3 md:order-2 w-full md:w-auto flex justify-center">
          <${PresentationControls}
            activeBranchId=${activeBranchId}
            onPrevSlide=${() => stepSlide(-1)}
            onNextSlide=${() => stepSlide(1)}
            onSelectBranch=${(id) => selectBranch(id)}
          />
        </div>

        <div className="order-2 md:order-3 ml-auto md:ml-0">
          <${AudienceSwitcher}
            audienceMode=${audienceMode}
            onChangeMode=${setAudienceMode}
            isFullscreen=${isFullscreen}
            onToggleFullscreen=${toggleFullscreen}
          />
        </div>
      </header>

      <!-- 3. Synchronized Mind Map + Dynamic Keynote Slide Stage -->
      <main
        className=${`relative z-20 flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-center ${
          activeBranch ? 'gap-5 lg:gap-6' : 'gap-0'
        }`}
      >
        <${MindMapStage}
          activeBranchId=${activeBranchId}
          onSelectBranch=${(id) => selectBranch(id)}
          activeSubNodeId=${activeSubNodeId}
          onSelectSubNode=${setActiveSubNodeId}
          audienceMode=${audienceMode}
          onStartPresentation=${() => selectBranch(MIND_MAP_BRANCHES[0].id, 1)}
        />

        ${activeBranch
          ? html`
              <${SlideStage}
                branch=${activeBranch}
                direction=${slideDirection}
                audienceMode=${audienceMode}
                activeSubNodeId=${activeSubNodeId}
                onSelectSubNode=${setActiveSubNodeId}
                onPrevSlide=${() => stepSlide(-1)}
                onNextSlide=${() => stepSlide(1)}
              />
            `
          : null}
      </main>

      <!-- Subtle Keyboard Legend -->
      <footer className="relative z-20 px-4 sm:px-6 pb-3 flex items-center justify-between pointer-events-none">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#12072b]/70 border border-violet-400/25 backdrop-blur-lg text-[10.5px] font-mono text-violet-200/85">
          <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-white">←</kbd>
          <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-white">→</kbd>
          <span>Step Slides</span>
          <span className="text-white/30">·</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-white">1–6</kbd>
          <span>Jump</span>
          <span className="text-white/30">·</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-white">Esc</kbd>
          <span>Overview</span>
          <span className="text-white/30">·</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-white">F</kbd>
          <span>Classroom</span>
        </div>
      </footer>

      <!-- Bottom-Right Illuminated Cybernetic Hand Hologram Emitter -->
      <${CyberHandOverlay}
        activeColor=${activeColor}
        isExpanded=${Boolean(activeBranchId)}
      />
    </div>
  `;
}
