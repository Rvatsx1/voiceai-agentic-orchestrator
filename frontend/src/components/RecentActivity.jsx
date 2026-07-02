import {
  PhoneCall,
  BrainCircuit,
  BadgeCheck,
} from "lucide-react";

function icon(status) {
  if (status === "CALL_INITIATED")
    return <PhoneCall size={15} />;

  if (status === "QUALIFIED")
    return <BadgeCheck size={15} />;

  return <BrainCircuit size={15} />;
}

function color(status) {
  if (status === "QUALIFIED")
    return "text-emerald-400";

  if (status === "CALL_INITIATED")
    return "text-[#C59A6D]";

  return "text-blue-400";
}

export default function RecentActivity({
  leads,
}) {
  const recent = [...leads]
    .sort((a, b) => {
      const da = new Date(
        a.updated_at ||
          a.created_at ||
          0
      );

      const db = new Date(
        b.updated_at ||
          b.created_at ||
          0
      );

      return db - da;
    })
    .slice(0, 8);

  return (
    <div className="rounded-2xl border border-[#2A2A2D] bg-[#141416] p-7">

      <div className="flex justify-between items-center mb-7">

        <div>

          <p className="uppercase tracking-[4px] text-[11px] text-[#C59A6D]">
            Live Feed
          </p>

          <h2 className="text-2xl font-bold mt-2 text-white">
            Operations
          </h2>

        </div>

        <div className="flex items-center gap-2">

          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"/>

          <span className="text-xs text-zinc-500">
            LIVE
          </span>

        </div>

      </div>

      <div className="space-y-5">

        {recent.map((lead) => (

          <div
            key={lead._id}
            className="flex gap-4 border-b border-zinc-800 pb-5"
          >

            <div
              className={`mt-1 ${color(
                lead.status
              )}`}
            >

              {icon(lead.status)}

            </div>

            <div className="flex-1">

              <p className="font-semibold text-white">

                {lead.name}

              </p>

              <p className="mt-1 text-zinc-400">

                {lead.status.replaceAll(
                  "_",
                  " "
                )}

              </p>

              <p className="mt-2 text-xs text-zinc-600">

                {lead.updated_at
                  ? new Date(
                      lead.updated_at
                    ).toLocaleTimeString()
                  : "Just now"}

              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}