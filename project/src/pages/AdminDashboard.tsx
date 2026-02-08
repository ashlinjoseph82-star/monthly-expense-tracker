import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { Wallet, Users } from "lucide-react";

/* =======================
   TYPES
======================= */
type UserProfile = {
  id: string;
  email: string;
  role: "admin" | "user";
  is_disabled: boolean;
};

type UserExpenseSummary = {
  user_id: string;
  email: string;
  expense_count: number;
  total_spent: number;
};

/* =======================
   COMPONENT
======================= */
export default function AdminDashboard() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [expenseSummary, setExpenseSummary] = useState<UserExpenseSummary[]>([]);
  const [loading, setLoading] = useState(true);

  /* =======================
     LOAD USERS
  ======================= */
  const loadUsers = async () => {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, email, role, is_disabled")
      .order("email");

    if (error) {
      console.error("Load users error:", error);
    } else {
      setUsers(data || []);
    }
  };

  /* =======================
     LOAD ADMIN ANALYTICS (RPC)
  ======================= */
  const loadExpenseSummary = async () => {
    const { data, error } = await supabase.rpc(
      "get_admin_expense_overview"
    );

    if (error) {
      console.error("Admin analytics error:", error);
    } else {
      setExpenseSummary(data || []);
    }
  };

  useEffect(() => {
    Promise.all([loadUsers(), loadExpenseSummary()]).finally(() =>
      setLoading(false)
    );
  }, []);

  /* =======================
     ACTIONS
  ======================= */
  const toggleDisable = async (user: UserProfile) => {
    await supabase
      .from("profiles")
      .update({ is_disabled: !user.is_disabled })
      .eq("id", user.id);

    loadUsers();
  };

  const toggleAdmin = async (user: UserProfile) => {
    await supabase
      .from("profiles")
      .update({ role: user.role === "admin" ? "user" : "admin" })
      .eq("id", user.id);

    loadUsers();
  };

  const deleteUser = async (id: string) => {
    if (!confirm("Delete this user permanently?")) return;

    await supabase.from("profiles").delete().eq("id", id);
    loadUsers();
    loadExpenseSummary();
  };

  /* =======================
     CALCULATIONS
  ======================= */
  const globalTotal = expenseSummary.reduce(
    (sum, u) => sum + Number(u.total_spent),
    0
  );

  const totalExpenses = expenseSummary.reduce(
    (sum, u) => sum + Number(u.expense_count),
    0
  );

  /* =======================
     UI
  ======================= */
  if (loading) return <div className="p-10">Loading admin panel...</div>;

  return (
    <div className="p-8 space-y-10">
      <h1 className="text-3xl font-bold">🛡️ Admin Dashboard</h1>

      {/* =======================
          ANALYTICS
      ======================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl p-6 bg-gradient-to-br from-purple-600 to-purple-700 text-white shadow">
          <div className="flex items-center gap-3 mb-2">
            <Wallet />
            <h2 className="text-lg font-semibold">Total Platform Spending</h2>
          </div>
          <p className="text-3xl font-bold">₹{globalTotal.toFixed(2)}</p>
        </div>

        <div className="rounded-xl p-6 bg-white shadow border">
          <div className="flex items-center gap-3 mb-2">
            <Users />
            <h2 className="text-lg font-semibold">Total Expenses Logged</h2>
          </div>
          <p className="text-3xl font-bold">{totalExpenses}</p>
        </div>
      </div>

      {/* =======================
          USER EXPENSE SUMMARY
      ======================= */}
      <div>
        <h2 className="text-xl font-semibold mb-4">
          📊 User Expense Overview
        </h2>

        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Expenses</th>
              <th className="p-2 border">Total Spent (₹)</th>
            </tr>
          </thead>
          <tbody>
            {expenseSummary.map((u) => (
              <tr key={u.user_id} className="border-t">
                <td className="p-2 border">{u.email}</td>
                <td className="p-2 border">{u.expense_count}</td>
                <td className="p-2 border">
                  ₹{Number(u.total_spent).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* =======================
          USER MANAGEMENT
      ======================= */}
      <div>
        <h2 className="text-xl font-semibold mb-4">
          👥 User Management
        </h2>

        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Role</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t">
                <td className="p-2 border">{u.email}</td>
                <td className="p-2 border">{u.role}</td>
                <td className="p-2 border">
                  {u.is_disabled ? "Disabled" : "Active"}
                </td>
                <td className="p-2 border space-x-2">
                  <button
                    className="px-2 py-1 bg-yellow-500 text-white rounded"
                    onClick={() => toggleDisable(u)}
                  >
                    {u.is_disabled ? "Enable" : "Disable"}
                  </button>

                  <button
                    className="px-2 py-1 bg-blue-600 text-white rounded"
                    onClick={() => toggleAdmin(u)}
                  >
                    {u.role === "admin" ? "Demote" : "Promote"}
                  </button>

                  <button
                    className="px-2 py-1 bg-red-600 text-white rounded"
                    onClick={() => deleteUser(u.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
