import { ChevronRight, Phone, Rocket, ArrowUpDown, Search, X } from "lucide-react";
import StatusBadge from "./StatusBadge";
import ArchSilhouette from "./ArchSilhouette";

const FILTERS = [
  { key: null, label: "All" },
  { key: "PENDING", label: "Pending" },
  { key: "CALL_INITIATED", label: "Calling" },
  { key: "QUALIFIED", label: "Qualified" },
  { key: "NEEDS_REVIEW", label: "Needs Review" },
  { key: "NOT_INTERESTED", label: "Not Interested" },
];

function initials(name = "") {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();
}

function scoreColor(score) {
  if (score >= 80) return "text-emerald-400";
  if (score >= 60) return "text-copper-300";
  return "text-ink-500";
}

function SortButton({ active, dir, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-1.5 transition-colors ${
        active ? "text-copper-300" : "text-ink-500 hover:text-ink-300"
      }`}
    >
      {label}
      <ArrowUpDown size={11} className={active ? "opacity-100" : "opacity-40"} />
      {active && <span className="text-[9px]">{dir === "asc" ? "↑" : "↓"}</span>}
    </button>
  );
}

export default function LeadPipelineTable({
  leads,
  totalCount,
  onLeadClick,
  handleTrigger,
  triggering,
  pending,
  message,
  statusFilter,
  onToggleFilter,
  search,
  onSearch,
  sort,
  onSort,
}) {
  const toggleSort = (key) => {
    onSort((current) =>
      current.key === key
        ? { key, dir: current.dir === "desc" ? "asc" : "desc" }
        : { key, dir: "desc" }
    );
  };

  return (
    <div className="panel relative rounded-3xl shadow-panel p-8 md:p-10 overflow-hidden">
      <ArchSilhouette className="pointer-events-none absolute -left-6 top-0 h-full w-28 opacity-[0.35] hidden xl:block" />
      <ArchSilhouette
        flip
        className="pointer-events-none absolute -right-6 top-0 h-full w-28 opacity-[0.35] hidden xl:block"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-copper-400">Operations</p>
          <h2 className="mt-2 font-display text-2xl text-ink-100">Lead Pipeline</h2>
        </div>

        <button
          onClick={handleTrigger}
          disabled={triggering || pending === 0}
          className="inline-flex items-center gap-2 rounded-full bg-copper-500 px-6 py-3 text-sm font-medium text-obsidian-950 transition hover:bg-copper-400 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Rocket size={15} />
          {triggering ? "Launching…" : `Launch Campaign (${pending})`}
        </button>
      </div>

      {message && (
        <div
          className={`relative z-10 mt-6 rounded-2xl border px-5 py-4 text-sm ${
            message.type === "error"
              ? "border-red-500/20 bg-red-500/[0.06] text-red-300"
              : "border-emerald-500/20 bg-emerald-500/[0.06] text-emerald-300"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Controls: filter chips + search */}
      <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = statusFilter === f.key || (f.key === null && !statusFilter);
            return (
              <button
                key={f.label}
                onClick={() => (f.key === null ? statusFilter && onToggleFilter(statusFilter) : onToggleFilter(f.key))}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-copper-500/40 bg-copper-500/[0.1] text-copper-300"
                    : "border-white/[0.07] text-ink-500 hover:border-white/[0.15] hover:text-ink-300"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-700" />
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search name, phone, intent…"
            className="w-full rounded-full border border-white/[0.07] bg-white/[0.02] py-2 pl-9 pr-8 text-sm text-ink-100 placeholder:text-ink-700 outline-none transition focus:border-copper-500/40"
          />
          {search && (
            <button
              onClick={() => onSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-700 hover:text-ink-300"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="relative z-10 mt-6 overflow-hidden rounded-2xl border border-white/[0.06]">
        {leads.length === 0 ? (
          <div className="bg-white/[0.015] p-16 text-center text-sm text-ink-500">
            {totalCount === 0 ? "No customers found." : "No leads match the current filter."}
          </div>
        ) : (
          <>
            <div className="hidden md:grid grid-cols-7 gap-4 border-b border-white/[0.06] bg-white/[0.02] px-6 py-4 text-[10px] uppercase tracking-[0.2em] text-ink-500">
              <div className="col-span-2">Customer</div>
              <div>
                <SortButton
                  label="Score"
                  active={sort.key === "lead_score"}
                  dir={sort.dir}
                  onClick={() => toggleSort("lead_score")}
                />
              </div>
              <div>Intent</div>
              <div>
                <SortButton
                  label="Confidence"
                  active={sort.key === "confidence"}
                  dir={sort.dir}
                  onClick={() => toggleSort("confidence")}
                />
              </div>
              <div>Status</div>
              <div />
            </div>

            <div className="divide-y divide-white/[0.05]">
              {leads.map((lead, i) => (
                <div
                  key={lead._id || `${lead.name}-${i}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => onLeadClick(lead)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onLeadClick(lead);
                    }
                  }}
                  className="grid w-full grid-cols-2 md:grid-cols-7 gap-4 items-center px-6 py-5 text-left cursor-pointer transition hover:bg-white/[0.03] focus-visible:bg-white/[0.03] outline-none"
                >
                  <div className="col-span-2 flex items-center gap-4 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-copper-500/15 text-copper-300 text-xs font-semibold">
                      {initials(lead.name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-medium text-ink-100">{lead.name}</h3>
                      <a
                        href={`tel:${lead.phone_number}`}
                        onClick={(e) => e.stopPropagation()}
                        className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-500 hover:text-copper-300 w-fit"
                      >
                        <Phone size={11} />
                        {lead.phone_number}
                      </a>
                    </div>
                  </div>

                  <div className="hidden md:block">
                    <span
                      className={`text-xl font-semibold transition-colors duration-700 ${scoreColor(
                        lead.lead_score || 0
                      )}`}
                    >
                      {lead.lead_score || "--"}
                    </span>
                  </div>

                  <div className="hidden md:block text-sm text-ink-300 truncate">
                    {lead.intent || "--"}
                  </div>

                  <div className="hidden md:block">
                    <div className="h-1.5 rounded-full bg-white/[0.06]">
                      <div
                        className="h-1.5 rounded-full bg-copper-400 transition-all duration-700 ease-out"
                        style={{ width: `${lead.confidence || 0}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-ink-500">{lead.confidence || 0}%</p>
                  </div>

                  <div>
                    <StatusBadge status={lead.status} />
                  </div>

                  <div className="hidden md:flex justify-end">
                    <ChevronRight size={18} className="text-ink-700" />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
