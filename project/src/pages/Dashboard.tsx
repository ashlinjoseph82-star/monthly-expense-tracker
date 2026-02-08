import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { Wallet, TrendingUp, IndianRupee } from "lucide-react";

import { Expense } from "../types/expense";
import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} from "../utils/expenses";

import DashboardHeader from "../components/DashboardHeader";
import StatCard from "../components/StatCard";
import DashboardCharts from "../components/DashboardCharts";
import RecentTransactions from "../components/RecentTransactions";
import { ExpenseForm } from "../components/ExpenseForm";

export default function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);
  const [selectedMonth, setSelectedMonth] = useState(dayjs().month());
  const [selectedYear, setSelectedYear] = useState(dayjs().year());
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [showForm, setShowForm] =
    useState<"income" | "expense" | null>(null);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    const data = await getExpenses();
    setExpenses(data);
  };

  useEffect(() => {
    const filtered = expenses.filter((e) => {
      const d = dayjs(e.date);
      return d.month() === selectedMonth && d.year() === selectedYear;
    });
    setFilteredExpenses(filtered);
  }, [expenses, selectedMonth, selectedYear]);

  const totalIncome = filteredExpenses
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalSpending = filteredExpenses
    .filter((e) => e.type === "expense")
    .reduce((sum, e) => sum + e.amount, 0);

  const savings = totalIncome - totalSpending;

  const handleSaveExpense = async (expense: Expense) => {
    if (editingExpense) {
      await updateExpense(expense.id, expense);
      setEditingExpense(null);
    } else {
      await addExpense(expense);
    }

    setShowForm(null);
    loadExpenses();
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setShowForm(expense.type);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    await deleteExpense(id);
    loadExpenses();
  };

  return (
    <main
      className="flex-1 p-8 min-h-screen"
      style={{ background: "var(--bg-app)" }}
    >
      <DashboardHeader
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        onMonthChange={(m, y) => {
          setSelectedMonth(m);
          setSelectedYear(y);
        }}
      />

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Income"
          value={`₹${totalIncome.toFixed(2)}`}
          icon={<IndianRupee size={22} />}
          gradient="bg-gradient-to-br from-emerald-500 to-green-600"
        />

        <StatCard
          title="Total Spending"
          value={`₹${totalSpending.toFixed(2)}`}
          icon={<TrendingUp size={22} />}
          gradient="bg-gradient-to-br from-blue-500 to-indigo-600"
        />

        <StatCard
          title="Savings"
          value={`₹${savings.toFixed(2)}`}
          icon={<Wallet size={22} />}
          gradient="bg-gradient-to-br from-purple-500 to-pink-600"
        />
      </div>

      <DashboardCharts expenses={filteredExpenses} />

      {/* ACTION BUTTONS */}
      <div className="flex gap-4 mt-8">
        <button
          onClick={() => {
            setEditingExpense(null);
            setShowForm("income");
          }}
          className="px-5 py-2 rounded-lg text-white"
          style={{ background: "var(--gradient-primary)" }}
        >
          + Add Income
        </button>

        <button
          onClick={() => {
            setEditingExpense(null);
            setShowForm("expense");
          }}
          className="px-5 py-2 rounded-lg text-white"
          style={{ background: "var(--gradient-primary)" }}
        >
          + Add Expense
        </button>
      </div>

      {/* FORM + RECENT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {showForm && (
          <ExpenseForm
            onSubmit={handleSaveExpense}
            editingExpense={editingExpense}
            onCancelEdit={() => {
              setEditingExpense(null);
              setShowForm(null);
            }}
            selectedMonth={selectedMonth}
            selectedYear={selectedYear}
            defaultType={showForm}
          />
        )}

        <RecentTransactions
          expenses={filteredExpenses}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </main>
  );
}
