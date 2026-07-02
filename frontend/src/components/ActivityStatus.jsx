import { PhoneCall, BadgeCheck, Clock, AlertCircle, XCircle, Zap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const STATUS_ACTIVITY = {
  QUALIFIED: { icon: BadgeCheck, text: "qualified by Elliot 007", tone: "text-emerald-400" },
  CALL_INITIATED: { icon: PhoneCall, text: "call in progress", tone: "text-copper-300" },
  PENDING: { icon: Clock, text: "awaiting outbound call", tone: "text-ink-500" },
  NEEDS_REVIEW: { icon: AlertCircle, text: "flagged for review", tone: "text-amber-400" },
  NOT_INTERESTED: { icon: XCircle, text: "marked not interested", tone: "text-ink-700" },
  FAILED: { icon: XCircle, text: "call failed", tone: "text-red-400" },
};

const BASE_MONITORS = ["API", "Database", "AI Engine", "Voice Agent"];

function timeAgo(date) {
  if (!date) return "";
  const secs = Math.max(0, Math.round((Date.now() - new Date(date).getTime()) / 1000));
  if (secs < 5) return "just now";
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.round(secs / 60);
  return `${mins}m ago`;
}

export default function ActivityStatus({ leads, demoMode = false, demoEvents = [], demoMetrics }) {
  const recent = leads.slice(0, 6).map((lead, i) => {
    const meta = STATUS_ACTIVITY[lead.status] || {
      icon: Clock,
      text: "updated",
      tone: "text-ink-500",
    };
    return {
      id: lead._id || `real-${i}`,
      icon: meta.icon,
      tone: meta.tone,
      name: lead.name,
      text: meta.text,
      live: false,
    };
  });

  const streamed = demoMode
    ? demoEvents.map((e) => ({
        id: e.id,
        icon: Zap,
        tone: e.tone,
        name: e.name,
        text: e.text,
        live: true,
        at: e.at,
      }))
    : [];

  const feed = [...streamed, ...recent].slice(0, 8);

  return (
    <div className="grid grid-cols-1 gap-6">
      {/* Activity Stream */}
      <div className="glass rounded-3xl p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-copper-400">Activity Stream</p>
            <h3 className="mt-2 font-display text-xl text-ink-100">Live updates</h3>
          </div>
          {demoMode && (
            <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 soft-pulse" />
              Simulated
            </span>
          )}
        </div>

        <div className="mt-6 space-y-5">
          {feed.length === 0 && <p className="text-sm text-ink-500">No activity yet.</p>}
          <AnimatePresence initial={false}>
            {feed.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="flex items-start gap-3"
                >
                  <Icon size={15} className={`mt-0.5 shrink-0 ${item.tone}`} />
                  <p className="text-sm leading-relaxed text-ink-300">
                    <span className="font-medium text-ink-100">{item.name}</span> {item.text}
                    {item.live && (
                      <span className="ml-2 text-[11px] text-ink-700">{timeAgo(item.at)}</span>
                    )}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* System Monitor */}
      <div className="glass rounded-3xl p-8">
        <p className="text-[10px] uppercase tracking-[0.25em] text-copper-400">System Monitor</p>
        <h3 className="mt-2 font-display text-xl text-ink-100">Status</h3>

        <div className="mt-6 space-y-4">
          {BASE_MONITORS.map((name) => (
            <div key={name} className="flex items-center justify-between text-sm">
              <span className="text-ink-300">{name}</span>
              <span className="flex items-center gap-2 text-emerald-400">
                <span className={`h-1.5 w-1.5 rounded-full bg-emerald-400 ${demoMode ? "soft-pulse" : ""}`} />
                Operational
              </span>
            </div>
          ))}

          {demoMode && demoMetrics && (
            <>
              <div className="h-px bg-white/[0.07]" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-300">Latency</span>
                <span className="tabular-nums text-ink-500">{demoMetrics.latency}ms</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-300">CPU</span>
                <span className="tabular-nums text-ink-500">{demoMetrics.cpu}%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-300">Memory</span>
                <span className="tabular-nums text-ink-500">{demoMetrics.memory}%</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
