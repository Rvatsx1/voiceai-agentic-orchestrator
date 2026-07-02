import CountUp from "react-countup";

const accents = {
  blue: "bg-white",
  emerald: "bg-emerald-400",
  orange: "bg-amber-400",
  indigo: "bg-indigo-400",
  rose: "bg-rose-400",
};

export default function KpiCard({
  title,
  value,
  subtitle,
  color = "blue",
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#111113] px-7 py-6 transition-all duration-300 hover:border-zinc-600 hover:-translate-y-1">

      {/* Accent Line */}

      <div
        className={`absolute left-0 top-0 h-full w-1 ${accents[color]}`}
      />

      {/* Label */}

      <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">
        {title}
      </p>

      {/* Number */}

      <div className="mt-5 flex items-end gap-3">

        <h2 className="text-5xl font-black tracking-tight text-white">

          <CountUp
            end={value}
            duration={1.6}
          />

        </h2>

      </div>

      {/* Subtitle */}

      <div className="mt-6 flex items-center justify-between">

        <p className="text-sm text-zinc-500">
          {subtitle}
        </p>

        <div className="flex items-center gap-2">

          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />

          <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            LIVE
          </span>

        </div>

      </div>

    </div>
  );
}