import { useEffect, useState, useCallback, useMemo } from "react";
import { api } from "./api/client";
import { useDemoMode } from "./hooks/useDemoMode";

import AmbientBackground from "./components/AmbientBackground";
import StatusBar from "./components/StatusBar";
import CommandCenter from "./components/CommandCenter";
import LeadDistribution from "./components/LeadDistribution";
import LeadScoresArt from "./components/LeadScoresArt";
import CompaniesPanel from "./components/CompaniesPanel";
import LeadPipelineTable from "./components/LeadPipelineTable";
import ActivityStatus from "./components/ActivityStatus";
import LeadDrawer from "./components/LeadDrawer";
import CampaignModal from "./components/CampaignModal";
import CreditFooter from "./components/CreditFooter";

const POLL_INTERVAL_MS = 5000;

export default function App() {
  const [companies, setCompanies] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [leads, setLeads] = useState([]);

  const [loading, setLoading] = useState(true);
  const [triggering, setTriggering] = useState(false);
  const [message, setMessage] = useState(null);
  const [lastSynced, setLastSynced] = useState(null);

  const [selectedLead, setSelectedLead] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [campaignOpen, setCampaignOpen] = useState(false);

  // Table controls — shared between the status bar, the distribution legend
  // and the pipeline table itself so any of them can drive the same filter.
  const [statusFilter, setStatusFilter] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({ key: null, dir: "desc" });

  // Live Demo Mode — a frontend-only presentation layer. It never mutates
  // `leads` or talks to the API; it derives a display copy with believable
  // jitter and streams synthetic activity, purely for demos.
  const demo = useDemoMode(leads);
  const sourceLeads = demo.enabled ? demo.jitteredLeads : leads;

  useEffect(() => {
    api
      .getCompanies()
      .then((data) => {
        setCompanies(data);
        if (data.length) setSelectedId(data[0]._id);
      })
      .catch((err) => setMessage({ type: "error", text: err.message }))
      .finally(() => setLoading(false));
  }, []);

  const refreshLeads = useCallback(() => {
    if (!selectedId) return;
    api
      .getCustomers(selectedId)
      .then((data) => {
        setLeads(data);
        setLastSynced(new Date());
      })
      .catch((err) => setMessage({ type: "error", text: err.message }));
  }, [selectedId]);

  useEffect(() => {
    refreshLeads();
  }, [refreshLeads]);

  useEffect(() => {
    const timer = setInterval(refreshLeads, POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [refreshLeads]);

  // Reset table controls whenever the active company changes.
  useEffect(() => {
    setStatusFilter(null);
    setSearch("");
    setSort({ key: null, dir: "desc" });
  }, [selectedId]);

  const handleTrigger = async () => {
    if (!selectedId) return;

    setCampaignOpen(true);
    setTriggering(true);
    setMessage(null);

    try {
      const result = await api.triggerCampaign(selectedId);
      setMessage({
        type: "success",
        text: `Triggered ${result.calls_triggered ?? 0} call(s).${
          result.errors?.length ? ` Errors: ${result.errors.join("; ")}` : ""
        }`,
      });
      refreshLeads();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setTriggering(false);
    }
  };

  const openLead = useCallback((lead) => {
    setSelectedLead(lead);
    setDrawerOpen(true);
  }, []);

  const toggleStatusFilter = useCallback((status) => {
    setStatusFilter((current) => (current === status ? null : status));
  }, []);

  const pending = sourceLeads.filter((l) => l.status === "PENDING").length;
  const qualified = sourceLeads.filter((l) => l.status === "QUALIFIED").length;
  const activeCalls = sourceLeads.filter((l) => l.status === "CALL_INITIATED").length;

  const conversion = sourceLeads.length === 0 ? 0 : Math.round((qualified / sourceLeads.length) * 100);

  const insight =
    sourceLeads.length === 0
      ? "No campaign activity yet for this company."
      : `${qualified} of ${sourceLeads.length} leads qualified so far, with ${pending} awaiting outreach.`;

  const recommendation =
    pending > 0
      ? `Launch the pipeline to reach ${pending} pending lead${pending === 1 ? "" : "s"} — conversion is trending at ${conversion}%.`
      : qualified > 0
      ? `Prioritize follow-up on the ${qualified} qualified lead${qualified === 1 ? "" : "s"} while intent is high.`
      : "No pending leads. Import new contacts to keep the pipeline moving.";

  const filteredLeads = useMemo(() => {
    let rows = sourceLeads;

    if (statusFilter) {
      rows = rows.filter((l) => l.status === statusFilter);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      rows = rows.filter(
        (l) =>
          l.name?.toLowerCase().includes(q) ||
          l.phone_number?.toLowerCase().includes(q) ||
          l.intent?.toLowerCase().includes(q)
      );
    }

    if (sort.key) {
      rows = [...rows].sort((a, b) => {
        const av = a[sort.key] || 0;
        const bv = b[sort.key] || 0;
        return sort.dir === "asc" ? av - bv : bv - av;
      });
    }

    return rows;
  }, [sourceLeads, statusFilter, search, sort]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian-950 text-ink-300 font-display text-xl">
        Loading VoiceAI&hellip;
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <AmbientBackground />

      <main className="relative max-w-[1500px] mx-auto px-5 sm:px-8 py-8 sm:py-10 space-y-6">
        <StatusBar
          companies={companies.length}
          activeCalls={activeCalls}
          qualified={qualified}
          statusFilter={statusFilter}
          onToggleFilter={toggleStatusFilter}
          demoMode={demo.enabled}
          onToggleDemo={demo.toggle}
          uptime={demo.enabled ? `${(99.9 - (demo.tick % 3) * 0.05).toFixed(2)}%` : "99.9%"}
        />

        <CommandCenter
          healthPercent={conversion}
          insight={insight}
          recommendation={recommendation}
          lastSynced={demo.enabled ? demo.clock : lastSynced}
          onRefresh={refreshLeads}
          demoMode={demo.enabled}
        />

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <LeadDistribution leads={sourceLeads} statusFilter={statusFilter} onToggleFilter={toggleStatusFilter} />
          <LeadScoresArt leads={sourceLeads} onSelectLead={openLead} />
          <CompaniesPanel companies={companies} selectedId={selectedId} onSelect={setSelectedId} />
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6 items-start">
          <LeadPipelineTable
            leads={filteredLeads}
            totalCount={leads.length}
            onLeadClick={openLead}
            handleTrigger={handleTrigger}
            triggering={triggering}
            pending={pending}
            message={message}
            statusFilter={statusFilter}
            onToggleFilter={toggleStatusFilter}
            search={search}
            onSearch={setSearch}
            sort={sort}
            onSort={setSort}
          />
          <ActivityStatus
            leads={sourceLeads}
            demoMode={demo.enabled}
            demoEvents={demo.events}
            demoMetrics={demo.metrics}
          />
        </section>
      </main>

      <CreditFooter />

      <LeadDrawer
        lead={selectedLead}
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedLead(null);
        }}
      />

      <CampaignModal open={campaignOpen} onFinish={() => setCampaignOpen(false)} />
    </div>
  );
}
