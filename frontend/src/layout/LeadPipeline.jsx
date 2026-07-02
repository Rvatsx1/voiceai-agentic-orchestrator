import TenantSelector from "../components/TenantSelector";
import LeadTable from "../components/LeadTable";

export default function LeadPipeline({
  companies,
  selectedId,
  setSelectedId,
  handleTrigger,
  triggering,
  pending,
  message,
  leads,
  setSelectedLead,
  setDrawerOpen,
}) {
  return (
    <section className="card shadow-soft p-8 mt-8">

      <div className="flex justify-between items-center">

        <div>

          <p className="uppercase tracking-[4px] text-[11px] text-[#C59A6D]">
            Operations
          </p>

          <h2 className="text-3xl font-bold text-white mt-2">
            Lead Pipeline
          </h2>

        </div>

        <button
          onClick={handleTrigger}
          disabled={triggering || pending === 0}
          className="rounded-xl bg-[#C59A6D] hover:opacity-90 text-black px-7 py-3 font-semibold transition"
        >
          {triggering
            ? "Launching..."
            : `Launch Campaign (${pending})`}
        </button>

      </div>

      <div className="mt-7">

        <TenantSelector
          companies={companies}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />

      </div>

      {message && (

        <div
          className={`mt-6 rounded-xl p-4 ${
            message.type === "error"
              ? "bg-red-900/30 text-red-300"
              : "bg-emerald-900/30 text-emerald-300"
          }`}
        >
          {message.text}
        </div>

      )}

      <div className="mt-7">

        <LeadTable
          leads={leads}
          onLeadClick={(lead) => {
            setSelectedLead(lead);
            setDrawerOpen(true);
          }}
        />

      </div>

    </section>
  );
}