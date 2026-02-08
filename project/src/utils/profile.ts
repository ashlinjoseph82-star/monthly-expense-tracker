import { supabase } from "../lib/supabase";

export type Profile = {
  id: string;
  email: string;
  role: "admin" | "user";
};

export const getMyProfile = async (): Promise<Profile | null> => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("id, email, role")
    .eq("id", user.id)
    .single();

  if (error) throw error;
  return data as Profile;
};

export default getMyProfile;
