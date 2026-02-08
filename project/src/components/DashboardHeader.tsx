import { ChevronLeft, ChevronRight } from "lucide-react";

interface DashboardHeaderProps {
  selectedMonth: number;
  selectedYear: number;
  onMonthChange: (month: number, year: number) => void;
}

const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
];

export default function DashboardHeader({
  selectedMonth,
  selectedYear,
  onMonthChange,
}: DashboardHeaderProps) {
  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      onMonthChange(11, selectedYear - 1);
    } else {
      onMonthChange(selectedMonth - 1, selectedYear);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      onMonthChange(0, selectedYear + 1);
    } else {
      onMonthChange(selectedMonth + 1, selectedYear);
    }
  };

  return (
    <div className="flex flex-col gap-4 mb-8">
      {/* TITLE */}
      <div>
        <h1
          className="text-2xl font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          Dashboard
        </h1>
        <p
          className="text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          {MONTHS[selectedMonth]} {selectedYear}
        </p>
      </div>

      {/* MONTH SWITCHER */}
      <div className="flex items-center gap-3">
        {/* PREV */}
        <button
          onClick={handlePrevMonth}
          className="p-2 rounded-lg transition"
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border)",
            color: "var(--text-primary)",
          }}
        >
          <ChevronLeft size={18} />
        </button>

        {/* MONTH PILLS */}
        <div className="flex gap-2 overflow-x-auto">
          {MONTHS.map((month, index) => {
            const isActive = index === selectedMonth;

            return (
              <button
                key={month}
                onClick={() =>
                  onMonthChange(index, selectedYear)
                }
                className="px-4 py-1.5 rounded-full text-sm font-medium transition"
                style={
                  isActive
                    ? {
                        background: "var(--gradient-primary)",
                        color: "#ffffff",
                        boxShadow:
                          "0 6px 16px rgba(99,102,241,0.35)",
                      }
                    : {
                        background: "var(--bg-surface)",
                        color: "var(--text-secondary)",
                        border: "1px solid var(--border)",
                      }
                }
              >
                {month}
              </button>
            );
          })}
        </div>

        {/* NEXT */}
        <button
          onClick={handleNextMonth}
          className="p-2 rounded-lg transition"
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border)",
            color: "var(--text-primary)",
          }}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
