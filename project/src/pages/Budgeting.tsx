import { useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { Expense } from "../types/expense";
import { getExpenses } from "../utils/expenses";
import { supabase } from "../lib/supabase";

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const CATEGORY_COLORS = [
  "#8B5CF6",
  "#EC4899",
  "#22C55E",
  "#06B6D4",
  "#F59E0B",
  "#6366F1",
  "#E11D48",
];

const MONTHLY_BUDGET = 20000;

/* ===== CUSTOM PIE TOOLTIP ===== */
function CustomPieTooltip({ active, payload }: any) {
  if (!active || !payload || !payload.length) return null;

  const { name, value } = payload[0];

  return (
    <div
      style={{
        background: "#020617",
        border: "1px solid rgba(255,255,255,0.2)",
        borderRadius: 8,
        padding: "8px 12px",
        color: "#F9FAFB",
        fontSize: "12px",
      }}
    >
      <div style={{ fontWeight: 500 }}>{name}</div>
      <div>₹{value}</div>
    </div>
  );
}

export default function Budgeting() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [activeMonth, setActiveMonth] = useState(dayjs().month());
  const [income, setIncome] = useState(0);
  const year = dayjs().year();

  useEffect(() => {
    getExpenses().then(setExpenses);
  }, []);

  useEffect(() => {
    fetchIncome();
    // eslint-disable-next-line
  }, [activeMonth]);

  async function fetchIncome() {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    const { data } = await supabase
      .from("incomes")
      .select("amount")
      .eq("user_id", user.id)
      .eq("month", activeMonth)
      .eq("year", year)
      .single();

    setIncome(data?.amount ?? 0);
  }

  async function saveIncome(value: number) {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    await supabase.from("incomes").upsert({
      user_id: user.id,
      month: activeMonth,
      year,
      amount: value,
    });
  }

  const monthlyExpenses = useMemo(() => {
    return expenses
      .filter(e => dayjs(e.date).month() === activeMonth)
      .reduce((s, e) => s + e.amount, 0);
  }, [expenses, activeMonth]);

  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    expenses
      .filter(e => dayjs(e.date).month() === activeMonth)
      .forEach(e => {
        map[e.category] = (map[e.category] || 0) + e.amount;
      });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [expenses, activeMonth]);

  const savings = income - monthlyExpenses;

  const monthlySpendingData = useMemo(() => {
    return months.map((m, i) => ({
      month: m,
      value: expenses
        .filter(e => dayjs(e.date).month() === i)
        .reduce((s, e) => s + e.amount, 0),
    }));
  }, [expenses]);

  const maxValue = Math.max(...monthlySpendingData.map(d => d.value));

  const budgetUsedPercent = Math.min(
    100,
    Math.round((monthlyExpenses / MONTHLY_BUDGET) * 100)
  );

  return (
    <div className="h-[calc(100vh-64px)] px-8 py-6 overflow-y-auto bg-gradient-to-br from-[#050816] to-[#020617]">

      {/* MONTH BAR */}
      <div className="max-w-[1400px] mx-auto mb-6">
        <div className="rounded-2xl bg-[#020617] border border-white/10 px-6 py-3">
          <div className="flex gap-3 justify-center text-xs">
            {months.map((m, i) => (
              <button
                key={m}
                onClick={() => setActiveMonth(i)}
                className={`px-4 py-1.5 rounded-full ${
                  activeMonth === i
                    ? "bg-indigo-600 text-white"
                    : "text-gray-400 hover:bg-indigo-600/20"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CARD */}
      <div className="max-w-[1400px] mx-auto rounded-[28px] bg-[#0B1020]/80 border border-white/10 p-8">

        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-xl font-semibold">Budgeting</h1>
          <p className="text-sm text-gray-400">Personal Finance Overview</p>
        </div>

        {/* METRICS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Metric title="Income" value={income} color="text-green-400" />
          <Metric title="Expenses" value={monthlyExpenses} color="text-pink-400" />
          <Metric title="Savings" value={savings} color="text-indigo-400" />
        </div>

        {/* PIE + LEGEND */}
        <div className="grid grid-cols-12 gap-8 mb-12">

          {/* PIE */}
          <div className="col-span-12 lg:col-span-4 flex justify-center">
            <div className="relative h-[260px] w-[260px]">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={95}
                    outerRadius={130}
                    paddingAngle={2}
                    isAnimationActive={false}
                  >
                    {categoryData.map((_, i) => (
                      <Cell
                        key={i}
                        fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xs text-gray-400">Budget Used</span>
                <span className="text-4xl font-semibold text-indigo-400">
                  {budgetUsedPercent}%
                </span>
              </div>
            </div>
          </div>

          {/* LEGEND TABLE */}
          <div className="col-span-12 lg:col-span-8">
            <p className="text-xs uppercase tracking-wide text-gray-400 mb-3">
              Spending Breakdown
            </p>

            <div className="rounded-xl border border-white/10 overflow-hidden">
              {categoryData.map((c, i) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between px-4 py-2 text-sm border-b border-white/5 last:border-none"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: CATEGORY_COLORS[i % CATEGORY_COLORS.length] }}
                    />
                    <span className="text-gray-300">{c.name}</span>
                  </div>
                  <span className="text-gray-200">₹{c.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* GRAPH */}
        <div className="rounded-[24px] bg-[#020617] border border-white/10 p-6">
          <p className="text-xs uppercase tracking-wide text-gray-400 mb-4">
            Monthly Spending Trend
          </p>

          <div className="h-[300px]">
            <ResponsiveContainer>
              <AreaChart data={monthlySpendingData}>
                <defs>
                  <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity={0.05} />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#22D3EE"
                  strokeWidth={3}
                  fill="url(#spendGradient)"
                  dot={({ cx, cy, value }) =>
                    value === maxValue ? (
                      <circle cx={cx} cy={cy} r={6} fill="#22D3EE" />
                    ) : null
                  }
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}

function Metric({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-2xl bg-[#020617] border border-white/10 p-6">
      <p className="text-xs uppercase tracking-wide text-gray-400">{title}</p>
      <p className={`text-3xl font-semibold mt-2 ${color}`}>₹{value}</p>
    </div>
  );
}
