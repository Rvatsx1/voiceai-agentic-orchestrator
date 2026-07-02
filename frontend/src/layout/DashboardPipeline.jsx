import TenantSelector from "../components/TenantSelector";
import LeadTable from "../components/LeadTable";
import DashboardSidebar from "./DashboardSidebar";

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
    <>

      <TenantSelector
        companies={companies}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />

      <div className="grid grid-cols-12 gap-8 mt-8">

        <div className="col-span-9">

          <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200 shadow-2xl p-8">

            <div className="flex justify-between items-center mb-8">

              <div>

                <h2 className="text-3xl font-bold">
                  Lead Pipeline
                </h2>

                <p className="text-slate-500">
                  AI Powered Qualification
                </p>

              </div>

              <button
                onClick={handleTrigger}
                disabled={triggering || pending === 0}
                className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-8 py-3 rounded-2xl hover:scale-105 transition"
              >
                {triggering
                  ? "Triggering..."
                  : `Trigger Campaign (${pending})`}
              </button>

            </div>

            {message && (

              <div
                className={`mb-6 rounded-xl px-5 py-4 ${
                  message.type === "error"
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {message.text}
              </div>

            )}

            <LeadTable
              leads={leads}
              onLeadClick={(lead) => {
                setSelectedLead(lead);
                setDrawerOpen(true);
              }}
            />

          </div>

        </div>

        <div className="col-span-3">

          <DashboardSidebar
            leads={leads}
          />

        </div>

      </div>

    </>
  );
}