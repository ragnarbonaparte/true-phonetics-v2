"use client";

import { useState, useEffect } from "react";
import { useGameStore } from "@/lib/gameStore";
import { getLevelFromXP } from "@/lib/phonemeData";
import { Trophy, Crown, Medal, Star, Flame, RefreshCw } from "lucide-react";

interface LeaderboardUser {
  rank: number;
  userId: string;
  username: string;
  avatar: string;
  xp: number;
  streak: number;
  badges: number;
  isYou?: boolean;
}

// Generate mock leaderboard data with realistic names
function generateMockLeaderboard(yourXP: number, yourUsername: string, yourStreak: number): LeaderboardUser[] {
  const names = [
    { name: "PhonemeKing", avatar: "👑", xpMult: 3.2 },
    { name: "SoundMaster", avatar: "🎵", xpMult: 2.8 },
    { name: "LipSync_Pro", avatar: "💋", xpMult: 2.4 },
    { name: "TongueTop", avatar: "👅", xpMult: 2.1 },
    { name: "VocalLegend", avatar: "🎤", xpMult: 1.9 },
    { name: "PerfectPitch", avatar: "🎯", xpMult: 1.7 },
    { name: "DailyDrill", avatar: "💪", xpMult: 1.5 },
    { name: "SpeechStar", avatar: "⭐", xpMult: 1.3 },
    { name: "PhoneFanatic", avatar: "🔥", xpMult: 1.2 },
    { name: "SoundSeeker", avatar: "🔍", xpMult: 1.1 },
    { name: "AlphaVocal", avatar: "🦁", xpMult: 0.9 },
    { name: "BetaSound", avatar: "🐯", xpMult: 0.8 },
    { name: "GammaPhon", avatar: "🦊", xpMult: 0.7 },
    { name: "DeltaVoice", avatar: "🦋", xpMult: 0.6 },
    { name: "EpsVocal", avatar: "🌟", xpMult: 0.5 },
  ];

  const users: LeaderboardUser[] = names.map((n, i) => ({
    rank: 0,
    userId: `mock_${i}`,
    username: n.name,
    avatar: n.avatar,
    xp: Math.round(yourXP * n.xpMult + Math.random() * 50),
    streak: Math.floor(Math.random() * 30),
    badges: Math.floor(Math.random() * 10),
  }));

  // Add the current user
  users.push({
    rank: 0,
    userId: "you",
    username: yourUsername || "You",
    avatar: "🎤",
    xp: yourXP,
    streak: yourStreak,
    badges: 0,
    isYou: true,
  });

  // Sort by XP
  users.sort((a, b) => b.xp - a.xp);
  users.forEach((u, i) => (u.rank = i + 1));

  return users;
}

