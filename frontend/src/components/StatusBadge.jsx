const STATUS_STYLES = {
  PENDING: "bg-gray-100 text-gray-700",
  CALL_INITIATED: "bg-blue-100 text-blue-700",
  QUALIFIED: "bg-green-100 text-green-700",
  NOT_INTERESTED: "bg-red-100 text-red-700",
  NEEDS_REVIEW: "bg-amber-100 text-amber-700",
  FAILED: "bg-red-100 text-red-700",
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || "bg-gray-100 text-gray-700";
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${style}`}>
      {status}
    </span>
  );
}
