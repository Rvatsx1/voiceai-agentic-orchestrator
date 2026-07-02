import { PhoneCall } from "lucide-react";

export default function LiveCallMonitor() {
  return (
    <div className="rounded-2xl border border-[#2A2A2D] bg-[#141416] p-7">

      <div className="flex justify-between items-center">

        <div>

          <p className="uppercase tracking-[4px] text-[11px] text-[#C59A6D]">
            Live Conversation
          </p>

          <h2 className="text-2xl font-bold text-white mt-2">
            Elliot 007
          </h2>

        </div>

        <div className="h-11 w-11 rounded-xl bg-[#C59A6D]/10 flex items-center justify-center">

          <PhoneCall
            className="text-[#C59A6D]"
          />

        </div>

      </div>

      <div className="mt-8">

        <div className="flex justify-between">

          <span className="text-zinc-500">
            Customer
          </span>

          <span className="text-emerald-400 animate-pulse">
            Speaking...
          </span>

        </div>

        <div className="flex items-end gap-1 mt-6 h-16">

          {[
            14,
            35,
            18,
            42,
            25,
            54,
            32,
            48,
            18,
            36,
            22,
            40,
            28,
            55,
            20,
            44,
          ].map((h, i) => (

            <div
              key={i}
              className="flex-1 rounded-full bg-[#C59A6D] animate-pulse"
              style={{
                height: `${h}px`,
                animationDelay: `${i * 0.08}s`,
              }}
            />

          ))}

        </div>

      </div>

      <div className="mt-8 rounded-xl bg-[#1B1C1F] p-5 border border-[#2A2A2D]">

        <p className="text-zinc-400 leading-7">

          <span className="text-[#C59A6D] font-semibold">

            Elliot:

          </span>

          {" "}
          Based on your requirements, I can recommend
          premium residential communities within your
          preferred budget and location...

        </p>

      </div>

    </div>
  );
}