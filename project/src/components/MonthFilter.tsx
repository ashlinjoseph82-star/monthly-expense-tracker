import dayjs from "dayjs";

interface MonthFilterProps {
  selectedMonth: number;
  selectedYear: number;
  onMonthChange: (month: number, year: number) => void;
}

export const MonthFilter = ({
  selectedMonth,
  selectedYear,
  onMonthChange,
}: MonthFilterProps) => {
  const currentYear = dayjs().year();
  const years = Array.from(
    { length: 5 },
    (_, i) => currentYear - 2 + i
  );

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return (
    <div className="flex gap-4 flex-wrap items-center">
      {/* MONTH */}
      <div>
        <label
          htmlFor="month"
          className="block text-sm font-medium mb-1 text-gray-700 dark:text-white/70"
        >
          Month
        </label>

        <select
          id="month"
          value={selectedMonth}
          onChange={(e) =>
            onMonthChange(parseInt(e.target.value), selectedYear)
          }
          className="
            px-4 py-2 rounded-lg text-sm
            bg-white text-gray-900 border border-gray-300
            focus:ring-2 focus:ring-indigo-500 focus:outline-none

            dark:bg-[#0F1730]
            dark:text-gray-100
            dark:border-white/10
          "
        >
          {months.map((month, index) => (
            <option key={index} value={index}>
              {month}
            </option>
          ))}
        </select>
      </div>

      {/* YEAR */}
      <div>
        <label
          htmlFor="year"
          className="block text-sm font-medium mb-1 text-gray-700 dark:text-white/70"
        >
          Year
        </label>

        <select
          id="year"
          value={selectedYear}
          onChange={(e) =>
            onMonthChange(selectedMonth, parseInt(e.target.value))
          }
          className="
            px-4 py-2 rounded-lg text-sm
            bg-white text-gray-900 border border-gray-300
            focus:ring-2 focus:ring-indigo-500 focus:outline-none

            dark:bg-[#0F1730]
            dark:text-gray-100
            dark:border-white/10
          "
        >
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
