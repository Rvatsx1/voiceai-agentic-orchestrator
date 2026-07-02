import { useCallback, useEffect, useMemo, useState } from "react";

// Live Demo Mode is a purely presentational simulation layer. It never
// touches the API client, never writes back to backend state, and never
// mutates the `leads` array it's given — it only derives a display copy
// with small, believable jitter for demo purposes. Turning it off snaps
// everything back to the real, polled data instantly.

const ACTIVITY_TEMPLATES = [
  { text: "AI score refreshed after voice analysis", tone: "text-emerald-400" },
  { text: "requesting additional property details", tone: "text-ink-300" },
  { text: "flagged a pricing objection", tone: "text-amber-400" },
  { text: "scheduled a callback for later today", tone: "text-emerald-400" },
  { text: "voicemail detected, retry queued", tone: "text-ink-500" },
  { text: "sentiment trending positive", tone: "text-emerald-400" },
  { text: "call connected, conversation in progress", tone: "text-copper-300" },
  { text: "CRM record synced", tone: "text-ink-300" },
];

const FALLBACK_NAMES = [
  "Avery Collins",
  "Jordan Miles",
  "Priya Nair",
  "Marcus Webb",
  "Elena Ruiz",
  "Sam Okafor",
  "Casey Lin",
  "Devon Park",
];

let seq = 0;

export function useDemoMode(leads) {
  const [enabled, setEnabled] = useState(false);
  const [tick, setTick] = useState(0);
  const [events, setEvents] = useState([]);
  const [metrics, setMetrics] = useState({ latency: 118, cpu: 32, memory: 41 });
  const [clock, setClock] = useState(new Date());

  const toggle = useCallback(() => setEnabled((v) => !v), []);

  // A live-looking clock — only ticks while the mode is on.
  useEffect(() => {
    if (!enabled) return;
    const id = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(id);
  }, [enabled]);

  // Main simulation cadence: every ~2.4s we advance one "frame".
  useEffect(() => {
    if (!enabled) return;
    const id = setInterval(() => setTick((t) => t + 1), 2400);
    return () => clearInterval(id);
  }, [enabled]);

  // Each frame, stream a new synthetic activity event + system metrics.
  useEffect(() => {
    if (!enabled || tick === 0) return;

    const template = ACTIVITY_TEMPLATES[Math.floor(Math.random() * ACTIVITY_TEMPLATES.length)];
    const name =
      leads.length > 0
        ? leads[Math.floor(Math.random() * leads.length)].name
        : FALLBACK_NAMES[Math.floor(Math.random() * FALLBACK_NAMES.length)];

    seq += 1;
    setEvents((prev) =>
      [
        { id: `demo-${seq}`, name, text: template.text, tone: template.tone, at: new Date() },
        ...prev,
      ].slice(0, 6)
    );

    setMetrics({
      latency: 90 + Math.round(Math.random() * 140),
      cpu: 18 + Math.round(Math.random() * 46),
      memory: 28 + Math.round(Math.random() * 38),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick, enabled]);

  // Reset the synthetic stream whenever demo mode is switched off, so the
  // next activation starts clean rather than resuming a stale feed.
  useEffect(() => {
    if (!enabled) {
      setEvents([]);
      setTick(0);
    }
  }, [enabled]);

  // Derived display copy of leads with small score/confidence wobble.
  // Statuses, ids and everything else pass through untouched.
  const jitteredLeads = useMemo(() => {
    if (!enabled) return leads;
    return leads.map((lead, i) => {
      const seed = tick * 7 + i * 13;
      const wobble = Math.round(Math.sin(seed) * 5 + (((seed * 31) % 7) - 3));
      const nextScore =
        typeof lead.lead_score === "number"
          ? Math.max(1, Math.min(99, lead.lead_score + wobble))
          : lead.lead_score;
      const nextConfidence =
        typeof lead.confidence === "number"
          ? Math.max(5, Math.min(99, lead.confidence + Math.round(Math.cos(seed) * 4)))
          : lead.confidence;
      return { ...lead, lead_score: nextScore, confidence: nextConfidence };
    });
  }, [enabled, leads, tick]);

  return { enabled, toggle, tick, events, metrics, clock, jitteredLeads };
}
