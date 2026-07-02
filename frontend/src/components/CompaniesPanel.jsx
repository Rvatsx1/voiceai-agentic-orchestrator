import { Building2 } from "lucide-react";

export default function CompaniesPanel({ companies, selectedId, onSelect }) {
  return (
    <div className="panel rounded-3xl shadow-panel p-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-copper-400">Companies</p>
          <h3 className="mt-2 font-display text-xl text-ink-100">Portfolio</h3>
        </div>
        <span className="text-xs text-ink-500 tabular-nums">{companies.length} total</span>
      </div>

      <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {companies.length === 0 && (
          <p className="text-sm text-ink-500 sm:col-span-2">No companies configured.</p>
        )}
        {companies.map((company) => {
          const active = selectedId === company._id;
          return (
            <button
              key={company._id}
              onClick={() => onSelect(company._id)}
              className={`text-left rounded-2xl border px-5 py-4 transition-all duration-200 ${
                active
                  ? "border-copper-500/40 bg-copper-500/[0.08]"
                  : "border-white/[0.06] bg-white/[0.015] hover:bg-white/[0.03] hover:border-white/[0.12]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`h-2 w-2 rounded-full ${active ? "bg-copper-400" : "bg-ink-700"}`}
                />
                <Building2 size={15} className={active ? "text-copper-400" : "text-ink-700"} />
              </div>
              <h4 className="mt-4 font-medium text-ink-100 truncate">{company.name}</h4>
              <p className="mt-1 text-[11px] uppercase tracking-[0.15em] text-ink-500">
                AI Enabled &middot; Campaign Ready
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
