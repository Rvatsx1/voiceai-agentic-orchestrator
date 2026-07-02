import AIExecutiveSummary from "../components/AIExecutiveSummary";
import AnalyticsDashboard from "../components/AnalyticsDashboard";
import CampaignFlow from "../components/CampaignFlow";

export default function DashboardAnalytics({ leads }) {
  return (
    <section className="space-y-6 mb-8">

      <AIExecutiveSummary leads={leads} />

      <CampaignFlow />

      <AnalyticsDashboard leads={leads} />

    </section>
  );
}