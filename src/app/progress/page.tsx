"use client";

import { useState } from "react";
import { useGameStore } from "@/lib/gameStore";
import { PHONEMES, BADGES, getLevelFromXP, getXPToNextLevel, LEVELS } from "@/lib/phonemeData";
import type { BadgeId } from "@/lib/phonemeData";
import { TrendingUp, Award, BarChart2, Clock, Star, CheckCircle } from "lucide-react";

export default function ProgressPage() {
  const {
    totalXP,
    currentStreak,
    longestStreak,
    phonemeProgress,
    earnedBadges,
    totalSessions,
    sessions,
    username,
    avatarEmoji,
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<"overview" | "badges" | "history">("overview");

  const level = getLevelFromXP(totalXP);
  const progress = getXPToNextLevel(totalXP);

  // Phoneme stats
  const masteredCount = Object.values(phonemeProgress).filter((p) => p.mastery >= 80).length;
  const practiceCount = Object.values(phonemeProgress).filter((p) => p.practiceCount > 0).length;
  const totalPhonemes = PHONEMES.length;

  // Category progress
  const categories = ["stops", "fricatives", "nasals", "approximants", "affricates"];
  const categoryStats = categories.map((cat) => {
    const catPhonemes = PHONEMES.filter((p) => p.category === cat);
    const mastered = catPhonemes.filter((p) => (phonemeProgress[p.id]?.mastery ?? 0) >= 80).length;
    return { cat, total: catPhonemes.length, mastered };
  });

  // Accuracy history (last 20 sessions)
  const recentSessions = sessions.slice(0, 20);
  const avgAccuracy = recentSessions.length > 0
    ? Math.round(recentSessions.reduce((sum, s) => sum + s.accuracy, 0) / recentSessions.length)
    : 0;

  // Best phonemes
  const bestPhonemes = PHONEMES
    .filter((p) => phonemeProgress[p.id]?.mastery > 0)
    .sort((a, b) => (phonemeProgress[b.id]?.mastery ?? 0) - (phonemeProgress[a.id]?.mastery ?? 0))
    .slice(0, 5);

  const rarityColors: Record<string, string> = {
    common: "border-gray-200 bg-gray-50",
    rare: "border-blue-200 bg-blue-50",
    epic: "border-purple-200 bg-purple-50",
    legendary: "border-yellow-300 bg-yellow-50",
  };

  const rarityLabelColors: Record<string, string> = {
    common: "text-gray-500",
    rare: "text-blue-600",
    epic: "text-purple-600",
    legendary: "text-yellow-600",
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
          <TrendingUp size={24} className="text-purple-500" />
          Your Progress
        </h1>
        <p className="text-gray-500 text-sm mt-1">Track your phonetics journey</p>
      </div>

      {/* Profile card */}
      <div className={`bg-gradient-to-br ${level.color} rounded-3xl p-5 text-white shadow-xl mb-6`}>
        <div className="flex items-center gap-4 mb-4">
          <div className="text-5xl">{avatarEmoji}</div>
          <div>
            <div className="text-xl font-black">{username || "Learner"}</div>
            <div className="opacity-80">{level.emoji} {level.name} · Level {level.level}</div>
          </div>
          <div className="ml-auto text-right">
            <div className="text-3xl font-black">{totalXP}</div>
            <div className="text-sm opacity-80">Total XP</div>
          </div>
        </div>

        {/* XP bar */}
        <div className="bg-white/20 rounded-full h-3 overflow-hidden mb-1">
          <div
            className="h-full bg-white rounded-full transition-all duration-1000"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
        <div className="text-xs opacity-70">
          {progress.current}/{progress.needed} XP to Level {level.level + 1}
        </div>

        {/* All levels */}
        <div className="flex gap-1 mt-3">
          {LEVELS.map((l) => (
            <div
              key={l.level}
              className={`flex-1 h-1 rounded-full transition-all ${l.level <= level.level ? "bg-white" : "bg-white/30"}`}
            />
          ))}
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 text-orange-500 mb-1">
            <span className="text-xl">🔥</span>
            <span className="text-sm font-semibold">Current Streak</span>
          </div>
          <div className="text-3xl font-black text-gray-900">{currentStreak} days</div>
          <div className="text-xs text-gray-400 mt-1">Best: {longestStreak} days</div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 text-blue-500 mb-1">
            <BarChart2 size={18} />
            <span className="text-sm font-semibold">Sessions</span>
          </div>
          <div className="text-3xl font-black text-gray-900">{totalSessions}</div>
          <div className="text-xs text-gray-400 mt-1">Avg. accuracy: {avgAccuracy}%</div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 text-green-500 mb-1">
            <CheckCircle size={18} />
            <span className="text-sm font-semibold">Mastered</span>
          </div>
          <div className="text-3xl font-black text-gray-900">{masteredCount}</div>
          <div className="text-xs text-gray-400 mt-1">of {totalPhonemes} sounds</div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 text-amber-500 mb-1">
            <Award size={18} />
            <span className="text-sm font-semibold">Badges</span>
          </div>
          <div className="text-3xl font-black text-gray-900">{earnedBadges.length}</div>
          <div className="text-xs text-gray-400 mt-1">of {BADGES.length} total</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-4">
        {(["overview", "badges", "history"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all capitalize
              ${activeTab === tab ? "bg-white shadow text-gray-900" : "text-gray-500"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview tab */}
      {activeTab === "overview" && (
        <div className="space-y-4">
          {/* Category breakdown */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-700 mb-3">Progress by Category</h3>
            <div className="space-y-3">
              {categoryStats.map(({ cat, total, mastered }) => {
                const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
                const catEmoji: Record<string, string> = {
                  stops: "💥", fricatives: "🌬️", nasals: "👃",
                  approximants: "〰️", affricates: "⚡",
                };
                return (
                  <div key={cat}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-600 capitalize flex items-center gap-1">
                        {catEmoji[cat]} {cat}
                      </span>
                      <span className="text-sm text-gray-400">{mastered}/{total}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          pct >= 100 ? "bg-green-500" : pct >= 50 ? "bg-blue-500" : "bg-gray-400"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Best phonemes */}
          {bestPhonemes.length > 0 && (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-700 mb-3">Your Best Sounds</h3>
              <div className="space-y-2">
                {bestPhonemes.map((phoneme, i) => {
                  const prog = phonemeProgress[phoneme.id];
                  const mastery = prog?.mastery ?? 0;
                  return (
                    <div key={phoneme.id} className="flex items-center gap-3">
                      <div className="w-6 text-center text-sm text-gray-400 font-bold">#{i + 1}</div>
                      <div className="text-lg font-bold font-mono text-gray-800 w-10 text-center">{phoneme.symbol}</div>
                      <div className="flex-1">
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                            style={{ width: `${mastery}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-sm font-bold text-purple-600 w-10 text-right">{mastery}%</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Sound map */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-700 mb-3">All Sounds Map</h3>
            <div className="grid grid-cols-5 gap-1.5">
              {PHONEMES.map((phoneme) => {
                const prog = phonemeProgress[phoneme.id];
                const mastery = prog?.mastery ?? 0;
                const unlocked = prog?.unlocked ?? false;
                return (
                  <div
                    key={phoneme.id}
                    title={`${phoneme.name}: ${mastery}% mastery`}
                    className={`aspect-square rounded-lg flex items-center justify-center text-xs font-bold font-mono transition-all
                      ${!unlocked ? "bg-gray-100 text-gray-300" :
                        mastery >= 80 ? "bg-green-100 text-green-700 ring-2 ring-green-400" :
                        mastery >= 50 ? "bg-blue-100 text-blue-700" :
                        mastery >= 20 ? "bg-yellow-100 text-yellow-700" :
                        "bg-gray-100 text-gray-500"}`}
                  >
                    {phoneme.ipaSymbol}
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-green-100 ring-1 ring-green-400" /> Mastered</div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-blue-100" /> Good</div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-gray-100" /> Locked</div>
            </div>
          </div>
        </div>
      )}

      {/* Badges tab */}
      {activeTab === "badges" && (
        <div className="space-y-3">
          {BADGES.map((badge) => {
            const earned = earnedBadges.includes(badge.id as BadgeId);
            return (
              <div
                key={badge.id}
                className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all
                  ${earned ? rarityColors[badge.rarity] : "border-gray-100 bg-gray-50 opacity-50"}`}
              >
                <div className={`text-3xl ${!earned ? "grayscale" : ""}`}>{badge.emoji}</div>
                <div className="flex-1">
                  <div className="font-bold text-gray-800">{badge.name}</div>
                  <div className="text-sm text-gray-500">{badge.description}</div>
                </div>
                <div>
                  {earned ? (
                    <div className={`text-xs font-bold uppercase ${rarityLabelColors[badge.rarity]}`}>
                      {badge.rarity}
                    </div>
                  ) : (
                    <div className="text-xs text-gray-400">Locked</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* History tab */}
      {activeTab === "history" && (
        <div>
          {sessions.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <div className="text-4xl mb-3">📊</div>
              <div className="font-medium">No sessions yet</div>
              <div className="text-sm mt-1">Start practicing to see your history</div>
            </div>
          ) : (
            <div className="space-y-2">
              {sessions.slice(0, 50).map((session) => {
                const phoneme = PHONEMES.find((p) => p.id === session.phonemeId);
                return (
                  <div
                    key={session.id}
                    className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm border border-gray-100"
                  >
                    <div className="text-lg font-bold font-mono text-gray-700 w-10 text-center">
                      {phoneme?.symbol || "?"}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-gray-700">{phoneme?.name || session.phonemeId}</div>
                      <div className="text-xs text-gray-400">
                        {new Date(session.date).toLocaleString()} · {session.duration}s
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-bold ${
                        session.accuracy >= 80 ? "text-green-500" :
                        session.accuracy >= 50 ? "text-yellow-500" : "text-red-400"
                      }`}>
                        {session.accuracy}%
                      </div>
                      <div className="text-xs text-amber-500 font-semibold">+{session.xpEarned} XP</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
