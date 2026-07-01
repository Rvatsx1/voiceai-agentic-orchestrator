import { useEffect, useState, useCallback } from "react";
import { api } from "./api/client.js";
import TenantSelector from "./components/TenantSelector.jsx";
import LeadTable from "./components/LeadTable.jsx";

const POLL_INTERVAL_MS = 5000;

export default function App() {
  const [companies, setCompanies] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [triggering, setTriggering] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    api
      .getCompanies()
      .then((data) => {
        setCompanies(data);
        if (data.length > 0) {
          setSelectedId(data[0]._id);
        }
      })
      .catch((err) => {
        setMessage({ type: "error", text: err.message });
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const refreshLeads = useCallback(() => {
    if (!selectedId) return;

    api
      .getCustomers(selectedId)
      .then(setLeads)
      .catch((err) => {
        setMessage({ type: "error", text: err.message });
      });
  }, [selectedId]);

  useEffect(() => {
    refreshLeads();
  }, [refreshLeads]);

  // Poll every 5 seconds
  useEffect(() => {
    const interval = setInterval(refreshLeads, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [refreshLeads]);

  const handleTrigger = async () => {
    setTriggering(true);
    setMessage(null);

    try {
      const result = await api.triggerCampaign(selectedId);

      setMessage({
        type: "success",
        text: `Triggered ${result.calls_triggered} call(s).${
          result.errors.length
            ? ` Errors: ${result.errors.join("; ")}`
            : ""
        }`,
      });

      refreshLeads();
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message,
      });
    } finally {
      setTriggering(false);
    }
  };

  const pendingCount = leads.filter(
    (lead) => lead.status === "PENDING"
  ).length;

  if (loading) {
    return (
      <div className="p-8 text-slate-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold text-slate-900 mb-1">
          Voice Campaign Dashboard
        </h1>

        <p className="text-slate-500 text-sm mb-6">
          Multi-tenant outbound lead qualification, powered by Vapi +
          LangGraph.
        </p>

        <TenantSelector
          companies={companies}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />

        <div className="bg-white rounded-xl border border-slate-200 mt-6 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-medium text-slate-800">
              Leads
            </h2>

            <button
              onClick={handleTrigger}
              disabled={triggering || pendingCount === 0}
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-800 transition"
            >
              {triggering
                ? "Triggering..."
                : `Trigger Campaign (${pendingCount} pending)`}
            </button>
          </div>

          {message && (
            <div
              className={`mb-4 text-sm rounded-lg px-3 py-2 ${
                message.type === "error"
                  ? "bg-red-50 text-red-700"
                  : "bg-green-50 text-green-700"
              }`}
            >
              {message.text}
            </div>
          )}

          <LeadTable leads={leads} />
        </div>
      </div>
    </div>
  );
}