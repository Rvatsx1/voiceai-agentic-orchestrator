export default function TenantSelector({
  companies,
  selectedId,
  onSelect,
}) {
  return (
    <div className="mb-10">

      <div className="flex items-center justify-between mb-5">

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Companies
          </h2>

          <p className="text-slate-500 mt-1">
            Select a company to manage campaigns and review AI-qualified leads.
          </p>
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {companies.map((company) => {

          const selected = selectedId === company._id;

          return (
            <button
              key={company._id}
              onClick={() => onSelect(company._id)}
              className={`text-left rounded-2xl border p-6 transition-all duration-200 ${
                selected
                  ? "border-indigo-600 bg-indigo-50 shadow-lg"
                  : "border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md"
              }`}
            >
              <div className="flex justify-between items-start">

                <div>

                  <h3 className="text-xl font-semibold text-slate-900">
                    {company.name}
                  </h3>

                  <p className="text-slate-500 text-sm mt-2">
                    AI Voice Sales Campaign
                  </p>

                </div>

                <div
                  className={`h-3 w-3 rounded-full ${
                    selected
                      ? "bg-green-500"
                      : "bg-slate-300"
                  }`}
                />

              </div>

              <div className="grid grid-cols-3 gap-4 mt-8">

                <div>

                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    Status
                  </p>

                  <p className="mt-2 font-semibold text-slate-800">
                    Active
                  </p>

                </div>

                <div>

                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    AI
                  </p>

                  <p className="mt-2 font-semibold text-green-600">
                    Enabled
                  </p>

                </div>

                <div>

                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    Campaign
                  </p>

                  <p className="mt-2 font-semibold text-slate-800">
                    Ready
                  </p>

                </div>

              </div>

              {selected && (
                <div className="mt-8 pt-4 border-t border-indigo-200">

                  <span className="inline-flex rounded-full bg-indigo-600 px-3 py-1 text-sm font-medium text-white">
                    Selected
                  </span>

                </div>
              )}

            </button>
          );
        })}
      </div>
    </div>
  );
}