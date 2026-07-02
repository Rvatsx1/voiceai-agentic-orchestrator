import { Sparkles } from "lucide-react";

export default function DemoModeToggle({ enabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      title="Simulate live activity for demos — frontend only, no backend data is affected"
      className={`group flex items-center gap-2.5 rounded-full border px-4 py-2 transition-all duration-300 ${
        enabled
          ? "border-emerald-400/30 bg-emerald-400/[0.08]"
          : "border-white/10 bg-white/[0.03] hover:border-white/[0.16]"
      }`}
    >
      <Sparkles
        size={13}
        className={enabled ? "text-emerald-300" : "text-ink-500 group-hover:text-ink-300"}
      />
      <span className={`text-xs font-medium ${enabled ? "text-emerald-300" : "text-ink-400"}`}>
        Live Demo Mode
      </span>

      <span
        className={`relative flex h-4 w-7 shrink-0 items-center rounded-full transition-colors duration-300 ${
          enabled ? "bg-emerald-400/70" : "bg-white/10"
        }`}
      >
        <span
          className={`absolute h-3 w-3 rounded-full bg-white shadow-sm transition-all duration-300 ${
            enabled ? "left-[14px]" : "left-[2px]"
          }`}
        />
      </span>
    </button>
  );
}
