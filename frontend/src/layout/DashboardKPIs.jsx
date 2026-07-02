import KpiCard from "../components/KpiCard";

export default function DashboardKPIs({
  leads,
  pending,
  qualified,
  initiated,
  avgScore,
  conversion,
}) {
  return (
    <div className="grid grid-cols-5 gap-6 mb-10">

      <KpiCard
        title="Total Leads"
        value={leads.length}
        subtitle="Across selected company"
        color="blue"
      />

      <KpiCard
        title="Qualified"
        value={qualified}
        subtitle="AI Qualified"
        color="emerald"
      />

      <KpiCard
        title="Pending"
        value={pending}
        subtitle="Awaiting Calls"
        color="orange"
      />

      <KpiCard
        title="Calls Initiated"
        value={initiated}
        subtitle="Campaign Running"
        color="indigo"
      />

      <KpiCard
        title="Avg AI Score"
        value={avgScore}
        subtitle={`${conversion}% Conversion`}
        color="rose"
      />

    </div>
  );
}