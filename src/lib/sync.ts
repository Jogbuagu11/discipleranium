import { supabase } from "./supabase";
import type { GameState } from "./store";

/**
 * Load game progress from the cloud. Returns the saved GameState or null.
 */
export async function loadCloudProgress(userId: string): Promise<GameState | null> {
  const { data, error } = await supabase
    .from("game_progress")
    .select("state, updated_at")
    .eq("user_id", userId)
    .maybeSingle();

  if (error || !data?.state) return null;
  return data.state as GameState;
}

/**
 * Upsert game progress to the cloud.
 * Stores the full state as JSONB plus denormalized xp/streak/last_active for queries.
 */
export async function saveCloudProgress(userId: string, state: GameState): Promise<void> {
  const { error } = await supabase.from("game_progress").upsert(
    {
      user_id: userId,
      state,
      xp: state.xp,
      streak: state.streak,
      last_active: state.lastActive ?? new Date().toISOString().slice(0, 10),
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );

  if (error) {
    console.warn("[sync] saveCloudProgress failed:", error.message);
  }
}

/**
 * Sync profile display_name, avatar, and color to the profiles table.
 */
export async function syncProfile(userId: string, state: GameState): Promise<void> {
  const { error } = await supabase.from("profiles").upsert(
    {
      id: userId,
      display_name: state.name,
      avatar: state.avatar,
      color: state.color,
    },
    { onConflict: "id" },
  );

  if (error) {
    console.warn("[sync] syncProfile failed:", error.message);
  }
}
