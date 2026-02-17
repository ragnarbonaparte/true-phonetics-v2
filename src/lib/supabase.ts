import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export const isSupabaseEnabled = !!(supabaseUrl && supabaseAnonKey);

// Sync local progress to Supabase
export async function syncToSupabase(userId: string, data: {
  username: string;
  totalXP: number;
  currentStreak: number;
  longestStreak: number;
  totalSessions: number;
  earnedBadges: string[];
}) {
  if (!supabase) return;
  
  try {
    await supabase.from("user_progress").upsert({
      user_id: userId,
      username: data.username,
      total_xp: data.totalXP,
      current_streak: data.currentStreak,
      longest_streak: data.longestStreak,
      total_sessions: data.totalSessions,
      earned_badges: data.earnedBadges,
      updated_at: new Date().toISOString(),
    });
  } catch (e) {
    console.error("Supabase sync error:", e);
  }
}

// Get leaderboard
export async function getLeaderboard(limit = 20) {
  if (!supabase) return [];
  
  try {
    const { data, error } = await supabase
      .from("user_progress")
      .select("user_id, username, total_xp, current_streak")
      .order("total_xp", { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data || [];
  } catch (e) {
    console.error("Leaderboard fetch error:", e);
    return [];
  }
}
