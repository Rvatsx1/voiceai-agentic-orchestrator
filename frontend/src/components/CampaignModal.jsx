import { useEffect, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

const steps = [
  "Loading pending leads",
  "Connecting to database",
  "Starting LangGraph",
  "Calling via Vapi",
  "Receiving transcript",
  "Claude AI evaluation",
  "Updating CRM",
];

export default function CampaignModal({ open, onFinish }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!open) {
      setCurrent(0);
      return;
    }

    const id = setInterval(() => {
      setCurrent((c) => {
        if (c >= steps.length) {
          clearInterval(id);
          setTimeout(() => onFinish?.(), 700);
          return c;
        }
        return c + 1;
      });
    }, 600);

    return () => clearInterval(id);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-[100] p-4">
      <div className="w-full max-w-lg rounded-3xl border border-white/[0.08] bg-obsidian-900 shadow-panel p-10">
        <p className="text-[10px] uppercase tracking-[0.25em] text-copper-400">Elliot 007</p>
        <h1 className="mt-2 font-display text-2xl text-ink-100">AI campaign pipeline</h1>
        <p className="mt-2 text-sm text-ink-500">Executing enterprise voice workflow&hellip;</p>

        <div className="mt-8 space-y-4">
          {steps.map((step, index) => (
            <div key={step} className="flex items-center gap-4">
              {index < current ? (
                <CheckCircle2 className="text-emerald-400" size={20} />
              ) : index === current ? (
                <Loader2 className="animate-spin text-copper-400" size={20} />
              ) : (
                <div className="h-4 w-4 rounded-full border-2 border-white/10" />
              )}
              <span className={`text-sm ${index <= current ? "text-ink-100" : "text-ink-700"}`}>
                {step}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className="h-full bg-copper-400 transition-all duration-500"
            style={{ width: `${(current / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
