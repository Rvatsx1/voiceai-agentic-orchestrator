import {
  Database,
  PhoneCall,
  BrainCircuit,
  BadgeCheck,
  CheckCircle2,
} from "lucide-react";

const timeline = [
  {
    title: "Lead Import",
    time: "09:30 AM",
    icon: Database,
    done: true,
  },
  {
    title: "Voice Calls Started",
    time: "09:45 AM",
    icon: PhoneCall,
    done: true,
  },
  {
    title: "AI Conversation Analysis",
    time: "Live",
    icon: BrainCircuit,
    active: true,
  },
  {
    title: "Lead Qualification",
    time: "Waiting",
    icon: BadgeCheck,
  },
  {
    title: "CRM Synchronization",
    time: "Pending",
    icon: CheckCircle2,
  },
];

export default function CampaignTimeline() {
  return (
    <div className="rounded-2xl border border-[#2A2A2D] bg-[#141416] p-7">

      <div className="flex justify-between items-center mb-8">

        <div>

          <p className="uppercase tracking-[4px] text-[11px] text-[#C59A6D]">
            Mission Timeline
          </p>

          <h2 className="text-2xl font-bold text-white mt-2">
            Elliot 007
          </h2>

        </div>

        <div className="text-zinc-500 text-sm">

          Live

        </div>

      </div>

      <div className="relative ml-4">

        <div className="absolute left-[15px] top-0 bottom-0 w-px bg-zinc-700"/>

        {timeline.map((step, index) => {

          const Icon = step.icon;

          return (

            <div
              key={index}
              className="relative flex gap-5 pb-8"
            >

              <div
                className={`relative z-10 h-8 w-8 rounded-full flex items-center justify-center
                ${
                  step.done
                    ? "bg-emerald-500"
                    : step.active
                    ? "bg-[#C59A6D] animate-pulse"
                    : "bg-zinc-700"
                }`}
              >

                <Icon size={15} color="white"/>

              </div>

              <div>

                <h3 className="text-white font-semibold">

                  {step.title}

                </h3>

                <p className="text-sm text-zinc-500 mt-1">

                  {step.time}

                </p>

              </div>

            </div>

          );

        })}

      </div>

    </div>
  );
}