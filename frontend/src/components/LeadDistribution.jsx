const STATUS_META = {
  QUALIFIED: { label: "Qualified", color: "#D6A876" },
  PENDING: { label: "Pending", color: "#5C5954" },
  CALL_INITIATED: { label: "Calling", color: "#8B8780" },
  NEEDS_REVIEW: { label: "Needs Review", color: "#A66E45" },
  NOT_INTERESTED: { label: "Not Interested", color: "#3A3B41" },
  FAILED: { label: "Failed", color: "#6B4A3A" },
};

export default function LeadDistribution({ leads, statusFilter, onToggleFilter }) {
  const counts = {};
  leads.forEach((l) => {
    counts[l.status] = (counts[l.status] || 0) + 1;
  });

  const entries = Object.entries(counts);
  const total = leads.length || 1;

  const r = 60;
  const c = 2 * Math.PI * r;
  let cursor = 0;

  return (
    <div className="panel rounded-3xl shadow-panel p-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-copper-400">Lead Distribution</p>
          <h3 className="mt-2 font-display text-xl text-ink-100">By status</h3>
        </div>
        {statusFilter && (
          <button
            onClick={() => onToggleFilter?.(statusFilter)}
            className="text-[11px] text-copper-300 hover:text-copper-200 underline underline-offset-2"
          >
            Clear filter
          </button>
        )}
      </div>

      <div className="mt-8 flex items-center justify-center">
        <svg viewBox="0 0 160 160" className="h-40 w-40 -rotate-90">
          <circle cx="80" cy="80" r={r} stroke="rgba(255,255,255,0.06)" strokeWidth="14" fill="none" />
          {entries.map(([status, count]) => {
            const frac = count / total;
            const dash = frac * c;
            const dimmed = statusFilter && statusFilter !== status;
            const el = (
              <circle
                key={status}
                cx="80"
                cy="80"
                r={r}
                stroke={STATUS_META[status]?.color || "#8B8780"}
                strokeWidth="14"
                fill="none"
                strokeDasharray={`${dash} ${c - dash}`}
                strokeDashoffset={-cursor}
                strokeLinecap="butt"
                opacity={dimmed ? 0.25 : 1}
                className="cursor-pointer transition-opacity"
                onClick={() => onToggleFilter?.(status)}
              >
                <title>{`${STATUS_META[status]?.label || status}: ${count}`}</title>
              </circle>
            );
            cursor += dash;
            return el;
          })}
          <text
            x="80"
            y="87"
            textAnchor="middle"
            transform="rotate(90 80 80)"
            className="fill-ink-100"
            style={{ fontSize: 30, fontWeight: 700 }}
          >
            {leads.length}
          </text>
        </svg>
      </div>

      <div className="mt-8 space-y-1">
        {entries.length === 0 && (
          <p className="text-sm text-ink-500">No leads yet.</p>
        )}
        {entries.map(([status, count]) => {
          const active = statusFilter === status;
          return (
            <button
              key={status}
              onClick={() => onToggleFilter?.(status)}
              className={`w-full flex items-center justify-between rounded-lg px-2 py-1.5 text-sm transition-colors ${
                active ? "bg-copper-500/[0.08]" : "hover:bg-white/[0.03]"
              }`}
            >
              <span className="flex items-center gap-2 text-ink-300">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: STATUS_META[status]?.color || "#8B8780" }}
                />
                {STATUS_META[status]?.label || status}
              </span>
              <span className="text-ink-500 tabular-nums">{count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
