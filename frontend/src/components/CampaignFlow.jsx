import {
  Database,
  PhoneCall,
  BrainCircuit,
  BadgeCheck,
  CheckCircle2,
} from "lucide-react";
import AIExecutiveSummary from "./AIExecutiveSummary";

const STEPS = [
  {
    icon: Database,
    title: "Lead Import",
    status: "Completed",
  },
  {
    icon: PhoneCall,
    title: "Voice Calls",
    status: "Running",
  },
  {
    icon: BrainCircuit,
    title: "AI Analysis",
    status: "Processing",
  },
  {
    icon: BadgeCheck,
    title: "Qualification",
    status: "Scoring",
  },
  {
    icon: CheckCircle2,
    title: "CRM Sync",
    status: "Ready",
  },
];

export default function CampaignFlow() {
  return (
    <div className="rounded-2xl border border-[#2A2A2D] bg-[#141416] p-8">

      <div className="flex justify-between items-center mb-8">

        <div>

          <p className="uppercase tracking-[5px] text-[11px] text-[#C59A6D]">
            Campaign Pipeline
          </p>

          <h2 className="text-2xl font-bold text-white mt-2">
            Elliot 007 Execution Flow
          </h2>

        </div>

        <div className="text-zinc-500 text-sm">

          Real-time orchestration

        </div>

      </div>

      <div className="flex justify-between items-center">

        {STEPS.map((step, index) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className="flex items-center flex-1"
            >
              <div className="flex flex-col items-center w-full">

                <div className="h-16 w-16 rounded-2xl bg-[#1D1F22] border border-[#3A342F] flex items-center justify-center">

                  <Icon
                    size={26}
                    className="text-[#C59A6D]"
                  />

                </div>

                <h3 className="mt-4 text-white font-semibold">

                  {step.title}

                </h3>

                <p className="text-xs uppercase tracking-[3px] mt-2 text-zinc-500">

                  {step.status}

                </p>

              </div>

              {index !== STEPS.length - 1 && (

                <div className="flex-1 h-[2px] bg-gradient-to-r from-[#C59A6D] to-zinc-700 mx-5" />

              )}

            </div>
          );
        })}
      </div>
    </div>
  );
}
<div className="grid grid-cols-3 gap-6 mb-6">

    <div className="col-span-2 space-y-6">

        <AIExecutiveSummary
            leads={leads} />

        <CampaignFlow />

        <AnalyticsDashboard
            leads={leads} />

    </div>

    <div className="space-y-6">

        <AICopilot
            leads={leads} />

        <TopLeadCard
            leads={leads} />

        <SystemHealth />

    </div>

</div>;
