export default function FinGoals() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Financial Goals</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Track progress towards your goals.
        </p>
      </div>

      <div className="glass-card space-y-4">
        {[
          { name: "Emergency Fund", progress: "60%" },
          { name: "Vacation", progress: "40%" },
          { name: "New Laptop", progress: "75%" },
        ].map((g) => (
          <div key={g.name}>
            <p className="font-medium">{g.name}</p>
            <div className="h-2 bg-gray-200 dark:bg-white/10 rounded">
              <div
                className="h-2 bg-indigo-600 rounded"
                style={{ width: g.progress }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
