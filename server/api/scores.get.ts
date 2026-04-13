// @ts-nocheck
import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const { data, error } = await client
    .from("players")
    .select("*")
    .order("best_wpm", { ascending: false })
    .limit(10);

  return { data, error };
});
