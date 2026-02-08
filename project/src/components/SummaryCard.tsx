interface SummaryCardProps {
  title: string;
  value: string;
  icon?: React.ReactNode;
  className?: string;
}

export const SummaryCard = ({
  title,
  value,
  icon,
  className = "",
}: SummaryCardProps) => {
  return (
    <div
      className={`rounded-2xl p-6 shadow-md ${className}`}
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        color: "var(--text-primary)",
      }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p
            className="text-sm font-medium"
            style={{ color: "var(--text-secondary)" }}
          >
            {title}
          </p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>

        {icon && (
          <div
            className="p-3 rounded-xl"
            style={{
              background: "rgba(99,102,241,0.1)",
              color: "rgb(99,102,241)",
            }}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};
