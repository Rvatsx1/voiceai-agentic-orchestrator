import StatusBadge from "./StatusBadge.jsx";

export default function LeadTable({ leads }) {
  if (leads.length === 0) {
    return <p className="text-slate-500 text-sm py-8 text-center">No leads for this company yet.</p>;
  }

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-slate-500 border-b border-slate-200">
          <th className="py-2 font-medium">Name</th>
          <th className="py-2 font-medium">Phone</th>
          <th className="py-2 font-medium">Status</th>
        </tr>
      </thead>
      <tbody>
        {leads.map((lead) => (
          <tr key={lead._id} className="border-b border-slate-100 last:border-0">
            <td className="py-3 text-slate-800">{lead.name}</td>
            <td className="py-3 text-slate-500">{lead.phone_number}</td>
            <td className="py-3">
              <StatusBadge status={lead.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
