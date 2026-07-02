import {
  Building2,
  PhoneCall,
  ShieldCheck,
  Cpu,
} from "lucide-react";

export default function ExecutiveHero({
  companies,
  leads,
}) {
  const active = leads.filter(
    (l) => l.status === "CALL_INITIATED"
  ).length;

  const qualified = leads.filter(
    (l) => l.status === "QUALIFIED"
  ).length;

  return (
    <section className="rounded-[24px] border border-[#3b342d] bg-gradient-to-b from-[#202225] to-[#17181b] shadow-[0_0_40px_rgba(0,0,0,.45)] overflow-hidden">

      <div className="border-b border-[#38342f] px-10 py-3 flex justify-between items-center">

        <div className="flex items-center gap-3">

          <img
            src="https://flagcdn.com/us.svg"
            className="w-7 rounded"
          />

          <span className="text-[11px] uppercase tracking-[4px] text-[#c6b49a]">
            United States Deployment
          </span>

        </div>

        <div className="flex gap-6 text-[12px] text-zinc-400">

          <span>ELLIOT 007</span>

          <span className="text-emerald-400">
            ● ONLINE
          </span>

        </div>

      </div>

      <div className="grid grid-cols-[2fr_1fr]">

        <div className="p-10">

          <h1 className="text-5xl font-black tracking-tight text-[#efe7dc]">
            VOICEAI
          </h1>

          <h2 className="text-2xl mt-2 text-[#cbb79c] font-light">
            Real Estate Operations Center
          </h2>

          <p className="mt-6 max-w-3xl text-zinc-400 leading-8">
            Reimagined real estate operations powered by
            autonomous outbound voice agents capable of
            lead qualification, customer engagement and
            campaign orchestration.
          </p>

        </div>
        <div className="mt-6 flex gap-3">

  <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
    ● Production
  </div>

  <div className="rounded-full border border-[#C59A6D]/20 bg-[#C59A6D]/10 px-4 py-2 text-sm text-[#C59A6D]">
    Elliot 007 Online
  </div>

  <div className="rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm text-sky-400">
    USA Region
  </div>

</div>

        <div className="grid grid-cols-2 border-l border-[#36322d]">

          <Stat
            icon={<Building2 size={22} />}
            title="Companies"
            value={companies.length}
          />

          <Stat
            icon={<PhoneCall size={22} />}
            title="Active Calls"
            value={active}
          />

          <Stat
            icon={<ShieldCheck size={22} />}
            title="Qualified"
            value={qualified}
          />

          <Stat
            icon={<Cpu size={22} />}
            title="System"
            value="99.9%"
          />

        </div>

      </div>

    </section>
  );
}

function Stat({
  icon,
  title,
  value,
}) {
  return (
    <div className="border-b border-l border-[#36322d] p-8">

      <div className="text-[#bfa788]">
        {icon}
      </div>

      <p className="text-xs uppercase mt-4 tracking-[3px] text-zinc-500">
        {title}
      </p>

      <h2 className="text-4xl mt-3 font-black text-[#f7efe5]">
        {value}
      </h2>

    </div>
  );
}