import { supabase } from "../lib/supabase";
import { Expense } from "../types/expense";

/* =========================
   GET all expenses (USER ONLY)
========================= */
export async function getExpenses(): Promise<Expense[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase
    .from("expenses")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: false });

  if (error) {
    console.error("GET EXPENSES ERROR 👉", error);
    throw error;
  }

  return data as Expense[];
}

/* =========================
   ADD expense / income
========================= */
export async function addExpense(expense: Expense): Promise<void> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const payload = {
    user_id: user.id,
    amount: expense.amount,
    category: expense.category,
    description: expense.description,
    date: expense.date,
    payment_mode: expense.paymentMode ?? null, // ✅ safe
    type: expense.type, // income | expense
  };

  const { error } = await supabase.from("expenses").insert(payload);

  if (error) {
    console.error("ADD EXPENSE ERROR 👉", error, payload);
    throw error;
  }
}

/* =========================
   UPDATE expense / income
========================= */
export async function updateExpense(
  id: string,
  expense: Expense
): Promise<void> {
  const payload = {
    amount: expense.amount,
    category: expense.category,
    description: expense.description,
    date: expense.date,
    payment_mode: expense.paymentMode ?? null,
    type: expense.type,
  };

  const { error } = await supabase
    .from("expenses")
    .update(payload)
    .eq("id", id);

  if (error) {
    console.error("UPDATE EXPENSE ERROR 👉", error, payload);
    throw error;
  }
}

/* =========================
   DELETE expense / income
========================= */
export async function deleteExpense(id: string): Promise<void> {
  const { error } = await supabase
    .from("expenses")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("DELETE EXPENSE ERROR 👉", error);
    throw error;
  }
}
