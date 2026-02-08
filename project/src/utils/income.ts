import { supabase } from "../lib/supabase";

export async function getIncome(month: number, year: number) {
  const { data } = await supabase
    .from("incomes")
    .select("amount")
    .eq("month", month)
    .eq("year", year)
    .single();

  return data?.amount ?? 0;
}

export async function upsertIncome(
  month: number,
  year: number,
  amount: number
) {
  const user = (await supabase.auth.getUser()).data.user;

  if (!user) return;

  await supabase.from("incomes").upsert({
    user_id: user.id,
    month,
    year,
    amount,
  });
}
