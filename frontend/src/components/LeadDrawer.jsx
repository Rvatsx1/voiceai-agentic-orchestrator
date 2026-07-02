import {
  X,
  User,
  MapPin,
  Calendar,
  Wallet,
  Home,
  BrainCircuit,
  MessageSquare,
  AlertTriangle,
  ArrowRightCircle,
} from "lucide-react";

export default function LeadDrawer({ lead, open, onClose }) {
  if (!open || !lead) return null;

  const Item = ({ icon, label, value }) => (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
      <div className="flex items-center gap-2 text-ink-500 mb-2">
        {icon}
        <span className="text-[10px] uppercase tracking-[0.22em]">{label}</span>
      </div>
      <p className="text-base font-medium text-ink-100">{value || "--"}</p>
    </div>
  );

  return (
    <>
      <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />

      <div className="fixed right-0 top-0 h-screen w-full sm:w-[560px] bg-obsidian-950 border-l border-white/[0.07] shadow-[0_0_80px_rgba(0,0,0,.6)] z-50 overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-copper-400">Customer Profile</p>
                  <h1 className="mt-3 font-display text-3xl text-ink-100">{lead.name}</h1>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-ink-500">Agent</p>
                  <p className="mt-2 text-sm font-medium text-ink-300">Elliot 007</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-ink-500">Lead Score</p>
                  <h2 className="mt-2 text-4xl font-semibold text-ink-100">{lead.lead_score || "--"}</h2>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-ink-500">Confidence</p>
                  <h2 className="mt-2 text-4xl font-semibold text-ink-100">{lead.confidence || "--"}%</h2>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="shrink-0 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 text-ink-500 hover:text-ink-100 transition"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <Item icon={<BrainCircuit size={14} />} label="Intent" value={lead.intent} />
            <Item icon={<Wallet size={14} />} label="Budget" value={lead.budget} />
            <Item icon={<Calendar size={14} />} label="Timeline" value={lead.timeline} />
            <Item icon={<Home size={14} />} label="Property" value={lead.property_type} />
            <Item icon={<MapPin size={14} />} label="Location" value={lead.location} />
            <Item icon={<User size={14} />} label="Sentiment" value={lead.sentiment} />
          </div>

          <div className="mt-6 rounded-3xl border border-white/[0.06] bg-white/[0.02] p-6">
            <div className="flex items-center gap-3">
              <BrainCircuit className="text-copper-400" size={17} />
              <h3 className="font-display text-lg text-ink-100">Executive Summary</h3>
            </div>
            <p className="mt-4 leading-7 text-sm text-ink-500">
              {lead.summary || "No executive summary generated."}
            </p>
          </div>

          <div className="mt-6 rounded-3xl border border-white/[0.06] bg-white/[0.02] p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle size={17} className="text-copper-400" />
              <h3 className="font-display text-lg text-ink-100">Pain Points</h3>
            </div>
            {(lead.pain_points || []).length ? (
              <ul className="space-y-3">
                {lead.pain_points.map((point, index) => (
                  <li key={index} className="text-sm text-ink-500">
                    &middot; {point}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink-700">No significant pain points detected.</p>
            )}
          </div>

          <div className="mt-6 rounded-3xl border border-white/[0.06] bg-white/[0.02] p-6">
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare size={17} className="text-copper-400" />
              <h3 className="font-display text-lg text-ink-100">Customer Objections</h3>
            </div>
            {(lead.objections || []).length ? (
              <ul className="space-y-3">
                {lead.objections.map((obj, index) => (
                  <li key={index} className="text-sm text-ink-500">
                    &middot; {obj}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink-700">No objections identified.</p>
            )}
          </div>

          <div className="mt-6 mb-10 rounded-3xl border border-copper-500/20 bg-copper-500/[0.05] p-6">
            <div className="flex items-center gap-3">
              <ArrowRightCircle className="text-copper-400" size={17} />
              <h3 className="font-display text-lg text-ink-100">Elliot Recommendation</h3>
            </div>
            <p className="mt-4 leading-7 text-sm text-ink-300">
              {lead.next_action || "No recommendation available."}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
