import { Building2, PhoneCall, ShieldCheck, Activity } from "lucide-react";
import CountUp from "react-countup";
import DemoModeToggle from "./DemoModeToggle";
import Waveform from "./Waveform";

function Stat({ icon: Icon, label, value, active, onClick, animate }) {
  const interactive = typeof onClick === "function";
  const numeric = typeof value === "number";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!interactive}
      className={`group flex items-center gap-3 px-6 first:pl-0 last:pr-0 text-left transition-colors rounded-xl ${
        interactive ? "cursor-pointer" : "cursor-default"
      } ${active ? "bg-copper-500/[0.07]" : "hover:bg-white/[0.02]"}`}
    >
      <Icon
        size={16}
        strokeWidth={1.75}
        className={active ? "text-copper-300" : "text-copper-400 group-hover:text-copper-300"}
      />
      <div className="leading-tight">
        <p className="text-[10px] uppercase tracking-[0.22em] text-ink-500">{label}</p>
        <p className="mt-0.5 text-lg font-semibold text-ink-100 tabular-nums">
          {numeric && animate ? (
            <CountUp end={value} duration={0.8} preserveValue useEasing />
          ) : (
            value
          )}
        </p>
      </div>
      {interactive && (
        <span
          className={`ml-1 h-1.5 w-1.5 rounded-full transition-opacity ${
            active ? "bg-copper-400 opacity-100" : "bg-copper-400 opacity-0 group-hover:opacity-60"
          }`}
        />
      )}
    </button>
  );
}

export default function StatusBar({
  companies,
  activeCalls,
  qualified,
  statusFilter,
  onToggleFilter,
  demoMode,
  onToggleDemo,
  uptime = "99.9%",
}) {
  return (
    <header className="panel rounded-3xl shadow-panel px-8 md:px-10 py-7 md:py-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ink-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              United States Deployment
            </span>
          </div>

          <h1 className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-3xl md:text-4xl font-semibold tracking-tight text-ink-100">
              VoiceAI
            </span>
            <span className="font-display italic text-2xl md:text-3xl text-copper-300">
              Real Estate Operations Center
            </span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-500">
            Autonomous outbound voice qualification, orchestrated end-to-end and
            reviewed in real time.
          </p>
        </div>

        {/* Agent status */}
        <div className="flex flex-wrap items-center gap-3 lg:justify-end">
          <DemoModeToggle enabled={demoMode} onToggle={onToggleDemo} />
          <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
            <ShieldCheck size={14} className="text-copper-400" />
            <span className="text-xs font-medium text-ink-300">Elliot 007</span>
            {demoMode && <Waveform active bars={4} />}
          </div>
          <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-300">Online</span>
          </div>
        </div>
      </div>

      {/* Stat row — Active Calls / Qualified double as pipeline filters */}
      <div className="mt-8 flex flex-wrap divide-x divide-white/[0.07] border-t border-white/[0.06] pt-6">
        <Stat icon={Building2} label="Companies" value={companies} animate={demoMode} />
        <Stat
          icon={PhoneCall}
          label="Active Calls"
          value={activeCalls}
          active={statusFilter === "CALL_INITIATED"}
          onClick={() => onToggleFilter?.("CALL_INITIATED")}
          animate={demoMode}
        />
        <Stat
          icon={ShieldCheck}
          label="Qualified"
          value={qualified}
          active={statusFilter === "QUALIFIED"}
          onClick={() => onToggleFilter?.("QUALIFIED")}
          animate={demoMode}
        />
        <Stat icon={Activity} label="System Uptime" value={uptime} />
      </div>
    </header>
  );
}
