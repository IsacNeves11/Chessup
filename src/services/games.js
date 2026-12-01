import { supabase } from "../lib/supabase.js";

export async function saveGame(game) {
  if (!supabase) {
    throw new Error("O Supabase não está configurado.");
  }

  const { data, error } = await supabase
    .from("games")
    .insert(game)
    .select("id")
    .single();

  if (error) throw error;
  return data;
}

export async function getMyGames(userId) {
  if (!supabase) {
    throw new Error("O Supabase não está configurado.");
  }

  const { data, error } = await supabase
    .from("games")
    .select("id, opponent_type, time_control, result, termination, move_count, duration_seconds, finished_at, pgn")
    .eq("user_id", userId)
    .order("finished_at", { ascending: false })
    .limit(50);

  if (error) throw error;
  return data ?? [];
}
