import { LineChart, Line, ResponsiveContainer } from "recharts";

const growthData = [
  { month: "Jan", value: 200000 },
  { month: "Feb", value: 210000 },
  { month: "Mar", value: 225000 },
  { month: "Apr", value: 240000 },
];

export default function Investment() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Investments</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Track portfolio performance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Portfolio Value", value: "₹2,40,000" },
          { label: "Returns", value: "+20%" },
          { label: "Active Assets", value: "5" },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className="text-xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="glass-card">
        <h2 className="font-semibold mb-4">Growth Trend</h2>
        <div className="h-64">
          <ResponsiveContainer>
            <LineChart data={growthData}>
              <Line dataKey="value" stroke="#06B6D4" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
