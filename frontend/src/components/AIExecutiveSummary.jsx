import {
  ArrowUpRight,
  PhoneCall,
  BadgeCheck,
  BrainCircuit,
  Activity,
} from "lucide-react";

export default function AIExecutiveSummary({ leads }) {
  const total = leads.length;

  const qualified = leads.filter(
    (lead) => lead.status === "QUALIFIED"
  ).length;

  const active = leads.filter(
    (lead) => lead.status === "CALL_INITIATED"
  ).length;

  const avg =
    total === 0
      ? 0
      : Math.round(
          leads.reduce(
            (sum, lead) =>
              sum + (lead.lead_score || 0),
            0
          ) / total
        );

  return (
    <section className="rounded-2xl border border-[#2A2A2D] bg-[#141416] p-8 mb-6">

      <div className="flex justify-between items-start">

        <div>

          <p className="uppercase tracking-[5px] text-[11px] text-[#C59A6D]">
            Executive Briefing
          </p>

          <h2 className="text-3xl font-bold text-white mt-2">
            Campaign Intelligence
          </h2>

          <p className="text-zinc-400 mt-4 max-w-3xl leading-8">
            Elliot 007 has completed real-time analysis of the
            current outbound campaign. Customer engagement,
            qualification quality and conversion probability
            remain within expected operational thresholds.
          </p>

        </div>

        <div className="rounded-xl border border-[#3A342F] bg-[#1A1B1F] px-5 py-4">

          <div className="flex items-center gap-2">

            <Activity
              size={18}
              className="text-emerald-400"
            />

            <span className="uppercase tracking-[3px] text-xs text-zinc-400">
              LIVE
            </span>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-4 gap-5 mt-8">

        <Metric
          icon={<PhoneCall size={18} />}
          title="Outbound Calls"
          value={active}
        />

        <Metric
          icon={<BadgeCheck size={18} />}
          title="Qualified"
          value={qualified}
        />

        <Metric
          icon={<BrainCircuit size={18} />}
          title="AI Score"
          value={avg}
        />

        <Metric
          icon={<ArrowUpRight size={18} />}
          title="Forecast"
          value="High"
        />

      </div>

    </section>
  );
}

function Metric({
  icon,
  title,
  value,
}) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-[#191A1C] p-5">

      <div className="flex items-center gap-2 text-[#C59A6D]">

        {icon}

      </div>

      <p className="uppercase tracking-[3px] text-xs mt-5 text-zinc-500">

        {title}

      </p>

      <h3 className="text-4xl font-black mt-2 text-white">

        {value}

      </h3>

    </div>
  );
}

