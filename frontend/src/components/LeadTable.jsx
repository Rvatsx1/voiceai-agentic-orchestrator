import StatusBadge from "./StatusBadge";
import {
  ChevronRight,
  Phone,
} from "lucide-react";

function initials(name = "") {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();
}

function scoreColor(score) {
  if (score >= 80) return "text-emerald-400";
  if (score >= 60) return "text-amber-400";
  return "text-red-400";
}

export default function LeadTable({
  leads,
  onLeadClick,
}) {
  if (!leads.length) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-[#141416] p-16 text-center text-zinc-500">
        No customers found.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#141416]">

      {/* Header */}

      <div className="grid grid-cols-7 border-b border-zinc-800 bg-[#18181B] px-8 py-5 uppercase tracking-[3px] text-[11px] text-zinc-500">

        <div className="col-span-2">
          Customer
        </div>

        <div>
          Score
        </div>

        <div>
          Intent
        </div>

        <div>
          Confidence
        </div>

        <div>
          Status
        </div>

        <div />
      </div>

      {leads.map((lead) => (

        <div
          key={lead._id}
          onClick={() => onLeadClick(lead)}
          className="grid grid-cols-7 items-center border-b border-zinc-900 px-8 py-6 transition-all duration-300 hover:bg-[#1C1D20] hover:cursor-pointer"
        >

          {/* Customer */}

          <div className="col-span-2 flex items-center gap-5">

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C59A6D]/20 text-[#C59A6D] font-bold">

              {initials(lead.name)}

            </div>

            <div>

              <h3 className="font-semibold text-white">

                {lead.name}

              </h3>

              <div className="mt-1 flex items-center gap-2 text-sm text-zinc-500">

                <Phone size={14} />

                {lead.phone_number}

              </div>

            </div>

          </div>

          {/* Score */}

          <div>

            <span
              className={`text-2xl font-bold ${scoreColor(
                lead.lead_score || 0
              )}`}
            >
              {lead.lead_score || "--"}
            </span>

          </div>

          {/* Intent */}

          <div className="text-zinc-300">

            {lead.intent || "--"}

          </div>

          {/* Confidence */}

          <div>

            <div className="mb-2 flex justify-between text-xs text-zinc-500">

              <span>

                {lead.confidence || 0}%

              </span>

            </div>

            <div className="h-2 rounded-full bg-zinc-800">

              <div
                className="h-2 rounded-full bg-[#C59A6D]"
                style={{
                  width: `${lead.confidence || 0}%`,
                }}
              />

            </div>

          </div>

          {/* Status */}

          <div>

            <StatusBadge
              status={lead.status}
            />

          </div>

          {/* Arrow */}

          <div className="flex justify-end">

            <ChevronRight
              className="text-zinc-500"
              size={22}
            />

          </div>

        </div>

      ))}

    </div>
  );
}