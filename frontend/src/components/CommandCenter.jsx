const FLOW_NODES = ["Pending", "LangGraph", "Claude", "Vapi", "Transcript", "AI Score", "CRM"];

function FlowDiagram() {
  // Evenly spaced node centers across a 1000-wide canvas.
  const n = FLOW_NODES.length;
  const margin = 70;
  const span = 1000 - margin * 2;
  const centers = FLOW_NODES.map((_, i) => margin + (span / (n - 1)) * i);
  const y = 60;

  // A few long, arching connector curves for the "fluid" look, plus the direct sequence.
  const arches = [
    [0, 2, -34],
    [1, 3, 30],
    [2, 4, -30],
    [3, 5, 32],
    [4, 6, -34],
  ];

  return (
    <div className="relative">
      <svg viewBox="0 0 1000 120" className="w-full h-[92px] md:h-[110px]">
        <defs>
          <linearGradient id="flowLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D6A876" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#D6A876" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#D6A876" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* sequential base line */}
        <path
          d={`M ${centers[0]} ${y} L ${centers[n - 1]} ${y}`}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1.5"
          fill="none"
        />

        {/* arching accent curves */}
        {arches.map(([a, b, bend], i) => (
          <path
            key={i}
            d={`M ${centers[a]} ${y} Q ${(centers[a] + centers[b]) / 2} ${y + bend} ${centers[b]} ${y}`}
            stroke="url(#flowLine)"
            strokeWidth="1.25"
            fill="none"
          />
        ))}
      </svg>

      {/* Nodes */}
      <div className="absolute inset-0 flex items-center justify-between px-[2%]">
        {FLOW_NODES.map((label) => (
          <div
            key={label}
            className="rounded-full border border-white/10 bg-obsidian-900/90 px-3.5 md:px-5 py-2 md:py-2.5 text-[11px] md:text-xs font-medium text-ink-300 whitespace-nowrap shadow-[0_0_0_1px_rgba(0,0,0,0.2)]"
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

function HealthRing({ percent }) {
  const r = 46;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.max(0, Math.min(100, percent)) / 100) * c;

  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28 md:h-32 md:w-32 -rotate-90">
      <circle cx="60" cy="60" r={r} stroke="rgba(255,255,255,0.07)" strokeWidth="8" fill="none" />
      <circle
        cx="60"
        cy="60"
        r={r}
        stroke="#D6A876"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={offset}
      />
      <text
        x="60"
        y="66"
        textAnchor="middle"
        transform="rotate(90 60 60)"
        className="fill-ink-100"
        style={{ fontSize: 24, fontWeight: 700 }}
      >
        {percent}%
      </text>
    </svg>
  );
}

function formatTime(date) {
  if (!date) return null;
  return date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export default function CommandCenter({ healthPercent, insight, recommendation, lastSynced, onRefresh, demoMode }) {
  return (
    <section className="grid grid-cols-1 xl:grid-cols-[1.6fr_1fr] gap-6">
      {/* Flow */}
      <div className="panel rounded-3xl shadow-panel p-8 md:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-copper-400">AI Command Center</p>
            <div className="mt-2 flex items-center gap-3">
              <h2 className="font-display text-2xl text-ink-100">Orchestration flow</h2>
              {demoMode && (
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 soft-pulse" />
                  Live Demo
                </span>
              )}
            </div>
          </div>
          <button
            onClick={onRefresh}
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs text-ink-500 transition hover:border-copper-500/30 hover:text-copper-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {lastSynced ? `Synced ${formatTime(lastSynced)}` : "Sync now"}
          </button>
        </div>
        <div className="mt-10">
          <FlowDiagram />
        </div>
      </div>

      {/* Health / Insights / Recommendation */}
      <div className="panel rounded-3xl shadow-panel p-8 md:p-10 flex flex-col sm:flex-row xl:flex-col gap-8">
        <div className="flex items-center gap-6">
          <HealthRing percent={healthPercent} />
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-copper-400">Campaign Health</p>
            <p className="mt-2 font-display italic text-xl text-ink-100 leading-snug text-balance">
              Today&rsquo;s Insights
            </p>
            <p className="mt-1 text-sm text-ink-500 leading-relaxed max-w-[220px]">{insight}</p>
          </div>
        </div>

        <div className="hidden sm:block xl:hidden w-px bg-white/[0.07]" />
        <div className="sm:hidden xl:block h-px bg-white/[0.07]" />

        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-copper-400">Claude Recommendation</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-300">{recommendation}</p>
        </div>
      </div>
    </section>
  );
}
