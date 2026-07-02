import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = [
  "#C59A6D",
  "#5E81AC",
  "#3BA55D",
  "#D97706",
  "#64748B",
];

export default function AnalyticsDashboard({ leads }) {
  const statusCounts = {};

  leads.forEach((lead) => {
    statusCounts[lead.status] =
      (statusCounts[lead.status] || 0) + 1;
  });

  const pieData = Object.entries(statusCounts).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  const scoreData = leads.map((lead) => ({
    name: lead.name.split(" ")[0],
    score: lead.lead_score || 0,
  }));

  return (
    <div className="grid grid-cols-2 gap-6">

      {/* LEFT */}

      <div className="rounded-2xl border border-[#2A2A2D] bg-[#141416] p-6 shadow-soft">

        <div className="mb-5">

          <p className="uppercase tracking-[4px] text-[11px] text-[#C59A6D]">
            Campaign Distribution
          </p>

          <h2 className="text-2xl font-bold text-white mt-2">
            Lead Status
          </h2>

        </div>

        <ResponsiveContainer
          width="100%"
          height={320}
        >
          <PieChart>

            <Pie
              data={pieData}
              dataKey="value"
              outerRadius={105}
            >
              {pieData.map((_, i) => (
                <Cell
                  key={i}
                  fill={COLORS[i % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

          </PieChart>
        </ResponsiveContainer>

      </div>

      {/* RIGHT */}

      <div className="rounded-2xl border border-[#2A2A2D] bg-[#141416] p-6 shadow-soft">

        <div className="mb-5">

          <p className="uppercase tracking-[4px] text-[11px] text-[#C59A6D]">
            Intelligence
          </p>

          <h2 className="text-2xl font-bold text-white mt-2">
            AI Scores
          </h2>

        </div>

        <ResponsiveContainer
          width="100%"
          height={320}
        >

          <BarChart data={scoreData}>

            <CartesianGrid
              stroke="#2A2A2D"
            />

            <XAxis
              dataKey="name"
              stroke="#666"
            />

            <YAxis stroke="#666" />

            <Tooltip />

            <Bar
              dataKey="score"
              fill="#C59A6D"
              radius={[8,8,0,0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}