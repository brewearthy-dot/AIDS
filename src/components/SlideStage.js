import {
  html,
  useState,
  useEffect,
  motion,
  AnimatePresence,
} from '../lib/reactBridge.js';

const slideVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir >= 0 ? 72 : -72,
    scale: 0.94,
    rotateY: dir >= 0 ? 6 : -6,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotateY: 0,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir >= 0 ? -72 : 72,
    scale: 0.94,
    rotateY: dir >= 0 ? -6 : 6,
    transition: {
      duration: 0.28,
      ease: [0.4, 0, 1, 1],
    },
  }),
};

/* ---------------- Slide 1: Split Comparison Matrix ---------------- */
function AwarenessGapVisual({ branch, audienceMode }) {
  const data = audienceMode === 'student' ? branch.visualData.student : branch.visualData.owner;

  return html`
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <!-- Left: Surface AI -->
        <div className="rounded-xl p-3.5 bg-white/[0.03] border border-white/15">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-slate-400" />
            <h3 className="font-display font-bold text-xs sm:text-[13px] text-slate-300">
              ${data.leftTitle}
            </h3>
          </div>
          <ul className="space-y-1.5">
            ${data.leftPoints.map(
              (pt) => html`
                <li key=${pt} className="flex items-start gap-2 text-[11px] text-slate-400 leading-snug">
                  <span className="text-rose-400 font-mono mt-0.5">✕</span>
                  <span>${pt}</span>
                </li>
              `
            )}
          </ul>
        </div>

        <!-- Right: Deep Embedded AI -->
        <div
          className="rounded-xl p-3.5"
          style=${{
            background: `linear-gradient(145deg, ${branch.softBg} 0%, rgba(16,8,38,0.85) 100%)`,
            border: `1.5px solid ${branch.color}99`,
            boxShadow: `0 0 22px ${branch.glow}28`,
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style=${{ backgroundColor: branch.color }}
            />
            <h3 className="font-display font-bold text-xs sm:text-[13px] text-white">
              ${data.rightTitle}
            </h3>
          </div>
          <ul className="space-y-1.5">
            ${data.rightPoints.map(
              (pt) => html`
                <li key=${pt} className="flex items-start gap-2 text-[11px] text-slate-100 leading-snug">
                  <span className="text-emerald-400 font-mono mt-0.5">✓</span>
                  <span>${pt}</span>
                </li>
              `
            )}
          </ul>
        </div>
      </div>

      <!-- Animated Leverage Gauges -->
      <div className="rounded-xl p-3 bg-black/25 border border-white/10 space-y-2">
        ${data.gauges.map(
          (g, i) => html`
            <div key=${g.label}>
              <div className="flex justify-between text-[10.5px] font-mono mb-1">
                <span className="text-slate-300">${g.label}</span>
                <span style=${{ color: branch.color }}>${g.value}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <${motion.div}
                  initial=${{ width: 0 }}
                  animate=${{ width: `${g.value}%` }}
                  transition=${{ duration: 0.7, delay: 0.15 + i * 0.1, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style=${{
                    background: `linear-gradient(90deg, ${branch.color}, #38BDF8)`,
                    boxShadow: `0 0 10px ${branch.glow}`,
                  }}
                />
              </div>
            </div>
          `
        )}
      </div>
    </div>
  `;
}

/* ---------------- Slide 2: Industry Split Comparison Cards ---------------- */
function IndustrySplitVisual({ branch, audienceMode, activeSubNodeId, onSelectSubNode }) {
  const sectors = branch.visualData.sectors;
  const selectedId = activeSubNodeId && sectors.some((s) => s.id === activeSubNodeId)
    ? activeSubNodeId
    : sectors[0].id;
  const selectedSector = sectors.find((s) => s.id === selectedId) || sectors[0];

  return html`
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        ${sectors.map((sec) => {
          const isSelected = sec.id === selectedSector.id;
          return html`
            <${motion.button}
              key=${sec.id}
              type="button"
              onClick=${() => onSelectSubNode(sec.id)}
              whileHover=${{ scale: 1.015 }}
              whileTap=${{ scale: 0.985 }}
              className="text-left rounded-xl p-3 transition-all cursor-pointer focus:outline-none"
              style=${{
                background: isSelected ? 'rgba(28, 12, 54, 0.9)' : 'rgba(255,255,255,0.03)',
                border: `1.5px solid ${isSelected ? branch.color : 'rgba(255,255,255,0.12)'}`,
                boxShadow: isSelected ? `0 0 20px ${branch.glow}35` : 'none',
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-display font-bold text-xs sm:text-[13px] text-white">
                  ${sec.name}
                </span>
                <span
                  className="text-[9.5px] font-mono px-2 py-0.5 rounded-full"
                  style=${{
                    color: branch.color,
                    backgroundColor: branch.softBg,
                  }}
                >
                  ${sec.tag}
                </span>
              </div>
              <div className="text-[10.5px] text-slate-400 leading-snug mb-1">
                <span className="font-mono text-[9.5px] text-slate-500 uppercase">Before: </span>
                ${sec.before}
              </div>
              <div className="text-[10.5px] text-slate-100 leading-snug">
                <span className="font-mono text-[9.5px] text-emerald-400 uppercase">With AI: </span>
                ${sec.after}
              </div>
            </${motion.button}>
          `;
        })}
      </div>

      <!-- Focused Sector Impact Strip -->
      <div
        className="rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
        style=${{
          background: branch.softBg,
          border: `1px solid ${branch.color}55`,
        }}
      >
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-white/75">
            ${selectedSector.name} Spotlight:
          </span>
          <span className="text-xs font-display font-semibold text-white">
            ${audienceMode === 'student' ? selectedSector.studentStat : selectedSector.ownerStat}
          </span>
        </div>
        <span className="text-[10px] font-mono text-cyan-300">
          Click any sector card to compare
        </span>
      </div>
    </div>
  `;
}

/* ---------------- Slide 3: Interactive Process Flow Diagram ---------------- */
function ProcessFlowVisual({ branch, activeSubNodeId, onSelectSubNode }) {
  const pipelines = branch.visualData.pipelines;
  const activePipe = pipelines.find((p) => p.id === activeSubNodeId) || pipelines[0];

  return html`
    <div className="flex flex-col gap-3">
      <!-- Workflow Selector Tabs -->
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          ${pipelines.map((pipe) => {
            const isActive = pipe.id === activePipe.id;
            return html`
              <button
                key=${pipe.id}
                type="button"
                onClick=${() => onSelectSubNode(pipe.id)}
                className=${`px-3 py-1.5 rounded-full text-[11px] font-mono transition-all cursor-pointer ${
                  isActive ? 'text-slate-950 font-bold' : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
                style=${isActive ? { backgroundColor: branch.color, boxShadow: `0 0 16px ${branch.glow}` } : {}}
              >
                ${pipe.label}
              </button>
            `;
          })}
        </div>
        <span className="text-[10.5px] font-mono text-emerald-300 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30">
          ⚡ ${activePipe.speed}
        </span>
      </div>

      <!-- 4-Stage Animated Horizontal Pipeline -->
      <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-1">
        ${activePipe.steps.map(
          (step, idx) => html`
            <${motion.div}
              key=${`${activePipe.id}-${step.stage}`}
              initial=${{ opacity: 0, y: 14 }}
              animate=${{ opacity: 1, y: 0 }}
              transition=${{ duration: 0.3, delay: idx * 0.08 }}
              className="relative rounded-xl p-3 bg-[#140933]/85 border border-emerald-400/35 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-1.5">
                  <span
                    className="text-[9.5px] font-mono font-bold uppercase px-1.5 py-0.5 rounded"
                    style=${{
                      color: branch.color,
                      backgroundColor: branch.softBg,
                    }}
                  >
                    ${step.stage}
                  </span>
                  ${idx < activePipe.steps.length - 1
                    ? html`
                        <${motion.span}
                          animate=${{ x: [0, 4, 0], opacity: [0.5, 1, 0.5] }}
                          transition=${{ duration: 1.2, delay: idx * 0.2, repeat: Infinity }}
                          className="text-xs font-bold text-emerald-300"
                        >
                          →
                        </${motion.span}>
                      `
                    : html`<span className="text-xs text-emerald-400">✓</span>`}
                </div>
                <h4 className="font-display font-bold text-xs text-white leading-snug mb-1">
                  ${step.title}
                </h4>
              </div>
              <p className="text-[10.5px] text-slate-300/90 leading-snug">
                ${step.detail}
              </p>
            </${motion.div}>
          `
        )}
      </div>

      <!-- Animated Signal Bus Bar -->
      <div className="relative h-2 rounded-full bg-white/10 overflow-hidden">
        <${motion.div}
          animate=${{ x: ['-35%', '135%'] }}
          transition=${{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          className="absolute top-0 bottom-0 w-1/3 rounded-full"
          style=${{
            background: `linear-gradient(90deg, transparent, ${branch.color}, #FFFFFF, transparent)`,
          }}
        />
      </div>
    </div>
  `;
}

/* ---------------- Slide 4: Live Interactive ROI & Productivity Simulator ---------------- */
function SimulatorVisual({ branch, audienceMode }) {
  const [hours, setHours] = useState(16);
  const [scaleCount, setScaleCount] = useState(5);
  const [adoption, setAdoption] = useState(65);

  const isStudent = audienceMode === 'student';
  const savedHoursPerWeek = Math.round(hours * (adoption / 100) * 0.58 * 10) / 10;
  const savedPerMonth = Math.round(savedHoursPerWeek * 4.3);
  const multiplier = (1 + (adoption / 100) * (isStudent ? 2.2 : 1.8)).toFixed(1);
  const annualImpact = isStudent
    ? Math.round(scaleCount * (1 + adoption / 50))
    : Math.round(savedHoursPerWeek * scaleCount * 50 * 25);

  return html`
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="rounded-xl p-2.5 bg-white/[0.04] border border-white/12">
          <div className="flex justify-between text-[10.5px] font-mono mb-1.5">
            <span className="text-slate-300">${isStudent ? 'Study Hrs/Wk' : 'Manual Hrs/Wk'}</span>
            <span className="text-white font-bold">${hours}h</span>
          </div>
          <input
            type="range"
            min="4"
            max="40"
            value=${hours}
            onChange=${(e) => setHours(Number(e.target.value))}
            aria-label="Weekly Hours"
            className="w-full accent-fuchsia-400 cursor-pointer"
          />
        </div>

        <div className="rounded-xl p-2.5 bg-white/[0.04] border border-white/12">
          <div className="flex justify-between text-[10.5px] font-mono mb-1.5">
            <span className="text-slate-300">${isStudent ? 'Courses/Projects' : 'Team Members'}</span>
            <span className="text-white font-bold">${scaleCount}</span>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            value=${scaleCount}
            onChange=${(e) => setScaleCount(Number(e.target.value))}
            aria-label="Scale Count"
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        <div className="rounded-xl p-2.5 bg-white/[0.04] border border-white/12">
          <div className="flex justify-between text-[10.5px] font-mono mb-1.5">
            <span className="text-slate-300">AI Adoption</span>
            <span className="text-white font-bold">${adoption}%</span>
          </div>
          <input
            type="range"
            min="15"
            max="95"
            step="5"
            value=${adoption}
            onChange=${(e) => setAdoption(Number(e.target.value))}
            aria-label="AI Adoption Percentage"
            className="w-full accent-violet-400 cursor-pointer"
          />
        </div>
      </div>

      <!-- Live Computed KPI Output Tiles -->
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl p-3 bg-[#150a35]/85 border border-violet-400/35 text-center">
          <div className="text-[10px] font-mono uppercase text-violet-300 mb-0.5">
            Hours Reclaimed / Mo
          </div>
          <div className="font-display font-bold text-xl sm:text-2xl text-white">
            ${savedPerMonth}h
          </div>
        </div>
        <div className="rounded-xl p-3 bg-[#150a35]/85 border border-cyan-400/35 text-center">
          <div className="text-[10px] font-mono uppercase text-cyan-300 mb-0.5">
            Output Velocity
          </div>
          <div className="font-display font-bold text-xl sm:text-2xl text-cyan-300">
            ${multiplier}x
          </div>
        </div>
        <div className="rounded-xl p-3 bg-[#150a35]/85 border border-emerald-400/35 text-center">
          <div className="text-[10px] font-mono uppercase text-emerald-300 mb-0.5">
            ${isStudent ? 'Portfolio Projects/Yr' : 'Est. Annual Value'}
          </div>
          <div className="font-display font-bold text-xl sm:text-2xl text-emerald-300">
            ${isStudent ? `${annualImpact} shipped` : `$${annualImpact.toLocaleString()}`}
          </div>
        </div>
      </div>

      <!-- Live Comparative Bar -->
      <div className="rounded-xl p-3 bg-black/25 border border-white/10 space-y-2">
        <div>
          <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
            <span>Traditional Manual Baseline</span>
            <span>1.0x output</span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[32%] rounded-full bg-slate-500" />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[10px] font-mono text-white mb-1">
            <span>AI-Augmented ${isStudent ? 'Student' : 'Business Team'}</span>
            <span className="text-fuchsia-300">${multiplier}x output</span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <${motion.div}
              animate=${{ width: `${Math.min(100, Math.round(Number(multiplier) * 31))}%` }}
              transition=${{ type: 'spring', stiffness: 200, damping: 24 }}
              className="h-full rounded-full"
              style=${{
                background: 'linear-gradient(90deg, #C084FC, #22D3EE)',
                boxShadow: '0 0 12px rgba(192,132,252,0.7)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ---------------- Slide 5: Myth-Buster & Guardrail Shield ---------------- */
function ChallengesVisual({ branch, audienceMode }) {
  const [flippedIds, setFlippedIds] = useState({ m1: true });
  const [checkedGuardrails, setCheckedGuardrails] = useState({ g1: true, g2: true, g3: false, g4: false });

  const myths = branch.visualData.myths;
  const guardrails = branch.visualData.guardrails;
  const checkedCount = Object.values(checkedGuardrails).filter(Boolean).length;
  const readinessPct = Math.round((checkedCount / guardrails.length) * 100);

  return html`
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 gap-2">
        ${myths.map((item) => {
          const isReality = Boolean(flippedIds[item.id]);
          const realityText = audienceMode === 'student' ? item.realityStudent : item.realityOwner;

          return html`
            <button
              key=${item.id}
              type="button"
              onClick=${() => setFlippedIds((p) => ({ ...p, [item.id]: !p[item.id] }))}
              className="text-left rounded-xl px-3.5 py-2.5 transition-all cursor-pointer focus:outline-none"
              style=${{
                background: isReality ? 'rgba(8, 40, 56, 0.78)' : 'rgba(255,255,255,0.03)',
                border: `1.5px solid ${isReality ? branch.color : 'rgba(255,255,255,0.14)'}`,
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span
                  className="text-[9.5px] font-mono uppercase font-bold px-2 py-0.5 rounded-full"
                  style=${{
                    color: isReality ? '#082F49' : '#FDA4AF',
                    backgroundColor: isReality ? '#22D3EE' : 'rgba(244,63,94,0.18)',
                  }}
                >
                  ${isReality ? 'Reality Check ✓' : 'Common Myth ✕'}
                </span>
                <span className="text-[10px] font-mono text-cyan-300/80">Click to flip</span>
              </div>
              <p className="text-[11.5px] text-white leading-snug">
                ${isReality ? realityText : item.myth}
              </p>
            </button>
          `;
        })}
      </div>

      <!-- Interactive Guardrail Shield Checklist -->
      <div className="rounded-xl p-3 bg-black/25 border border-cyan-400/30">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10.5px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive AI Safety Shield
          </span>
          <span className="text-xs font-mono font-bold text-white">
            Readiness: <span className="text-cyan-300">${readinessPct}%</span>
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          ${guardrails.map((g) => {
            const on = Boolean(checkedGuardrails[g.id]);
            return html`
              <button
                key=${g.id}
                type="button"
                onClick=${() => setCheckedGuardrails((p) => ({ ...p, [g.id]: !p[g.id] }))}
                className=${`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11px] text-left transition-all cursor-pointer ${
                  on ? 'bg-cyan-500/20 border border-cyan-400/60 text-white' : 'bg-white/5 border border-white/10 text-slate-400'
                }`}
              >
                <span className="font-mono text-xs">${on ? '☑' : '☐'}</span>
                <span className="truncate">${g.label}</span>
              </button>
            `;
          })}
        </div>
      </div>
    </div>
  `;
}

/* ---------------- Slide 6: Interactive 90-Day Action Roadmap ---------------- */
function ActionRoadmapVisual({ branch, audienceMode }) {
  const [completed, setCompleted] = useState({ 0: true });
  const milestones = branch.visualData.milestones;
  const doneCount = Object.values(completed).filter(Boolean).length;
  const pct = Math.round((doneCount / milestones.length) * 100);

  return html`
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className="text-orange-300 uppercase tracking-wider">90-Day Execution Tracker</span>
        <span className="text-white">${doneCount}/${milestones.length} Milestones Active (${pct}%)</span>
      </div>

      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
        <${motion.div}
          animate=${{ width: `${pct}%` }}
          transition=${{ duration: 0.35 }}
          className="h-full rounded-full"
          style=${{ background: 'linear-gradient(90deg, #F97316, #FBBF24)' }}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        ${milestones.map((m, idx) => {
          const isDone = Boolean(completed[idx]);
          const taskText = audienceMode === 'student' ? m.studentTask : m.ownerTask;

          return html`
            <button
              key=${m.phase}
              type="button"
              onClick=${() => setCompleted((p) => ({ ...p, [idx]: !p[idx] }))}
              className="text-left rounded-xl p-3 transition-all cursor-pointer focus:outline-none"
              style=${{
                background: isDone ? 'rgba(249, 115, 22, 0.16)' : 'rgba(255,255,255,0.03)',
                border: `1.5px solid ${isDone ? branch.color : 'rgba(255,255,255,0.14)'}`,
                boxShadow: isDone ? `0 0 18px ${branch.glow}30` : 'none',
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className="text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full"
                  style=${{
                    color: isDone ? '#0F172A' : branch.color,
                    backgroundColor: isDone ? branch.color : branch.softBg,
                  }}
                >
                  ${m.phase}
                </span>
                <span className="text-[10px] font-mono text-amber-300">${isDone ? '✓ Done' : m.kpi}</span>
              </div>
              <h4 className="font-display font-bold text-xs sm:text-[13px] text-white mb-0.5">
                ${m.title}
              </h4>
              <p className="text-[10.5px] text-slate-200/90 leading-snug">
                ${taskText}
              </p>
            </button>
          `;
        })}
      </div>
    </div>
  `;
}

export function SlideStage({
  branch,
  direction,
  audienceMode,
  activeSubNodeId,
  onSelectSubNode,
  onPrevSlide,
  onNextSlide,
}) {
  if (!branch) return null;

  const activeData = audienceMode === 'student' ? branch.slideDetail.student : branch.slideDetail.owner;

  const renderVisual = () => {
    switch (branch.id) {
      case 'awareness-gap':
        return html`<${AwarenessGapVisual} branch=${branch} audienceMode=${audienceMode} />`;
      case 'industry-transformation':
        return html`<${IndustrySplitVisual} branch=${branch} audienceMode=${audienceMode} activeSubNodeId=${activeSubNodeId} onSelectSubNode=${onSelectSubNode} />`;
      case 'process-automation':
        return html`<${ProcessFlowVisual} branch=${branch} activeSubNodeId=${activeSubNodeId} onSelectSubNode=${onSelectSubNode} />`;
      case 'benefits-students-owners':
        return html`<${SimulatorVisual} branch=${branch} audienceMode=${audienceMode} />`;
      case 'challenges-myths':
        return html`<${ChallengesVisual} branch=${branch} audienceMode=${audienceMode} />`;
      case 'future-action-plan':
        return html`<${ActionRoadmapVisual} branch=${branch} audienceMode=${audienceMode} />`;
      default:
        return null;
    }
  };

  return html`
    <div
      className="relative z-20 w-full lg:w-[53%] xl:w-[54%]"
      style=${{ perspective: '1200px' }}
    >
      <${AnimatePresence} mode="wait" custom=${direction}>
        <${motion.section}
          key=${branch.id}
          custom=${direction}
          variants=${slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          aria-label=${`Slide ${branch.index}: ${branch.title}`}
          className="rounded-2xl p-4 sm:p-5 backdrop-blur-xl text-slate-100 shadow-[0_22px_60px_rgba(0,0,0,0.65)]"
          style=${{
            background: 'linear-gradient(155deg, rgba(18, 9, 44, 0.92) 0%, rgba(10, 5, 26, 0.88) 100%)',
            border: `1.5px solid ${branch.color}88`,
            boxShadow: `0 22px 60px rgba(0, 0, 0, 0.65), 0 0 32px ${branch.glow}28`,
          }}
        >
          <!-- Slide Header -->
          <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span
                  className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full"
                  style=${{
                    color: branch.color,
                    backgroundColor: branch.softBg,
                    border: `1px solid ${branch.color}55`,
                  }}
                >
                  ${branch.badge}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                  ${branch.layoutLabel}
                </span>
              </div>
              <h2 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                ${branch.slideDetail.headline}
              </h2>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick=${onPrevSlide}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-mono text-white cursor-pointer transition-colors"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick=${onNextSlide}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold text-slate-950 cursor-pointer transition-all hover:brightness-110"
                style=${{ backgroundColor: branch.color }}
              >
                Next →
              </button>
            </div>
          </div>

          <!-- Bespoke Interactive Visual Diagram per Slide -->
          <div className="mb-3">
            ${renderVisual()}
          </div>

          <!-- Real-World Case & Tools Footer -->
          <div className="rounded-xl px-3 py-2.5 bg-white/[0.04] border border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-violet-300">
                ${audienceMode === 'student' ? 'Student Spotlight' : 'Business Owner Spotlight'}
              </span>
              <span className="text-[10px] font-mono text-emerald-300">
                ${activeData.metric}
              </span>
            </div>
            <p className="text-[11px] text-slate-200/95 leading-snug mb-2">
              ${activeData.example}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[9.5px] font-mono uppercase text-slate-400">Tools:</span>
              ${activeData.tools.map(
                (tool) => html`
                  <span
                    key=${tool}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/10 border border-white/15 text-slate-100"
                  >
                    ${tool}
                  </span>
                `
              )}
            </div>
          </div>
        </${motion.section}>
      </${AnimatePresence}>
    </div>
  `;
}
