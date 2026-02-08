import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const COLORS = ["#EF4444", "#F97316", "#8B5CF6", "#06B6D4"];

const expenseData = [
  { name: "Food", value: 30 },
  { name: "Rent", value: 40 },
  { name: "Transport", value: 15 },
  { name: "Others", value: 15 },
];

export default function Expenses() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Expenses</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Understand where your money goes.
        </p>
      </div>

      <div className="glass-card">
        <h2 className="font-semibold mb-4">Expense Breakdown</h2>
        <div className="h-72">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={expenseData}
                dataKey="value"
                innerRadius={70}
                outerRadius={100}
              >
                {expenseData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
