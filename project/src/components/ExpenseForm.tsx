import { useState, useEffect, useMemo } from "react";
import dayjs from "dayjs";
import { v4 as uuidv4 } from "uuid";
import { Expense, CATEGORIES, PAYMENT_MODES } from "../types/expense";
import { PlusCircle, Edit2 } from "lucide-react";

interface ExpenseFormProps {
  onSubmit: (expense: Expense) => void;
  editingExpense: Expense | null;
  onCancelEdit: () => void;
  selectedMonth: number;
  selectedYear: number;
  defaultType?: "income" | "expense";
}

export const ExpenseForm = ({
  onSubmit,
  editingExpense,
  onCancelEdit,
  selectedMonth,
  selectedYear,
  defaultType,
}: ExpenseFormProps) => {
  /* =======================
     SAFE DEFAULT DATE
  ======================= */
  const defaultDate = useMemo(() => {
    return dayjs()
      .year(selectedYear)
      .month(selectedMonth)
      .date(1)
      .format("YYYY-MM-DD");
  }, [selectedMonth, selectedYear]);

  const [formData, setFormData] = useState({
    date: defaultDate,
    description: "",
    category: CATEGORIES[0],
    amount: "",
    paymentMode: PAYMENT_MODES[0],
    type: defaultType ?? ("expense" as "expense" | "income"),
  });

  /* =======================
     PREFILL / RESET
  ======================= */
  useEffect(() => {
    if (editingExpense) {
      setFormData({
        date: dayjs(editingExpense.date).format("YYYY-MM-DD"),
        description: editingExpense.description,
        category: editingExpense.category ?? CATEGORIES[0],
        amount: editingExpense.amount.toString(),
        paymentMode: editingExpense.paymentMode ?? PAYMENT_MODES[0],
        type: editingExpense.type,
      });
    } else {
      setFormData({
        date: defaultDate,
        description: "",
        category: CATEGORIES[0],
        amount: "",
        paymentMode: PAYMENT_MODES[0],
        type: defaultType ?? "expense",
      });
    }
  }, [editingExpense, defaultDate, defaultType]);

  /* =======================
     SUBMIT
  ======================= */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const expense: Expense = {
      id: editingExpense?.id || uuidv4(),
      date: dayjs(formData.date).toISOString(),
      description: formData.description.trim(),
      category: formData.category,
      amount: Number(formData.amount),
      paymentMode: formData.paymentMode,
      type: formData.type,
    };

    onSubmit(expense);
    onCancelEdit();
  };

  /* =======================
     UI
  ======================= */
  return (
    <div
      className="rounded-2xl p-6 backdrop-blur-xl shadow-xl"
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        color: "var(--text-primary)",
      }}
    >
      <div className="flex items-center gap-2 mb-6">
        {editingExpense ? (
          <Edit2 className="w-6 h-6 text-[var(--accent-blue)]" />
        ) : (
          <PlusCircle className="w-6 h-6 text-[var(--accent-blue)]" />
        )}
        <h2 className="text-xl font-bold">
          {editingExpense ? "Edit Entry" : "Add Entry"}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* TYPE */}
        <div>
          <label className="block text-sm mb-1 opacity-70">Type</label>
          <select
            value={formData.type}
            onChange={(e) =>
              setFormData({
                ...formData,
                type: e.target.value as "income" | "expense",
              })
            }
            className="w-full px-4 py-2 rounded-lg border outline-none"
            style={{
              background: "var(--bg-input)",
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        {/* DATE + CATEGORY */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1 opacity-70">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  date: e.target.value,
                })
              }
              className="w-full px-4 py-2 rounded-lg border outline-none"
              style={{
                background: "var(--bg-input)",
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            />
          </div>

          <div>
            <label className="block text-sm mb-1 opacity-70">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  category: e.target.value,
                })
              }
              className="w-full px-4 py-2 rounded-lg border outline-none"
              style={{
                background: "var(--bg-input)",
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div>
          <label className="block text-sm mb-1 opacity-70">
            Description
          </label>
          <input
            type="text"
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
            className="w-full px-4 py-2 rounded-lg border outline-none"
            style={{
              background: "var(--bg-input)",
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
          />
        </div>

        {/* AMOUNT + PAYMENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1 opacity-70">
              Amount (₹)
            </label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  amount: e.target.value,
                })
              }
              className="w-full px-4 py-2 rounded-lg border outline-none"
              style={{
                background: "var(--bg-input)",
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            />
          </div>

          <div>
            <label className="block text-sm mb-1 opacity-70">
              Payment Mode
            </label>
            <select
              value={formData.paymentMode}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  paymentMode: e.target.value,
                })
              }
              className="w-full px-4 py-2 rounded-lg border outline-none"
              style={{
                background: "var(--bg-input)",
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            >
              {PAYMENT_MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-2 rounded-lg font-medium transition text-white"
          style={{
            background: "var(--gradient-primary)",
          }}
        >
          {editingExpense ? "Update" : "Save"}
        </button>
      </form>
    </div>
  );
};
