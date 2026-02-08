import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <div
      className="flex min-h-screen"
      style={{
        background: "var(--bg-app)",
        color: "var(--text-primary)",
      }}
    >
      {/* SIDEBAR */}
      <Sidebar />

      {/* RIGHT SIDE */}
      <div className="flex-1 flex flex-col">
        {/* TOP BAR (inside layout) */}
        <header
          className="h-16 flex items-center px-6 sticky top-0 z-50"
          style={{
            background: "var(--bg-surface)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <h1 className="text-lg font-semibold">
            Dashboard
          </h1>
        </header>

        {/* PAGE CONTENT */}
        <main
          className="flex-1 overflow-y-auto p-6"
          style={{
            background: "var(--bg-app)",
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
