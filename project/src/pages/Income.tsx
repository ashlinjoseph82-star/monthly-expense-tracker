import { useEffect, useState } from "react";
import dayjs from "dayjs";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

import { Expense } from "../types/expense";
import { getExpenses } from "../utils/expenses";

/* =======================
   INCOME DATA (mock for now)
======================= */
const incomeTrend = [
  { month: "Jan", value: 42000 },
  { month: "Feb", value: 48000 },
  { month: "Mar", value: 45500 },
  { month: "Apr", value: 52800 },
];

const incomeBreakdown = [
  { name: "Salary", value: 60 },
  { name: "Freelance", value: 30 },
  { name: "Dividends", value: 10 },
];

const ytdComparison = [
  { year: "2023", income: 210000 },
  { year: "2024", income: 335000 },
];

const COLORS = ["#6366F1", "#22C55E", "#38BDF8"];

/* =======================
   DERIVED INCOME VALUES
======================= */
const latest = incomeTrend[incomeTrend.length - 1];
const previous = incomeTrend[incomeTrend.length - 2];

const momGrowth =
  ((latest.value - previous.value) / previous.value) * 100;

const estimatedTax = Math.round(latest.value * 0.3);

const monthlyGoal = 60000;
const annualGoal = 650000;

const monthlyProgress = (latest.value / monthlyGoal) * 100;
const ytdIncome = ytdComparison[1].income;
const annualProgress = (ytdIncome / annualGoal) * 100;

export default function Income() {
  /* =======================
     REAL EXPENSE DATA
     (FIXED ASYNC)
  ======================= */
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    const loadExpenses = async () => {
      const data = await getExpenses();
      setExpenses(data);
    };

    loadExpenses();
  }, []);

  /* =======================
     GROUP EXPENSES BY MONTH
======================= */
  const expensesByMonth = expenses
    .filter((e) => e.type === "expense")
    .reduce<Record<string, number>>((acc, e) => {
      const month = dayjs(e.date).format("MMM");
      acc[month] = (acc[month] || 0) + e.amount;
      return acc;
    }, {});

  /* =======================
     INCOME VS EXPENSE (REAL)
======================= */
  const incomeVsExpense = incomeTrend.map((i) => ({
    month: i.month,
    income: i.value,
    expense: expensesByMonth[i.month] || 0,
  }));

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">
          Income Overview
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Track and analyze your income streams.
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="stat-card">
          <p className="text-sm text-gray-500">
            Total Monthly Income
          </p>
          <p className="text-2xl font-bold">
            ₹{latest.value.toLocaleString()}
          </p>
          <p className="text-sm text-green-500 mt-1">
            +{momGrowth.toFixed(1)}% MoM
          </p>
        </div>

        <div className="stat-card">
          <p className="text-sm text-gray-500">
            Primary Source
          </p>
          <p className="text-xl font-semibold">
            Salary
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Freelance secondary
          </p>
        </div>

        <div className="stat-card">
          <p className="text-sm text-gray-500">
            Active Sources
          </p>
          <p className="text-2xl font-bold">
            {incomeBreakdown.length}
          </p>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* INCOME TREND */}
        <div className="glass-card lg:col-span-2">
          <div className="flex justify-between mb-4">
            <h2 className="font-semibold">
              Income Trend
            </h2>
            <span className="text-sm text-gray-400">
              Last 4 months
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={incomeTrend}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip
                  formatter={(v: number) =>
                    `₹${v.toLocaleString()}`
                  }
                />
                <Line
                  dataKey="value"
                  stroke="#6366F1"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6">
          {/* INCOME BREAKDOWN */}
          <div className="glass-card">
            <h2 className="font-semibold mb-4">
              Income Breakdown
            </h2>

            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={incomeBreakdown}
                    dataKey="value"
                    innerRadius={50}
                    outerRadius={80}
                  >
                    {incomeBreakdown.map((_, i) => (
                      <Cell
                        key={i}
                        fill={COLORS[i]}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* TAX */}
          <div className="glass-card">
            <p className="text-sm text-gray-500">
              Estimated Tax Withholding
            </p>
            <p className="text-2xl font-bold mt-1">
              ₹{estimatedTax.toLocaleString()}
            </p>
            <p className="text-sm text-gray-400 mt-1">
              30% recommended
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* YTD */}
        <div className="glass-card lg:col-span-2">
          <h2 className="font-semibold mb-4">
            Year-to-Date Comparison
          </h2>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ytdComparison}>
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="income"
                  fill="#6366F1"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* GOALS */}
        <div className="glass-card">
          <h2 className="font-semibold mb-4">
            Income Goals
          </h2>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">
                  Monthly Goal
                </span>
                <span>
                  ₹{monthlyGoal.toLocaleString()}
                </span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div
                  className="h-2 bg-indigo-500 rounded-full"
                  style={{
                    width: `${monthlyProgress}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">
                  Annual Goal
                </span>
                <span>
                  ₹{annualGoal.toLocaleString()}
                </span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div
                  className="h-2 bg-green-500 rounded-full"
                  style={{
                    width: `${annualProgress}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* INCOME VS EXPENSE */}
      <div className="glass-card">
        <h2 className="font-semibold mb-4">
          Income vs Expenses
        </h2>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={incomeVsExpense}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="income"
                fill="#6366F1"
                radius={[6, 6, 0, 0]}
              />
              <Bar
                dataKey="expense"
                fill="#EF4444"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
