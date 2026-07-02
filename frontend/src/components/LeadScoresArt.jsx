// Renders lead scores as an abstract isometric skyline: taller / brighter
// towers correspond to higher-scoring leads. Each tower is clickable and
// opens that lead's profile — the visualization doubles as navigation.
function Building({ x, height, depth = 16, width = 26, color, opacity, onClick, label }) {
  const baseY = 200;
  const topY = baseY - height;

  const front = `M ${x} ${baseY} L ${x} ${topY} L ${x + width} ${topY - depth * 0.35} L ${x + width} ${baseY - depth * 0.35} Z`;
  const side = `M ${x + width} ${baseY - depth * 0.35} L ${x + width} ${topY - depth * 0.35} L ${x + width + depth} ${topY - depth} L ${x + width + depth} ${baseY - depth} Z`;
  const top = `M ${x} ${topY} L ${x + width} ${topY - depth * 0.35} L ${x + width + depth} ${topY - depth} L ${x + depth} ${topY - depth * 0.65} Z`;

  return (
    <g opacity={opacity} onClick={onClick} className={onClick ? "cursor-pointer" : undefined}>
      {label && <title>{label}</title>}
      <path d={front} fill={color} />
      <path d={side} fill={color} opacity="0.55" />
      <path d={top} fill={color} opacity="0.85" />
    </g>
  );
}

export default function LeadScoresArt({ leads, onSelectLead }) {
  const scored = leads
    .filter((l) => typeof l.lead_score === "number" || l.lead_score)
    .sort((a, b) => (b.lead_score || 0) - (a.lead_score || 0))
    .slice(0, 9);

  const maxH = 150;
  const gap = 40;

  return (
    <div className="panel rounded-3xl shadow-panel p-8">
      <p className="text-[10px] uppercase tracking-[0.25em] text-copper-400">AI Lead Scores</p>
      <h3 className="mt-2 font-display text-xl text-ink-100">Signal skyline</h3>
      <p className="mt-1 text-xs text-ink-700">Tap a tower to open that lead</p>

      <div className="mt-6 flex justify-center">
        <svg viewBox="0 0 380 220" className="w-full max-w-[380px] h-52">
          <line x1="10" y1="200" x2="370" y2="200" stroke="rgba(255,255,255,0.08)" />
          {scored.length === 0 ? (
            <text x="190" y="150" textAnchor="middle" className="fill-ink-500" style={{ fontSize: 12 }}>
              No scored leads yet
            </text>
          ) : (
            scored.map((lead, i) => {
              const score = lead.lead_score || 0;
              const h = Math.max(18, (score / 100) * maxH);
              const t = score / 100;
              const color = `rgb(${198 + t * 26}, ${141 + t * 60}, ${92 + t * 90})`;
              return (
                <Building
                  key={lead._id || i}
                  x={20 + i * gap}
                  height={h}
                  color={color}
                  opacity={0.55 + t * 0.45}
                  label={`${lead.name} — ${score}`}
                  onClick={onSelectLead ? () => onSelectLead(lead) : undefined}
                />
              );
            })
          )}
        </svg>
      </div>
    </div>
  );
}
