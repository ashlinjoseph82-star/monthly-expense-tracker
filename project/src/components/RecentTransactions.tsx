import dayjs from "dayjs";
import { ArrowDownLeft, ArrowUpRight, Trash2 } from "lucide-react";
import { Expense } from "../types/expense";

interface RecentTransactionsProps {
  expenses: Expense[];
  onEdit?: (expense: Expense) => void;
  onDelete?: (id: string) => void;
}

export default function RecentTransactions({
  expenses,
  onEdit,
  onDelete,
}: RecentTransactionsProps) {
  const sorted = [...expenses].sort(
    (a, b) => dayjs(b.date).valueOf() - dayjs(a.date).valueOf()
  );

  return (
    <div
      className="rounded-2xl p-6 shadow-xl"
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        color: "var(--text-primary)",
      }}
    >
      <h3 className="text-lg font-semibold mb-4">
        Transactions This Month
      </h3>

      {sorted.length === 0 ? (
        <p
          className="text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          No transactions for this month
        </p>
      ) : (
        <ul className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
          {sorted.map((tx) => {
            const isIncome = tx.type === "income";

            return (
              <li
                key={tx.id}
                className="flex items-center justify-between group"
              >
                {/* LEFT */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center"
                    style={{
                      background: isIncome
                        ? "rgba(16,185,129,0.15)"
                        : "rgba(244,63,94,0.15)",
                      color: isIncome
                        ? "rgb(16,185,129)"
                        : "rgb(244,63,94)",
                    }}
                  >
                    {isIncome ? (
                      <ArrowDownLeft size={18} />
                    ) : (
                      <ArrowUpRight size={18} />
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      {tx.description}
                    </p>
                    <p
                      className="text-xs"
                      style={{
                        color: "var(--text-secondary)",
                      }}
                    >
                      {dayjs(tx.date).format("DD MMM YYYY")} •{" "}
                      {tx.category}
                    </p>
                  </div>
                </div>

                {/* RIGHT */}
                <div className="flex items-center gap-4">
                  <span
                    className="text-sm font-semibold"
                    style={{
                      color: isIncome
                        ? "rgb(16,185,129)"
                        : "rgb(244,63,94)",
                    }}
                  >
                    {isIncome ? "+" : "-"}₹
                    {tx.amount.toFixed(2)}
                  </span>

                  {onEdit && (
                    <button
                      onClick={() => onEdit(tx)}
                      className="text-xs transition"
                      style={{
                        color: "var(--text-secondary)",
                      }}
                    >
                      Edit
                    </button>
                  )}

                  {onDelete && (
                    <button
                      onClick={() => {
                        if (confirm("Delete this transaction?")) {
                          onDelete(tx.id);
                        }
                      }}
                      className="transition"
                      style={{
                        color: "rgb(244,63,94)",
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
