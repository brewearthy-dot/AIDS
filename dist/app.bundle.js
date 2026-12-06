(function () {

  'use strict';

// === src/lib/reactBridge.js ===

const React = window.React;
const ReactDOM = window.ReactDOM;
const MotionLib = window.Motion || {};
const htmLib = window.htm;
const html = htmLib.bind(React.createElement);
const {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
  useLayoutEffect,
} = React;
const motion = MotionLib.motion;
const AnimatePresence = MotionLib.AnimatePresence;

// === src/data/mindMapData.js ===

const AUDIENCE_MODES = {
  student: {
    id: 'student',
    label: 'Student Mode',
    shortLabel: 'Students',
    accent: '#22D3EE',
    tagline: 'Career Readiness, AI Literacy & Learning Acceleration',
  },
  owner: {
    id: 'owner',
    label: 'Business Owner Mode',
    shortLabel: 'Business Owners',
    accent: '#A855F7',
    tagline: 'ROI, Workflow Automation & Competitive Advantage',
  },
};
const ROOT_NODE = {
  id: 'root',
  title: 'AI Impact Hub:',
  subtitle: 'Interactive Transformation Map',
};
const MIND_MAP_BRANCHES = [
  {
    id: 'awareness-gap',
    index: 1,
    title: 'The AI Awareness Gap',
    layoutLabel: 'Split Comparison Matrix',
    color: '#A855F7',
    glow: 'rgba(168, 85, 247, 0.55)',
    softBg: 'rgba(168, 85, 247, 0.14)',
    badge: '01 · FOUNDATION',
    subNodes: [
      {
        id: 'surface-vs-system',
        title: 'Chatbots vs. True AI',
        student: 'AI is not just writing essays—it spans predictive ML, vision, code copilots & research agents.',
        owner: 'AI goes far beyond ChatGPT prompts—it embeds directly into CRM, ERP, pricing & forecasting.',
      },
      {
        id: 'speed-divide',
        title: 'The Adoption Divide',
        student: 'Graduates fluent in AI workflows produce portfolio work 3x faster than peers avoiding AI.',
        owner: 'AI-first SMEs cut response times by 60%, while hesitant competitors lose margin silently.',
      },
      {
        id: 'skill-shift',
        title: 'Prompting to Orchestration',
        student: 'Value shifts from memorizing facts to asking sharp questions, verifying outputs & building.',
        owner: 'Value shifts from manual supervision to designing repeatable AI-assisted team pipelines.',
      },
      {
        id: 'data-readiness',
        title: 'Hidden Data Goldmines',
        student: 'Personal study notes, code repos & project logs become searchable second brains with AI.',
        owner: 'Invoices, support tickets & sales logs already inside your business can train smart workflows.',
      },
    ],
    visualData: {
      student: {
        leftTitle: 'Casual AI User (90% of Peers)',
        leftPoints: [
          'Copies generic 1-line prompts for homework',
          'Never verifies citations or edge cases',
          'Builds zero reusable workflows or projects',
        ],
        rightTitle: 'AI-Fluent Builder (Top 10%)',
        rightPoints: [
          'Uses Socratic tutors, code copilots & RAG notes',
          'Verifies claims & pairs domain depth with AI',
          'Ships working portfolio apps 3.2x faster',
        ],
        gauges: [
          { label: 'Concept-to-Project Speed', value: 86 },
          { label: 'Interview Portfolio Edge', value: 91 },
          { label: 'Workflow Automation Fluency', value: 78 },
        ],
      },
      owner: {
        leftTitle: 'Ad-Hoc ChatGPT Usage',
        leftPoints: [
          'Occasional email drafting in isolated browser tabs',
          'Staff re-type invoices, leads & reports manually',
          'No shared prompts, privacy rules or ROI tracking',
        ],
        rightTitle: 'AI-Integrated Operations',
        rightPoints: [
          'AI embedded directly in CRM, billing & support',
          'Automated extraction, routing & weekly BI briefs',
          '15–25 hrs/week saved per small business team',
        ],
        gauges: [
          { label: 'Response Speed Gain', value: 84 },
          { label: 'Back-Office Hours Saved', value: 79 },
          { label: 'Competitive Margin Lift', value: 88 },
        ],
      },
    },
    slideDetail: {
      headline: 'Closing the Gap Between Hype and Practical Impact',
      student: {
        summary: 'Most students only use AI for quick Q&A, missing the 90% of capabilities that build real career leverage—structured tutoring, debugging, and rapid prototyping.',
        example: 'A student builds a working market-analysis dashboard in one weekend using AI copilots instead of spending weeks stuck on boilerplate.',
        tools: ['Perplexity Pro', 'GitHub Copilot', 'NotebookLM', 'Claude Artifacts'],
        metric: '3.2x faster concept-to-portfolio execution',
      },
      owner: {
        summary: 'Many business owners think AI requires million-dollar data teams. Modern plug-and-play AI connects straight into email, spreadsheets, and WhatsApp.',
        example: 'A 15-person distribution firm connects AI invoice extraction to its accounting sheet, eliminating 18 hours of manual entry weekly.',
        tools: ['ChatGPT Team', 'Microsoft Copilot 365', 'Zapier AI', 'Notion AI'],
        metric: '15–25 hrs/week saved per small team',
      },
    },
  },
  {
    id: 'industry-transformation',
    index: 2,
    title: 'Industry Transformation',
    layoutLabel: 'Industry Split Comparison Cards',
    color: '#FB7185',
    glow: 'rgba(251, 113, 133, 0.55)',
    softBg: 'rgba(251, 113, 133, 0.14)',
    badge: '02 · SECTORS',
    subNodes: [
      {
        id: 'healthcare',
        title: 'Healthcare',
        student: 'AI radiology screening, protein folding & clinical note summarization open new bio-tech roles.',
        owner: 'Automated patient intake, smart appointment triage & diagnostic pre-screening cut clinic wait times.',
      },
      {
        id: 'finance',
        title: 'Finance',
        student: 'Quant modeling, fraud pattern detection & automated financial statement parsing redefine analyst jobs.',
        owner: 'Real-time anomaly alerts, cash-flow forecasting & instant credit risk scoring protect margins.',
      },
      {
        id: 'retail',
        title: 'Retail',
        student: 'Hyper-personalized recommendation engines & visual search reshape digital commerce careers.',
        owner: 'Dynamic pricing, AI inventory demand sensing & 24/7 multilingual shopping assistants boost conversion.',
      },
      {
        id: 'manufacturing',
        title: 'Manufacturing',
        student: 'Computer vision quality inspection & digital twins merge mechanical engineering with AI.',
        owner: 'Predictive machine maintenance stops unplanned downtime and detects micro-defects on the line.',
      },
    ],
    visualData: {
      sectors: [
        {
          id: 'healthcare',
          name: 'Healthcare',
          tag: 'Diagnostics & Care',
          before: 'Manual intake forms & 45-min chart paperwork per doctor hour',
          after: 'Ambient clinical notes + AI radiology pre-triage in seconds',
          studentStat: 'New roles: Health Data & Bio-AI',
          ownerStat: '35% faster patient throughput',
        },
        {
          id: 'finance',
          name: 'Finance',
          tag: 'Risk & Forecasting',
          before: 'Batch spreadsheet reconciliations & delayed fraud audits',
          after: 'Real-time anomaly alerts & live cash-flow scenario modeling',
          studentStat: 'Skill edge: Quant + LLM Parsing',
          ownerStat: '90% faster statement audits',
        },
        {
          id: 'retail',
          name: 'Retail',
          tag: 'Commerce & Stock',
          before: 'Static seasonal discounts & frequent out-of-stock guesses',
          after: 'Demand-sensing inventory & 24/7 multilingual AI shopping',
          studentStat: 'Career: AI Merchandising & UX',
          ownerStat: '22% lower overstock waste',
        },
        {
          id: 'manufacturing',
          name: 'Manufacturing',
          tag: 'Quality & Uptime',
          before: 'Reactive breakdown repairs & manual line spot-checks',
          after: 'Sensor predictive maintenance & vision micro-defect scan',
          studentStat: 'Track: Vision + Digital Twins',
          ownerStat: '40% less unplanned downtime',
        },
      ],
    },
    slideDetail: {
      headline: 'Every Core Sector Is Rewriting Its Operating Playbook',
      student: {
        summary: 'Domain knowledge + AI fluency is the winning career combination across Healthcare, Finance, Retail, and Manufacturing.',
        example: 'Finance students using Python + AI models backtest risk scenarios in minutes; design & retail students prototype full campaigns solo.',
        tools: ['Hugging Face', 'AlphaSense', 'Shopify Magic', 'Roboflow Vision'],
        metric: '68% of new job descriptions value AI tool literacy',
      },
      owner: {
        summary: 'Industry leaders upgrade decision speed across diagnosis, risk, inventory, and factory uptime without replacing their core business.',
        example: 'A regional retail chain uses demand-forecasting AI to cut overstock waste by 22% while keeping top SKUs always in stock.',
        tools: ['QuickBooks Intuit Assist', 'Gorgias AI', 'Tableau Pulse', 'AWS Lookout'],
        metric: '18–30% operational cost optimization',
      },
    },
  },
  {
    id: 'process-automation',
    index: 3,
    title: 'Business Process Automation',
    layoutLabel: 'Interactive Process Flow Diagram',
    color: '#22C55E',
    glow: 'rgba(34, 197, 94, 0.55)',
    softBg: 'rgba(34, 197, 94, 0.14)',
    badge: '03 · WORKFLOWS',
    subNodes: [
      {
        id: 'customer-ops',
        title: '24/7 Smart Support',
        student: 'Learn how RAG bots pull exact answers from company docs with zero hallucinated policies.',
        owner: 'Resolve 70% of routine order, FAQ & booking queries instantly while routing VIPs to humans.',
      },
      {
        id: 'doc-pipelines',
        title: 'Document & Invoice AI',
        student: 'Extract structured JSON from PDFs, receipts & research papers automatically.',
        owner: 'Auto-read vendor bills, POs & contracts directly into your billing system in seconds.',
      },
      {
        id: 'sales-marketing',
        title: 'Lead & Content Engines',
        student: 'Build end-to-end campaign pipelines—research, copy variants, visuals & analytics.',
        owner: 'Score inbound leads, draft tailored proposals & schedule follow-ups without manual CRM toil.',
      },
      {
        id: 'ops-reporting',
        title: 'Automated BI Dashboards',
        student: 'Turn raw CSV datasets into plain-English executive insights and clean visual reports.',
        owner: 'Receive automated morning summaries of revenue, bottlenecks & overdue tasks.',
      },
    ],
    visualData: {
      pipelines: [
        {
          id: 'customer-ops',
          label: 'Support RAG Flow',
          speed: '1.8 sec avg reply',
          steps: [
            { stage: '1. Trigger', title: 'WhatsApp / Web Query', detail: 'Customer asks about order status or return policy' },
            { stage: '2. AI Engine', title: 'RAG Knowledge Search', detail: 'Matches verified store policy & live order ID' },
            { stage: '3. Guardrail', title: 'Confidence Check', detail: 'Escalates refunds or angry tone to human agent' },
            { stage: '4. Action', title: 'Instant Resolution', detail: 'Replies in customer language & logs ticket in CRM' },
          ],
        },
        {
          id: 'doc-pipelines',
          label: 'Invoice & PDF Flow',
          speed: '4 sec per bill',
          steps: [
            { stage: '1. Trigger', title: 'Email PDF Attachment', detail: 'Vendor invoice or academic PDF lands in inbox' },
            { stage: '2. AI Engine', title: 'Structured Extraction', detail: 'Parses line items, GST/tax, totals & due dates' },
            { stage: '3. Guardrail', title: 'PO Cross-Check', detail: 'Flags price mismatches over 2% for approval' },
            { stage: '4. Action', title: 'Ledger Sync', detail: 'Updates accounting sheet & schedules payment' },
          ],
        },
        {
          id: 'sales-marketing',
          label: 'Lead Proposal Flow',
          speed: '45 min vs 3 days',
          steps: [
            { stage: '1. Trigger', title: 'Discovery Call / Form', detail: 'New client inquiry or call transcript recorded' },
            { stage: '2. AI Engine', title: 'Scope & Proposal Draft', detail: 'Maps pain points to case studies & pricing tiers' },
            { stage: '3. Guardrail', title: 'Founder 1-Click Review', detail: 'Human verifies discount, timeline & custom terms' },
            { stage: '4. Action', title: 'CRM & Follow-Up', detail: 'Sends polished deck & sets 48-hr reminder' },
          ],
        },
      ],
    },
    slideDetail: {
      headline: 'Automate Repetitive Workflows, Elevate Human Judgment',
      student: {
        summary: 'Understanding automation architecture (Trigger → AI Reasoning → Guardrail → Action) makes you instantly valuable to any employer or startup.',
        example: 'Build an internship tracker that parses job posts, matches your resume skills, and drafts tailored cover-letter bullets.',
        tools: ['Make.com', 'n8n', 'LangChain / Flowise', 'Google Apps Script'],
        metric: 'No-code + AI workflows take under 2 hours to prototype',
      },
      owner: {
        summary: 'Target high-frequency, rule-heavy bottlenecks first: lead qualification, invoice reconciliation, onboarding emails, and customer support.',
        example: 'An agency automates discovery-call notes into structured proposals and CRM tasks, cutting turnaround from 3 days to 45 minutes.',
        tools: ['Make.com', 'Zapier Central', 'HubSpot Breeze AI', 'Intercom Fin'],
        metric: 'Up to 70% faster turnaround on back-office tasks',
      },
    },
  },
  {
    id: 'benefits-students-owners',
    index: 4,
    title: 'Benefits for Students & Owners',
    layoutLabel: 'Live ROI & Productivity Simulator',
    color: '#C084FC',
    glow: 'rgba(192, 132, 252, 0.55)',
    softBg: 'rgba(192, 132, 252, 0.14)',
    badge: '04 · DUAL VALUE',
    subNodes: [
      {
        id: 'personalized-mastery',
        title: '1-on-1 AI Mentorship',
        student: '24/7 Socratic tutor that adapts explanations, quizzes weak topics & reviews your code line-by-line.',
        owner: 'Instant strategic sounding board for pricing tests, hiring scorecards & SOP drafting.',
      },
      {
        id: 'solo-leverage',
        title: 'Small Team Superpowers',
        student: 'Launch side projects, research papers & startups solo with an AI design, code & writing crew.',
        owner: 'A 5-person business can now deliver the output quality and speed of a 25-person enterprise.',
      },
      {
        id: 'decision-clarity',
        title: 'Faster Decision Clarity',
        student: 'Compare career paths, synthesize 50-page readings & practice mock interviews on demand.',
        owner: 'Spot margin leaks, simulate cash-flow scenarios & test market messaging in hours.',
      },
      {
        id: 'competitive-edge',
        title: 'Compounding Edge',
        student: 'Graduate with an AI-augmented portfolio that proves real-world execution, not just grades.',
        owner: 'Capture higher customer satisfaction and faster delivery cycles ahead of slow rivals.',
      },
    ],
    visualData: {
      studentDefaults: { hoursPerWeek: 18, unitCount: 4, adoptionPct: 65 },
      ownerDefaults: { hoursPerWeek: 16, unitCount: 6, adoptionPct: 60 },
    },
    slideDetail: {
      headline: 'Shared Superpowers: Leverage Without Massive Budgets',
      student: {
        summary: 'Students gain an always-available personal tutor, research assistant, and technical co-founder regardless of campus resources.',
        example: 'A non-CS business student uses AI to analyze 10,000 customer reviews and launch a validated campus micro-brand in two weeks.',
        tools: ['Khanmigo / Tutor AI', 'Cursor IDE', 'Gamma.app', 'Elicit Research'],
        metric: '2x–4x deeper project output per semester',
      },
      owner: {
        summary: 'Business owners unlock enterprise-grade analytics, multilingual marketing, and 24/7 responsiveness without bloating fixed payroll.',
        example: 'A boutique D2C brand produces localized product pages, ad creatives, and support replies in 4 languages with zero added headcount.',
        tools: ['Canva Magic Studio', 'Shopify Sidekick', 'Fireflies.ai', 'Fathom Analytics'],
        metric: '35% average boost in revenue per employee',
      },
    },
  },
  {
    id: 'challenges-myths',
    index: 5,
    title: 'Challenges & AI Myths',
    layoutLabel: 'Myth-Buster & Guardrail Shield',
    color: '#22D3EE',
    glow: 'rgba(34, 211, 238, 0.55)',
    softBg: 'rgba(34, 211, 238, 0.14)',
    badge: '05 · GUARDRAILS',
    subNodes: [
      {
        id: 'myth-replacement',
        title: 'Myth: "AI Replaces All Humans"',
        student: 'Reality: AI replaces isolated tasks—people who direct and verify AI replace those who ignore it.',
        owner: 'Reality: Teams pairing human empathy & domain judgment with AI automation outperform pure bots.',
      },
      {
        id: 'hallucinations',
        title: 'Hallucinations & Accuracy',
        student: 'Never submit unverified citations or code—treat AI outputs as a smart draft needing proof.',
        owner: 'Keep human-in-the-loop sign-off for legal, medical, financial & external client commitments.',
      },
      {
        id: 'data-privacy',
        title: 'Data Privacy & IP Risk',
        student: 'Avoid pasting confidential internship data or private keys into unconfigured public tools.',
        owner: 'Use enterprise zero-retention tiers & role-based permissions before connecting client records.',
      },
      {
        id: 'generic-slop',
        title: 'The "Generic Content" Trap',
        student: 'Copy-pasted AI essays look identical—inject your original data, voice & critical thinking.',
        owner: 'Train AI on your brand voice, case studies & real customer objections so messaging stays authentic.',
      },
    ],
    visualData: {
      myths: [
        {
          id: 'm1',
          myth: '“AI will wipe out every entry-level job & small business.”',
          realityStudent: 'AI eliminates repetitive busywork; graduates who orchestrate AI become 3x more hireable.',
          realityOwner: 'Small agile businesses gain the biggest upside—automating overhead big firms move slowly on.',
        },
        {
          id: 'm2',
          myth: '“You can trust AI answers 100% out of the box.”',
          realityStudent: 'Models can invent citations or subtle logic bugs—always verify with primary sources & tests.',
          realityOwner: 'Never auto-send unreviewed legal, pricing, or medical outputs—keep 1-click human sign-off.',
        },
        {
          id: 'm3',
          myth: '“Public AI tools keep all company & student files private.”',
          realityStudent: 'Never paste private API keys or NDA internship files into public consumer chat sessions.',
          realityOwner: 'Turn off model training in workspace settings or use zero-data-retention enterprise tiers.',
        },
      ],
      guardrails: [
        { id: 'g1', label: 'Human-in-the-loop final approval' },
        { id: 'g2', label: 'Zero-retention / private data settings enabled' },
        { id: 'g3', label: 'Primary source & math verification rule' },
        { id: 'g4', label: 'Custom voice & real case-study grounding' },
      ],
    },
    slideDetail: {
      headline: 'Separating Sci-Fi Fear from Real Operational Guardrails',
      student: {
        summary: 'Over-reliance on raw AI dulls thinking and gets flagged instantly. The winning habit is Human-Led Thinking + AI Execution.',
        example: 'Use AI to challenge your thesis arguments or generate unit tests, then audit every claim against primary sources.',
        tools: ['Perplexity Citations', 'GitHub Security Scan', 'Local Ollama', 'Source Audit'],
        metric: '100% human accountability on final work',
      },
      owner: {
        summary: 'Smart governance prevents costly mistakes: protect customer PII, verify financial figures, and keep humans in sensitive escalations.',
        example: 'Enable zero-training workspace policies and require a 1-click approval step before AI-drafted quotes leave the building.',
        tools: ['Zero-Retention Tier', 'Cloudflare AI Gateway', 'PII Redaction', 'Audit Logs'],
        metric: 'Zero data-leak incidents with clear policies',
      },
    },
  },
  {
    id: 'future-action-plan',
    index: 6,
    title: 'Future AI Action Plan',
    layoutLabel: '90-Day Action Roadmap',
    color: '#F97316',
    glow: 'rgba(249, 115, 22, 0.55)',
    softBg: 'rgba(249, 115, 22, 0.14)',
    badge: '06 · ROADMAP',
    subNodes: [
      {
        id: 'step-audit',
        title: 'Week 1: Audit Your Friction',
        student: 'List your 3 slowest study or coding bottlenecks and test one dedicated AI workflow on each.',
        owner: 'Map the top 5 repetitive weekly tasks across sales, support & admin by hours wasted.',
      },
      {
        id: 'step-pilot',
        title: 'Week 2–4: Run One Pilot',
        student: 'Build one tangible mini-project (study bot, portfolio app, or research brief) end-to-end.',
        owner: 'Deploy one high-ROI pilot (e.g., meeting notes -> CRM or FAQ bot) and measure hours saved.',
      },
      {
        id: 'step-playbook',
        title: 'Month 2: Build Playbooks',
        student: 'Save your best prompts, system instructions & project templates into a reusable career toolkit.',
        owner: 'Document AI SOPs, data rules & quality checklists so every team member uses AI consistently.',
      },
      {
        id: 'step-scale',
        title: 'Month 3+: Agentic Scale',
        student: 'Step into multi-tool workflows & custom AI agents that showcase future-ready leadership.',
        owner: 'Connect cross-department agents (Inventory + Support + Finance) with clear KPI dashboards.',
      },
    ],
    visualData: {
      milestones: [
        {
          phase: 'WEEK 1',
          title: 'Friction Audit',
          studentTask: 'Identify 3 slowest study/coding tasks & set up your daily AI stack',
          ownerTask: 'Track top 5 repetitive weekly tasks across sales, support & admin',
          kpi: 'Baseline Hours Logged',
        },
        {
          phase: 'WEEKS 2–4',
          title: 'Focused 14-Day Pilot',
          studentTask: 'Ship 1 real mini-project (RAG notes app, analyzer, or portfolio site)',
          ownerTask: 'Launch 1 high-ROI workflow (FAQ bot or automated invoice parsing)',
          kpi: 'First 10+ Hrs Saved',
        },
        {
          phase: 'MONTH 2',
          title: 'Standardize Playbooks',
          studentTask: 'Document prompts, code templates & case study write-up on GitHub/Notion',
          ownerTask: 'Publish team AI SOPs, privacy rules & 1-hour staff sprint training',
          kpi: 'Team-Wide Consistency',
        },
        {
          phase: 'MONTH 3+',
          title: 'Scale Multi-Step Agents',
          studentTask: 'Showcase automated agentic project demos directly in interviews',
          ownerTask: 'Connect CRM + Billing + Support insights into weekly executive briefs',
          kpi: '3x–5x Measurable ROI',
        },
      ],
    },
    slideDetail: {
      headline: 'Your 90-Day Blueprint from Curiosity to Measurable Results',
      student: {
        summary: 'Stop passively watching AI tutorials—ship one real workflow or project every 14 days to build undeniable career momentum.',
        example: 'Day 1: Pick domain -> Day 7: Build study/code workflow -> Day 30: Publish documented GitHub or Notion case study.',
        tools: ['Notion AI Portfolio', 'Cursor / VS Code', 'GitHub Pages', 'Loom Walkthroughs'],
        metric: '1 flagship AI project in 30 days sets you apart',
      },
      owner: {
        summary: 'Do not buy 10 AI tools at once. Pick one painful bottleneck, run a 14-day pilot with clear metrics, then standardize across staff.',
        example: 'Week 1: Audit team hours -> Week 2: Automate meeting & lead follow-ups -> Week 4: Review ROI -> Month 2: Scale.',
        tools: ['90-Day Pilot Tracker', 'Zapier / Make', 'ChatGPT Team SOPs', 'Staff Upskilling'],
        metric: 'Target 3x–5x ROI within first 90 days',
      },
    },
  },
];

// === src/components/CyberTunnelBg.js ===

function CyberTunnelBg({ activeColor = '#A855F7' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let offset = 0;
    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 97) % 100,
      y: (i * 53) % 100,
      r: 0.9 + (i % 3) * 0.65,
      speed: 0.08 + (i % 5) * 0.04,
      alpha: 0.2 + (i % 4) * 0.14,
    }));

    const render = () => {
      offset = (offset + 0.0045) % 1;

      // Deep midnight-purple / indigo base gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#0D0620');
      bgGrad.addColorStop(0.5, '#140930');
      bgGrad.addColorStop(1, '#1A0B3B');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Vanishing center & inner cyber-room portal rectangle
      const cx = width * 0.5;
      const cy = height * 0.5;
      const innerW = width * 0.34;
      const innerH = height * 0.42;
      const ix0 = cx - innerW / 2;
      const ix1 = cx + innerW / 2;
      const iy0 = cy - innerH / 2;
      const iy1 = cy + innerH / 2;

      // Central ambient glow behind "AI"
      const centerGlow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.48);
      centerGlow.addColorStop(0, 'rgba(139, 92, 246, 0.28)');
      centerGlow.addColorStop(0.38, 'rgba(168, 85, 247, 0.11)');
      centerGlow.addColorStop(0.75, 'rgba(26, 11, 59, 0.03)');
      centerGlow.addColorStop(1, 'rgba(13, 6, 32, 0)');
      ctx.fillStyle = centerGlow;
      ctx.fillRect(0, 0, width, height);

      // Perspective helper: t in [0, 1] maps from inner portal (0) to screen outer edge (1)
      // Non-linear spacing creates authentic 3D perspective depth
      const projectT = (t) => Math.pow(t, 2.05);

      const numDepthSlices = 14;
      const numWallRows = 10;
      const numFloorCols = 12;

      ctx.save();
      ctx.lineWidth = 1;

      // Draw longitudinal lines from inner portal corners & edges outward to screen edges
      // Left wall horizontal-in-3D perspective lines
      for (let i = 0; i <= numWallRows; i++) {
        const frac = i / numWallRows;
        const innerY = iy0 + frac * innerH;
        const outerY = frac * height;

        const grad = ctx.createLinearGradient(0, outerY, ix0, innerY);
        grad.addColorStop(0, 'rgba(217, 70, 239, 0.52)');
        grad.addColorStop(0.6, 'rgba(168, 85, 247, 0.28)');
        grad.addColorStop(1, 'rgba(139, 92, 246, 0.06)');
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, outerY);
        ctx.lineTo(ix0, innerY);
        ctx.stroke();

        // Right wall perspective lines
        const gradR = ctx.createLinearGradient(width, outerY, ix1, innerY);
        gradR.addColorStop(0, 'rgba(217, 70, 239, 0.52)');
        gradR.addColorStop(0.6, 'rgba(168, 85, 247, 0.28)');
        gradR.addColorStop(1, 'rgba(139, 92, 246, 0.06)');
        ctx.strokeStyle = gradR;
        ctx.beginPath();
        ctx.moveTo(width, outerY);
        ctx.lineTo(ix1, innerY);
        ctx.stroke();
      }

      // Subtle ceiling & floor longitudinal perspective lines
      for (let i = 1; i < numFloorCols; i++) {
        const frac = i / numFloorCols;
        const innerX = ix0 + frac * innerW;
        const outerX = frac * width;

        const gradTop = ctx.createLinearGradient(outerX, 0, innerX, iy0);
        gradTop.addColorStop(0, 'rgba(168, 85, 247, 0.28)');
        gradTop.addColorStop(1, 'rgba(139, 92, 246, 0.03)');
        ctx.strokeStyle = gradTop;
        ctx.beginPath();
        ctx.moveTo(outerX, 0);
        ctx.lineTo(innerX, iy0);
        ctx.stroke();

        const gradBot = ctx.createLinearGradient(outerX, height, innerX, iy1);
        gradBot.addColorStop(0, 'rgba(217, 70, 239, 0.34)');
        gradBot.addColorStop(1, 'rgba(139, 92, 246, 0.04)');
        ctx.strokeStyle = gradBot;
        ctx.beginPath();
        ctx.moveTo(outerX, height);
        ctx.lineTo(innerX, iy1);
        ctx.stroke();
      }

      // Animated depth slices (vertical ribs on left/right walls + faint ceiling/floor)
      for (let s = 0; s < numDepthSlices; s++) {
        const rawT = ((s + offset) / numDepthSlices) % 1;
        const p = projectT(rawT);

        const xL = ix0 * (1 - p);
        const xR = ix1 + (width - ix1) * p;
        const yT = iy0 * (1 - p);
        const yB = iy1 + (height - iy1) * p;

        const alpha = 0.08 + p * 0.5;
        ctx.lineWidth = 0.8 + p * 1.1;

        // Bright glowing left & right side wall vertical grid ribs
        ctx.strokeStyle = `rgba(217, 70, 239, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(xL, yT);
        ctx.lineTo(xL, yB);
        ctx.moveTo(xR, yT);
        ctx.lineTo(xR, yB);
        ctx.stroke();

        // Subtle ceiling & floor cross ribs
        ctx.strokeStyle = `rgba(168, 85, 247, ${(alpha * 0.42).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(xL, yT);
        ctx.lineTo(xR, yT);
        ctx.moveTo(xL, yB);
        ctx.lineTo(xR, yB);
        ctx.stroke();
      }

      // Glowing corner edge rails emphasizing the 3D tunnel walls
      const corners = [
        [0, 0, ix0, iy0],
        [width, 0, ix1, iy0],
        [0, height, ix0, iy1],
        [width, height, ix1, iy1],
      ];
      ctx.lineWidth = 1.6;
      corners.forEach(([x0, y0, x1, y1]) => {
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, 'rgba(232, 121, 249, 0.72)');
        g.addColorStop(1, 'rgba(139, 92, 246, 0.08)');
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      });

      // Subtle floating cyber particles
      particles.forEach((pt, idx) => {
        pt.y = (pt.y - pt.speed + 100) % 100;
        const px = (pt.x / 100) * width;
        const py = (pt.y / 100) * height;
        ctx.fillStyle = idx % 2 === 0
          ? `rgba(217, 70, 239, ${pt.alpha})`
          : `rgba(56, 189, 248, ${pt.alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(px, py, pt.r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return html`
    <div className="fixed inset-0 overflow-hidden pointer-events-none select-none z-0" aria-hidden="true">
      <canvas ref=${canvasRef} className="absolute inset-0 w-full h-full" />

      <!-- Side Wall Neon Vignette Depth Wash -->
      <div
        className="absolute inset-0"
        style=${{
          background:
            'radial-gradient(ellipse 68% 64% at 50% 50%, transparent 45%, rgba(10, 4, 24, 0.62) 100%)',
        }}
      />

      <!-- Dynamic Active Branch Ambient Aura -->
      <div
        className="absolute inset-0 transition-all duration-700"
        style=${{
          background: `radial-gradient(circle at 52% 48%, ${activeColor}1c 0%, transparent 55%)`,
        }}
      />

      <!-- Massive Luminous Neon-Violet "AI" Centerpiece Watermark -->
      <div className="absolute inset-0 flex items-center justify-center">
        <${motion.div}
          animate=${{ scale: [1, 1.025, 1], opacity: [0.85, 1, 0.85] }}
          transition=${{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex items-center justify-center"
        >
          <!-- Outer Violet Halo -->
          <div
            className="absolute w-[340px] h-[240px] md:w-[520px] md:h-[340px] rounded-full blur-[95px]"
            style=${{
              background:
                'radial-gradient(circle, rgba(168, 85, 247, 0.42) 0%, rgba(217, 70, 239, 0.18) 50%, transparent 75%)',
            }}
          />
          <span
            className="ai-watermark font-display font-extrabold tracking-tight select-none leading-none"
            style=${{
              fontSize: 'clamp(13rem, 27vw, 25rem)',
              letterSpacing: '-0.04em',
            }}
          >
            AI
          </span>
        </${motion.div}>
      </div>

      <!-- Subtle CRT / Holographic Scanlines -->
      <div className="holo-scanlines absolute inset-0 opacity-25" />
    </div>
  `;
}

// === src/components/CyberHandOverlay.js ===

function CyberHandOverlay({ activeColor = '#A855F7', isExpanded = false }) {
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

// === src/components/AudienceSwitcher.js ===

function AudienceSwitcher({ audienceMode, onChangeMode, isFullscreen, onToggleFullscreen }) {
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

// === src/components/PresentationControls.js ===

function PresentationControls({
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

// === src/components/MindMapStage.js ===

function buildBezierPath(x1, y1, x2, y2, tension = 0.54) {
  const dx = Math.max(24, (x2 - x1) * tension);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
function MindMapStage({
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

// === src/components/SlideStage.js ===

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
function SlideStage({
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

// === src/App.js ===

function App() {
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

// === src/main.js ===

const rootEl = document.getElementById('root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(html`<${App} />`);
}

})();