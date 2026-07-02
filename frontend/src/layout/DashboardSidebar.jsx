import AICopilot from "../components/AICopilot";
import LiveCallMonitor from "../components/LiveCallMonitor";
import AIThinking from "../components/AIThinking";
import TopLeadCard from "../components/TopLeadCard";
import SystemHealth from "../components/SystemHealth";
import RecentActivity from "../components/RecentActivity";
import CampaignTimeline from "../components/CampaignTimeline";

export default function DashboardSidebar({ leads }) {
  return (
    <div className="space-y-6">

      <AICopilot leads={leads} />

      <LiveCallMonitor />

      <AIThinking />

      <TopLeadCard leads={leads} />

      <SystemHealth />

      <RecentActivity leads={leads} />

      <CampaignTimeline />

    </div>
  );
}