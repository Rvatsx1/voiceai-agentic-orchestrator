import {
  ShieldCheck,
  Wifi,
  Bell,
  Cpu,
} from "lucide-react";

export default function DashboardHeader() {
  return (
    <header className="mb-6 rounded-2xl border border-[#2D2D2F] bg-[#141416]/95 backdrop-blur-xl">

      <div className="flex items-center justify-between px-8 py-5">

        {/* Left */}

        <div>

          <p className="text-[11px] uppercase tracking-[5px] text-[#C59A6D]">
            VoiceAI Platform
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight text-white">
            Customer Intelligence Dashboard
          </h1>

        </div>

        {/* Center */}

        <div className="flex gap-4">

          <Status
            icon={<ShieldCheck size={16} />}
            title="Environment"
            value="Production"
            color="emerald"
          />

          <Status
            icon={<Cpu size={16} />}
            title="AI Agent"
            value="ELLIOT 007"
            color="amber"
          />

          <Status
            icon={<Wifi size={16} />}
            title="API"
            value="ONLINE"
            color="emerald"
          />

        </div>

        {/* Right */}

        <div className="flex items-center gap-4">

          <button className="rounded-xl border border-zinc-800 bg-zinc-900 p-3 text-zinc-400 hover:text-white transition">

            <Bell size={18} />

          </button>

        </div>

      </div>

    </header>
  );
}

function Status({
  icon,
  title,
  value,
  color,
}) {
  const dot =
    color === "emerald"
      ? "bg-emerald-400"
      : "bg-[#C59A6D]";

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-3 min-w-[170px]">

      <div className="flex items-center gap-2 text-zinc-500 text-xs uppercase tracking-[3px]">

        {icon}

        {title}

      </div>

      <div className="mt-3 flex items-center gap-2">

        <div className={`h-2 w-2 rounded-full ${dot}`} />

        <span className="font-semibold text-white">
          {value}
        </span>

      </div>

    </div>
  );
}