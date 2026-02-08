import { Expense } from "../types/expense";
import Analytics from "./Analytics";

interface DashboardChartsProps {
  expenses: Expense[];
}

export default function DashboardCharts({
  expenses,
}: DashboardChartsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
      <div className="glass-card">
        <h3 className="text-lg font-semibold mb-4">
          Spending Categories
        </h3>
        <div className="h-[300px]">
          <Analytics
            expenses={expenses.filter(
              (e) => e.type === "expense"
            )}
            variant="donut"
          />
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-lg font-semibold mb-4">
          Monthly Spending Trend
        </h3>
        <div className="h-[300px]">
          <Analytics
            expenses={expenses.filter(
              (e) => e.type === "expense"
            )}
            variant="line"
          />
        </div>
      </div>
    </div>
  );
}
