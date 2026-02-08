export default function Debts() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Debts</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage loans and EMIs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Debt", value: "₹3,20,000" },
          { label: "Monthly EMI", value: "₹18,000" },
          { label: "Active Loans", value: "2" },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className="text-xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
