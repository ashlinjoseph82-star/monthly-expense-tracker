import { useState } from "react";
import { Expense } from "../types/expense";
import { ExpenseForm } from "./ExpenseForm";

interface Props {
  onAdd: (expense: Expense) => Promise<void>;
  selectedMonth: number;
  selectedYear: number;
}

export default function AddTransactionCard({
  onAdd,
  selectedMonth,
  selectedYear,
}: Props) {
  const [type, setType] = useState<"income" | "expense">("expense");

  return (
    <div className="bg-[#111827] rounded-2xl p-6 border border-white/10">
      <h3 className="text-lg font-semibold text-white mb-4">
        Add New Transaction
      </h3>

      {/* TYPE TOGGLE */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setType("expense")}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition
            ${
              type === "expense"
                ? "bg-blue-600 text-white"
                : "bg-white/10 text-white/70 hover:bg-white/20"
            }`}
        >
          Expense
        </button>

        <button
          onClick={() => setType("income")}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition
            ${
              type === "income"
                ? "bg-green-600 text-white"
                : "bg-white/10 text-white/70 hover:bg-white/20"
            }`}
        >
          Income
        </button>
      </div>

      <ExpenseForm
        onSubmit={onAdd}
        editingExpense={null}
        onCancelEdit={() => {}}
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        defaultType={type}
      />
    </div>
  );
}
