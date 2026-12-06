import {
  html,
  useState,
  useRef,
  useCallback,
  useLayoutEffect,
  motion,
} from '../lib/reactBridge.js';
import { ROOT_NODE, MIND_MAP_BRANCHES } from '../data/mindMapData.js';

function buildBezierPath(x1, y1, x2, y2, tension = 0.54) {
  const dx = Math.max(24, (x2 - x1) * tension);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export function MindMapStage({
  activeBranchId,
  onSelectBranch,
  activeSubNodeId,
  onSelectSubNode,
  audienceMode,
  onStartPresentation,
}) {
  const stageRef = useRef(null);
  const rootRef = useRef(null);
  const branchRefs = useRef({});
  const subRefs = useRef({});

  const [rootPaths, setRootPaths] = useState([]);
  const [subPaths, setSubPaths] = useState([]);
  const [svgSize, setSvgSize] = useState({ width: 900, height: 420 });

  const activeBranch = MIND_MAP_BRANCHES.find((b) => b.id === activeBranchId) || null;
  const isCompact = Boolean(activeBranch);

  const measureGeometry = useCallback(() => {
    const stageEl = stageRef.current;
    const rootEl = rootRef.current;
    if (!stageEl || !rootEl || !rootEl.isConnected) return;

    const stageRect = stageEl.getBoundingClientRect();
    const rootRect = rootEl.getBoundingClientRect();
    if (stageRect.width === 0 || rootRect.width === 0) return;

    setSvgSize({
      width: Math.max(stageRect.width, 280),
      height: Math.max(stageRect.height, 260),
    });

    const rx = rootRect.right - stageRect.left;
    const ry = rootRect.top + rootRect.height / 2 - stageRect.top;

    const nextRootPaths = MIND_MAP_BRANCHES.map((branch) => {
      const bEl = branchRefs.current[branch.id];
      if (!bEl || !bEl.isConnected) return null;
      const bRect = bEl.getBoundingClientRect();
      if (bRect.width === 0 || bRect.height === 0) return null;
      const bx = bRect.left - stageRect.left;
      const by = bRect.top + bRect.height / 2 - stageRect.top;
      return {
        id: branch.id,
        color: branch.color,
        glow: branch.glow,
        d: buildBezierPath(rx, ry, bx, by, 0.55),
        endX: bx,
        endY: by,
      };
    }).filter(Boolean);

    setRootPaths(nextRootPaths);

    if (activeBranch) {
      const activeBranchEl = branchRefs.current[activeBranch.id];
      if (activeBranchEl && activeBranchEl.isConnected) {
        const abRect = activeBranchEl.getBoundingClientRect();
        const ax = abRect.right - stageRect.left;
        const ay = abRect.top + abRect.height / 2 - stageRect.top;

        const nextSubPaths = activeBranch.subNodes.map((sub) => {
          const sEl = subRefs.current[sub.id];
          if (!sEl || !sEl.isConnected) return null;
          const sRect = sEl.getBoundingClientRect();
          if (sRect.width === 0 || sRect.height === 0) return null;
          const sx = sRect.left - stageRect.left;
          const sy = sRect.top + sRect.height / 2 - stageRect.top;
          return {
            id: sub.id,
            branchId: activeBranch.id,
            color: activeBranch.color,
            d: buildBezierPath(ax, ay, sx, sy, 0.5),
            endX: sx,
            endY: sy,
          };
        }).filter(Boolean);

        if (nextSubPaths.length === activeBranch.subNodes.length) {
          setSubPaths(nextSubPaths);
        }
      }
    } else {
      setSubPaths([]);
    }
  }, [activeBranch]);

  useLayoutEffect(() => {
    setSubPaths([]);
    measureGeometry();
    const raf1 = requestAnimationFrame(measureGeometry);
    const raf2 = requestAnimationFrame(() => requestAnimationFrame(measureGeometry));
    const t1 = setTimeout(measureGeometry, 90);
    const t2 = setTimeout(measureGeometry, 320);
    const t3 = setTimeout(measureGeometry, 540);

    const observer = new ResizeObserver(() => measureGeometry());
    if (stageRef.current) observer.observe(stageRef.current);
    window.addEventListener('resize', measureGeometry);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      observer.disconnect();
      window.removeEventListener('resize', measureGeometry);
    };
  }, [measureGeometry, activeBranchId, audienceMode, isCompact]);

  // Subtle vertical focus pan offset synchronized with active branch index (1..6)
  const panOffsetY = activeBranch ? (3.5 - activeBranch.index) * 5 : 0;

  return html`
    <${motion.div}
      layout
      animate=${{
        y: panOffsetY,
        scale: isCompact ? 0.97 : 1,
      }}
      transition=${{ type: 'spring', stiffness: 260, damping: 28 }}
      className=${`relative z-10 flex items-center justify-center transition-all ${
        isCompact ? 'w-full lg:w-[47%] xl:w-[46%]' : 'w-full max-w-[1220px] mx-auto'
      }`}
    >
      <div
        ref=${stageRef}
        className=${`relative w-full flex flex-col md:flex-row items-center justify-center ${
          isCompact ? 'gap-3 md:gap-5 xl:gap-6 py-1' : 'gap-5 md:gap-9 lg:gap-12 py-2'
        }`}
      >
        <!-- Dynamic SVG Bezier Connector Layer -->
        <svg
          className="hidden md:block absolute inset-0 pointer-events-none overflow-visible z-0"
          width=${svgSize.width}
          height=${svgSize.height}
          viewBox=${`0 0 ${svgSize.width} ${svgSize.height}`}
        >
          <!-- Root to 6 Main Branches Curved Bezier Lines -->
          ${rootPaths.map((p, idx) => {
            const isDimmed = Boolean(activeBranchId) && activeBranchId !== p.id;
            const isActive = activeBranchId === p.id;
            return html`
              <g key=${p.id}>
                <${motion.path}
                  d=${p.d}
                  fill="none"
                  stroke=${p.color}
                  strokeLinecap="round"
                  initial=${{ pathLength: 0, opacity: 0 }}
                  animate=${{
                    pathLength: 1,
                    opacity: isDimmed ? 0.1 : isActive ? 0.65 : 0.32,
                    strokeWidth: isActive ? 7 : 4,
                  }}
                  transition=${{
                    pathLength: { duration: 0.7, delay: idx * 0.05, ease: 'easeOut' },
                    opacity: { duration: 0.25 },
                  }}
                  style=${{ filter: 'blur(4.5px)' }}
                />
                <${motion.path}
                  d=${p.d}
                  fill="none"
                  stroke=${p.color}
                  strokeLinecap="round"
                  initial=${{ pathLength: 0, opacity: 0 }}
                  animate=${{
                    pathLength: 1,
                    opacity: isDimmed ? 0.22 : 0.98,
                    strokeWidth: isActive ? 3 : 2.1,
                  }}
                  transition=${{
                    pathLength: { duration: 0.7, delay: idx * 0.05, ease: 'easeOut' },
                    opacity: { duration: 0.25 },
                  }}
                />
                <!-- Animated Neon Energy Flow along Active Root-to-Branch Bezier -->
                ${isActive
                  ? html`
                      <${motion.path}
                        d=${p.d}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeDasharray="10 26"
                        animate=${{ strokeDashoffset: [0, -72] }}
                        transition=${{ duration: 1.35, repeat: Infinity, ease: 'linear' }}
                        opacity="0.88"
                      />
                    `
                  : null}
                <circle
                  cx=${p.endX}
                  cy=${p.endY}
                  r=${isActive ? 4.5 : 3.2}
                  fill=${p.color}
                  opacity=${isDimmed ? 0.25 : 1}
                />
              </g>
            `;
          })}

          <!-- Active Branch to Auto-Expanded Sub-Nodes Live-Drawing Bezier Lines -->
          ${subPaths.map((sp, idx) => {
            const isSubFocused = !activeSubNodeId || activeSubNodeId === sp.id;
            return html`
              <g key=${`${sp.branchId}-${sp.id}`}>
                <${motion.path}
                  d=${sp.d}
                  fill="none"
                  stroke=${sp.color}
                  strokeLinecap="round"
                  initial=${{ pathLength: 0, opacity: 0 }}
                  animate=${{
                    pathLength: 1,
                    opacity: isSubFocused ? 0.42 : 0.14,
                    strokeWidth: 4.5,
                  }}
                  transition=${{
                    pathLength: { duration: 0.42, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.2 },
                  }}
                  style=${{ filter: 'blur(3.5px)' }}
                />
                <${motion.path}
                  d=${sp.d}
                  fill="none"
                  stroke=${sp.color}
                  strokeLinecap="round"
                  initial=${{ pathLength: 0, opacity: 0 }}
                  animate=${{
                    pathLength: 1,
                    opacity: isSubFocused ? 0.96 : 0.38,
                    strokeWidth: 1.9,
                  }}
                  transition=${{
                    pathLength: { duration: 0.42, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.2 },
                  }}
                />
                <${motion.path}
                  d=${sp.d}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeDasharray="6 22"
                  animate=${{ strokeDashoffset: [0, -56] }}
                  transition=${{ duration: 1.4, delay: idx * 0.12, repeat: Infinity, ease: 'linear' }}
                  opacity=${isSubFocused ? 0.72 : 0.2}
                />
                <circle
                  cx=${sp.endX}
                  cy=${sp.endY}
                  r="3.2"
                  fill=${sp.color}
                  opacity=${isSubFocused ? 1 : 0.4}
                />
              </g>
            `;
          })}
        </svg>

        <!-- Column 1: Root Node (Left) -->
        <div className="relative z-10 shrink-0 flex flex-col items-center">
          <${motion.button}
            ref=${rootRef}
            type="button"
            onClick=${() => onSelectBranch(null)}
            whileHover=${{ scale: 1.03 }}
            whileTap=${{ scale: 0.97 }}
            title="Click to return to full 6-branch Hero Overview"
            className=${`group relative rounded-full bg-white text-slate-950 border-2 border-slate-900/20 shadow-[0_0_26px_rgba(255,255,255,0.62),0_0_48px_rgba(168,85,247,0.45)] transition-all duration-300 focus:outline-none cursor-pointer ${
              isCompact ? 'px-3.5 py-2.5' : 'px-5 py-3.5'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-400 animate-pulse shrink-0" />
              <span
                className=${`font-display font-bold tracking-tight whitespace-nowrap ${
                  isCompact ? 'text-xs sm:text-[13px]' : 'text-sm sm:text-base'
                }`}
              >
                ${ROOT_NODE.title}
              </span>
            </div>
            ${activeBranchId
              ? html`
                  <span className="block text-[9px] font-mono uppercase tracking-wider text-violet-700/85 mt-0.5">
                    Overview
                  </span>
                `
              : null}
          </${motion.button}>
        </div>

        <!-- Column 2: 6 Main Branch Pill Nodes (Middle) -->
        <div className=${`relative z-10 shrink-0 flex flex-col ${isCompact ? 'gap-2' : 'gap-2.5 sm:gap-3'}`}>
          ${MIND_MAP_BRANCHES.map((branch, idx) => {
            const isActive = activeBranchId === branch.id;
            const isDimmed = Boolean(activeBranchId) && !isActive;

            return html`
              <div key=${branch.id} className="relative">
                <!-- Bright Neon Pulse Ring on Active Mind Map Node -->
                ${isActive
                  ? html`
                      <${motion.span}
                        aria-hidden="true"
                        animate=${{ opacity: [0.45, 0.95, 0.45], scale: [1, 1.045, 1] }}
                        transition=${{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -inset-1 rounded-full pointer-events-none"
                        style=${{
                          border: `2px solid ${branch.color}`,
                          boxShadow: `0 0 24px ${branch.glow}, 0 0 42px ${branch.color}55`,
                        }}
                      />
                    `
                  : null}

                <${motion.button}
                  ref=${(el) => {
                    if (el) branchRefs.current[branch.id] = el;
                    else delete branchRefs.current[branch.id];
                  }}
                  type="button"
                  onClick=${() => onSelectBranch(isActive ? null : branch.id)}
                  initial=${{ opacity: 0 }}
                  animate=${{ opacity: isDimmed ? 0.34 : 1 }}
                  whileHover=${{ opacity: 1 }}
                  whileTap=${{ scale: 0.98 }}
                  transition=${{ duration: 0.25, delay: idx * 0.025 }}
                  className=${`group relative flex items-center justify-between gap-2 rounded-full bg-white/95 text-slate-900 text-left cursor-pointer focus:outline-none transition-all ${
                    isCompact
                      ? 'px-3 py-1.5 min-w-[196px] xl:min-w-[218px]'
                      : 'px-4 py-2.5 min-w-[255px] sm:min-w-[285px]'
                  }`}
                  style=${{
                    border: `2.5px solid ${branch.color}`,
                    boxShadow: isActive
                      ? `0 0 26px ${branch.glow}, 0 0 10px ${branch.color}99, inset 0 0 0 1px rgba(255,255,255,0.85)`
                      : `0 0 14px ${branch.glow}45`,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className=${`rounded-full font-mono font-bold flex items-center justify-center text-white shrink-0 ${
                        isCompact ? 'w-4 h-4 text-[9px]' : 'w-5 h-5 text-[10px]'
                      }`}
                      style=${{ backgroundColor: branch.color }}
                    >
                      ${branch.index}
                    </span>
                    <span
                      className=${`font-display font-semibold text-slate-900 whitespace-nowrap ${
                        isCompact ? 'text-[11.5px] xl:text-xs' : 'text-[13.5px] sm:text-sm'
                      }`}
                    >
                      ${branch.title}
                    </span>
                  </div>
                  <span
                    className="text-xs font-bold transition-transform duration-200"
                    style=${{
                      color: branch.color,
                      transform: isActive ? 'rotate(90deg)' : 'rotate(0deg)',
                    }}
                  >
                    ›
                  </span>
                </${motion.button}>
              </div>
            `;
          })}
        </div>

        <!-- Column 3: Auto-Expanding Sub-Pills (Synchronized with Slide) OR Hero Overview Welcome Card -->
        ${activeBranch
          ? html`
              <${motion.div}
                key=${activeBranch.id}
                initial=${{ opacity: 0 }}
                animate=${{ opacity: 1 }}
                transition=${{ duration: 0.22 }}
                className="relative z-10 flex flex-col gap-2 w-full max-w-[230px] xl:max-w-[255px]"
              >
                ${activeBranch.subNodes.map((sub, idx) => {
                  const isSubActive = activeSubNodeId === sub.id;
                  const description = audienceMode === 'student' ? sub.student : sub.owner;

                  return html`
                    <${motion.button}
                      key=${sub.id}
                      ref=${(el) => {
                        if (el) subRefs.current[sub.id] = el;
                        else delete subRefs.current[sub.id];
                      }}
                      type="button"
                      onClick=${() => onSelectSubNode(isSubActive ? null : sub.id)}
                      initial=${{ opacity: 0 }}
                      animate=${{ opacity: 1 }}
                      transition=${{ duration: 0.24, delay: 0.06 + idx * 0.05 }}
                      className="text-left rounded-xl px-3 py-2 backdrop-blur-md transition-all cursor-pointer focus:outline-none"
                      style=${{
                        background: isSubActive
                          ? 'rgba(22, 11, 52, 0.94)'
                          : 'rgba(13, 6, 32, 0.78)',
                        border: `1.5px solid ${isSubActive ? activeBranch.color : `${activeBranch.color}75`}`,
                        boxShadow: isSubActive
                          ? `0 0 20px ${activeBranch.glow}, inset 0 0 14px ${activeBranch.softBg}`
                          : `0 6px 16px rgba(0, 0, 0, 0.45)`,
                      }}
                    >
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style=${{
                            backgroundColor: activeBranch.color,
                            boxShadow: `0 0 8px ${activeBranch.color}`,
                          }}
                        />
                        <span className="text-[11px] xl:text-[11.5px] font-display font-semibold text-white leading-tight">
                          ${sub.title}
                        </span>
                      </div>
                      <p className="text-[10px] leading-snug text-slate-300/90 line-clamp-2">
                        ${description}
                      </p>
                    </${motion.button}>
                  `;
                })}
              </${motion.div}
            `
          : html`
              <${motion.div}
                key="hero-overview-card"
                initial=${{ opacity: 0, x: 20 }}
                animate=${{ opacity: 1, x: 0 }}
                transition=${{ duration: 0.35 }}
                className="relative z-10 flex flex-col justify-between max-w-[320px] rounded-2xl p-4 sm:p-5 bg-[#12082d]/75 border border-violet-400/35 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.5)]"
              >
                <div>
                  <div className="flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-widest text-cyan-300 mb-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    Slide 0 · Hero Mind Map
                  </div>
                  <h1 className="font-display font-bold text-lg text-white leading-snug mb-2">
                    How AI Transforms Industries & Business Processes
                  </h1>
                  <p className="text-xs leading-relaxed text-slate-200/85 mb-4">
                    Explore 6 interactive keynote stages tailored for <strong className="text-cyan-300 font-semibold">Students</strong> and <strong className="text-fuchsia-300 font-semibold">Business Owners</strong>—complete with industry comparison cards, live process flows, and an interactive ROI simulator.
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick=${onStartPresentation}
                    className="w-full py-2.5 px-4 rounded-xl font-display font-bold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-cyan-300 via-white to-fuchsia-300 hover:brightness-110 shadow-[0_0_24px_rgba(168,85,247,0.55)] transition-all cursor-pointer"
                  >
                    Start Keynote Presentation →
                  </button>
                  <p className="text-[10.5px] font-mono text-center text-violet-200/75">
                    Click any branch pill or press <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-white">→</kbd>
                  </p>
                </div>
              </${motion.div}
            `}
      </div>
    </${motion.div}>
  `;
}
