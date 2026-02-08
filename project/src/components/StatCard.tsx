import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  gradient: string;
}

export default function StatCard({
  title,
  value,
  icon,
  gradient,
}: StatCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-6 shadow-lg ${gradient}`}
      style={{
        color: "var(--statcard-text)",
      }}
    >
      {/* Glow */}
      <div
        className="absolute inset-0 blur-2xl"
        style={{
          background: "var(--statcard-glow)",
          opacity: "var(--statcard-glow-opacity)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-sm opacity-80">{title}</p>
          <h2 className="text-3xl font-bold mt-2">{value}</h2>
        </div>

        <div
          className="p-3 rounded-xl"
          style={{
            background: "var(--statcard-icon-bg)",
            color: "var(--statcard-icon-text)",
          }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
