export default function TenantSelector({ companies, selectedId, onSelect }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {companies.map((c) => (
        <button
          key={c._id}
          onClick={() => onSelect(c._id)}
          className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
            selectedId === c._id
              ? "bg-slate-900 text-white border-slate-900"
              : "bg-white text-slate-700 border-slate-300 hover:border-slate-400"
          }`}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