export default function LeaderboardPage() {
  const { totalXP, username, currentStreak, earnedBadges } = useGameStore();
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<"global" | "weekly">("global");

  const yourRank = leaderboard.find((u) => u.isYou)?.rank ?? "--";

  useEffect(() => {
    // Load mock data (would be real Supabase data in production)
    setTimeout(() => {
      const data = generateMockLeaderboard(totalXP, username, currentStreak);
      setLeaderboard(data);
      setLoading(false);
    }, 800);
  }, [totalXP, username, currentStreak, activeFilter]);

  const rankMedal = (rank: number) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `#${rank}`;
  };

  const top3 = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 animate-fade-in">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
            <Trophy size={24} className="text-amber-500" />
            Leaderboard
          </h1>
          <p className="text-gray-500 text-sm mt-1">Top phonetics learners worldwide</p>
        </div>
        <button
          onClick={() => {
            setLoading(true);
            setTimeout(() => {
              setLeaderboard(generateMockLeaderboard(totalXP, username, currentStreak));
              setLoading(false);
            }, 800);
          }}
          className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 transition-colors"
        >
          <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      {/* Your rank card */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-4 text-white shadow-lg mb-6">
        <div className="flex items-center gap-3">
          <div className="text-3xl font-black opacity-90">{yourRank === "--" ? "--" : `#${yourRank}`}</div>
          <div>
            <div className="font-bold">Your Rank</div>
            <div className="text-sm opacity-80">{totalXP} XP total</div>
          </div>
          <div className="ml-auto text-right">
            <div className="flex items-center gap-1">
              <Flame size={16} className="text-orange-300" />
              <span className="font-bold">{currentStreak} day streak</span>
            </div>
            <div className="text-sm opacity-80">{earnedBadges.length} badges</div>
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-5">
        {(["global", "weekly"] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => { setActiveFilter(filter); setLoading(true); }}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all capitalize
              ${activeFilter === filter ? "bg-white shadow text-gray-900" : "text-gray-500"}`}
          >
            {filter === "global" ? "🌍 Global" : "📅 Weekly"}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <div className="text-gray-400 text-sm">Loading rankings...</div>
        </div>
      ) : (
        <>
          {/* Podium - top 3 */}
          {top3.length >= 3 && (
            <div className="flex items-end justify-center gap-3 mb-6 px-4">
              {/* 2nd place */}
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="text-2xl">{top3[1].avatar}</div>
                <div className="text-xs font-bold text-gray-600 text-center truncate w-full">{top3[1].username}</div>
                <div className="text-xs font-semibold text-gray-400">{top3[1].xp} XP</div>
                <div className="w-full h-16 podium-2 rounded-t-xl flex items-center justify-center text-white font-black text-xl">
                  🥈
                </div>
              </div>

              {/* 1st place */}
              <div className="flex flex-col items-center gap-2 flex-1">
                <Crown size={20} className="text-yellow-500" />
                <div className="text-3xl">{top3[0].avatar}</div>
                <div className="text-xs font-bold text-gray-700 text-center truncate w-full">{top3[0].username}</div>
                <div className="text-xs font-semibold text-amber-500">{top3[0].xp} XP</div>
                <div className="w-full h-24 podium-1 rounded-t-xl flex items-center justify-center text-white font-black text-xl">
                  🥇
                </div>
              </div>

              {/* 3rd place */}
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="text-2xl">{top3[2].avatar}</div>
                <div className="text-xs font-bold text-gray-600 text-center truncate w-full">{top3[2].username}</div>
                <div className="text-xs font-semibold text-gray-400">{top3[2].xp} XP</div>
                <div className="w-full h-12 podium-3 rounded-t-xl flex items-center justify-center text-white font-black text-xl">
                  🥉
                </div>
              </div>
            </div>
          )}

          {/* Leaderboard list */}
          <div className="space-y-2">
            {leaderboard.map((user) => {
              const userLevel = getLevelFromXP(user.xp);
              return (
                <div
                  key={user.userId}
                  className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all
                    ${user.isYou
                      ? "border-blue-400 bg-blue-50 shadow-md"
                      : user.rank <= 3
                      ? "border-amber-200 bg-amber-50"
                      : "border-gray-100 bg-white"}`}
                >
                  {/* Rank */}
                  <div className={`w-8 text-center font-black text-lg
                    ${user.rank === 1 ? "text-yellow-500" :
                      user.rank === 2 ? "text-gray-400" :
                      user.rank === 3 ? "text-amber-600" :
                      "text-gray-400 text-base"}`}>
                    {rankMedal(user.rank)}
                  </div>

                  {/* Avatar */}
                  <div className="text-2xl">{user.avatar}</div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-800 truncate">
                        {user.username}
                        {user.isYou && <span className="ml-1 text-blue-500 font-semibold text-sm">(You)</span>}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <span>{userLevel.emoji} Lv.{userLevel.level}</span>
                      {user.streak > 0 && (
                        <span className="flex items-center gap-0.5">
                          🔥 {user.streak}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* XP */}
                  <div className="text-right">
                    <div className="font-black text-gray-700">{user.xp.toLocaleString()}</div>
                    <div className="text-xs text-amber-500">XP</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-6 text-xs text-gray-400">
            Rankings update based on total XP earned
          </div>
        </>
      )}
    </div>
  );
}
