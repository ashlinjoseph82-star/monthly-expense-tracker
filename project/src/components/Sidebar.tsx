import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  PieChart,
  TrendingUp,
  Wallet,
  CreditCard,
  Target,
} from "lucide-react";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/budgeting", label: "Budgeting", icon: PieChart },
  { to: "/income", label: "Income", icon: TrendingUp },
  { to: "/expenses", label: "Expenses", icon: Wallet },
  { to: "/investment", label: "Investment", icon: CreditCard },
  { to: "/debts", label: "Debts", icon: CreditCard },
  { to: "/goals", label: "Fin Goals", icon: Target },
];

export default function Sidebar() {
  return (
    <aside
      className="w-64 min-h-screen px-4 py-4 flex flex-col shadow-xl"
      style={{
        background: "var(--bg-surface)",
        borderRight: "1px solid var(--border)",
        color: "var(--text-primary)",
      }}
    >
      {/* BRAND */}
      <h1 className="text-xl font-bold mb-6">FinTrack</h1>

      {/* NAV */}
      <nav className="flex flex-col gap-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `
              flex items-center gap-3 px-4 py-2 rounded-xl transition
              ${
                isActive
                  ? "text-white"
                  : "hover:bg-indigo-50"
              }
            `
            }
            style={({ isActive }) =>
              isActive
                ? {
                    background: "var(--gradient-primary)",
                    boxShadow:
                      "0 8px 20px rgba(99,102,241,0.35)",
                  }
                : {
                    color: "var(--text-secondary)",
                  }
            }
          >
            <Icon size={18} />
            <span className="font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
