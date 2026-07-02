const STATUS_CONFIG = {
  QUALIFIED: { label: "Qualified", className: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20" },
  PENDING: { label: "Pending", className: "bg-white/[0.04] text-ink-500 border-white/10" },
  CALL_INITIATED: { label: "Calling", className: "bg-copper-500/10 text-copper-300 border-copper-500/20" },
  NEEDS_REVIEW: { label: "Needs Review", className: "bg-amber-400/10 text-amber-300 border-amber-400/20" },
  NOT_INTERESTED: { label: "Not Interested", className: "bg-white/[0.03] text-ink-700 border-white/10" },
  FAILED: { label: "Failed", className: "bg-red-400/10 text-red-300 border-red-400/20" },
};

export default function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || {
    label: status,
    className: "bg-white/[0.03] text-ink-500 border-white/10",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
}
