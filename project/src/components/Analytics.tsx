import { Expense } from "../types/expense";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import dayjs from "dayjs";
import { TrendingUp } from "lucide-react";

interface AnalyticsProps {
  expenses: Expense[];
  variant?: "donut" | "line";
}

const COLORS = [
  "#3B82F6",
  "#EF4444",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
  "#F97316",
];

export default function Analytics({
  expenses,
  variant = "donut",
}: AnalyticsProps) {
  const isDark = document.documentElement.classList.contains("dark");

  const axisColor = isDark ? "#ffffff80" : "#475569";
  const gridColor = isDark ? "#ffffff20" : "#E5E7EB";

  const tooltipStyle = {
    backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
    color: isDark ? "#FFFFFF" : "#0F172A",
    border: isDark ? "none" : "1px solid #E5E7EB",
    borderRadius: "8px",
  };

  const categoryData = Object.entries(
    expenses.reduce<Record<string, number>>((acc, e) => {
      if (!e.category) return acc;
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {})
  ).map(([name, value]) => ({
    name,
    value,
  }));

  const dailyData = Object.entries(
    expenses.reduce<Record<string, number>>((acc, e) => {
      const day = dayjs(e.date).format("DD");
      acc[day] = (acc[day] || 0) + e.amount;
      return acc;
    }, {})
  )
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([day, amount]) => ({
      day: `Day ${day}`,
      amount,
    }));

  if (expenses.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-500 dark:text-white/60">
        <TrendingUp size={48} className="mb-4 opacity-40" />
        <p>No data available</p>
      </div>
    );
  }

  if (variant === "donut") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={categoryData}
            dataKey="value"
            outerRadius={110}
            labelLine={false}
          >
            {categoryData.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(v: number) => `₹${v}`}
            contentStyle={tooltipStyle}
          />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={dailyData}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
        <XAxis dataKey="day" stroke={axisColor} />
        <YAxis stroke={axisColor} />
        <Tooltip
          formatter={(v: number) => `₹${v}`}
          contentStyle={tooltipStyle}
        />
        <Legend wrapperStyle={{ color: axisColor }} />
        <Bar
          dataKey="amount"
          fill="#3B82F6"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
