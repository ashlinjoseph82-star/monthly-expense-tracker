import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { LogOut, Shield, Sun, Moon } from "lucide-react";
import { supabase } from "./lib/supabase";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";

import Dashboard from "./pages/Dashboard";
import Budgeting from "./pages/Budgeting";
import Income from "./pages/Income";
import Expenses from "./pages/Expenses";
import Investment from "./pages/Investment";
import Debts from "./pages/Debts";
import FinGoals from "./pages/FinGoals";

import AppLayout from "./components/AppLayout";
import { getMyProfile } from "./utils/profile";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [isAdmin, setIsAdmin] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await getMyProfile();
        setIsAdmin(profile?.role === "admin");
      } finally {
        setProfileLoading(false);
      }
    };

    if (user) loadProfile();
    else setProfileLoading(false);
  }, [user]);

  if (authLoading || profileLoading) {
    return <div className="p-10">Loading...</div>;
  }

  if (!user) {
    return <Login />;
  }

  if (isAdmin && showAdminPanel) {
    return (
      <div
        className="min-h-screen p-6"
        style={{
          background: "var(--bg-app)",
          color: "var(--text-primary)",
        }}
      >
        <button
          onClick={() => setShowAdminPanel(false)}
          className="mb-6 px-4 py-2 rounded text-white"
          style={{ background: "var(--gradient-primary)" }}
        >
          ← Back to App
        </button>
        <AdminDashboard />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{
        background: "var(--bg-app)",
        color: "var(--text-primary)",
      }}
    >
      {/* TOP BAR */}
      <div
        className="flex justify-between items-center px-6 py-4"
        style={{
          background: "var(--bg-surface)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <h1 className="text-xl font-bold">FinTrack</h1>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded"
            style={{
              background: "var(--bg-input)",
              border: "1px solid var(--border)",
            }}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {isAdmin && (
            <button
              onClick={() => setShowAdminPanel(true)}
              className="flex items-center gap-2 px-4 py-2 rounded text-white"
              style={{ background: "var(--gradient-primary)" }}
            >
              <Shield size={16} />
              Admin
            </button>
          )}

          <button
            onClick={() => supabase.auth.signOut()}
            className="flex items-center gap-2 px-4 py-2 rounded text-white"
            style={{ background: "var(--gradient-primary)" }}
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>

      {/* ROUTES */}
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/budgeting" element={<Budgeting />} />
          <Route path="/income" element={<Income />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/investment" element={<Investment />} />
          <Route path="/debts" element={<Debts />} />
          <Route path="/goals" element={<FinGoals />} />
        </Route>
      </Routes>
    </div>
  );
}
