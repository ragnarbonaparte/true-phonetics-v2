"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useGameStore } from "@/lib/gameStore";
import { getLevelFromXP, getXPToNextLevel, PHONEMES, BADGES, DAILY_CHALLENGE_SETS } from "@/lib/phonemeData";
import { Flame, Star, BookOpen, Target, Trophy, ChevronRight, Zap, Award } from "lucide-react";
import XPBar from "@/components/XPBar";
import StreakBadge from "@/components/StreakBadge";

export default function HomePage() {
  const {
    username,
    avatarEmoji,
    totalXP,
    currentStreak,
    phonemeProgress,
    earnedBadges,
    totalSessions,
    sessions,
    checkAndUpdateStreak,
    setUsername,
    setAvatar,
  } = useGameStore();

  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingName, setOnboardingName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState("🎤");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    checkAndUpdateStreak();
  }, []);

  useEffect(() => {
    if (mounted && !username) {
      setShowOnboarding(true);
    }
  }, [mounted, username]);

  if (!mounted) return null;

  const level = getLevelFromXP(totalXP);
  const progress = getXPToNextLevel(totalXP);

  // Today's challenge
  const today = new Date();
  const challengeIdx = today.getDate() % DAILY_CHALLENGE_SETS.length;
  const todayChallenge = DAILY_CHALLENGE_SETS[challengeIdx];

  // Recent activity
  const recentSessions = sessions.slice(0, 5);

  // Stats
  const unlockedCount = Object.values(phonemeProgress).filter((p) => p.unlocked).length;
  const masteredCount = Object.values(phonemeProgress).filter((p) => p.mastery >= 80).length;
  const totalPhonemes = PHONEMES.length;

  // Calculate streak days for display
  const streakDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      label: ["S", "M", "T", "W", "T", "F", "S"][d.getDay()],
      date: d.toDateString(),
      isToday: d.toDateString() === new Date().toDateString(),
    };
  });

  const avatarOptions = ["🎤", "🗣️", "🎵", "🦁", "🐯", "🦊", "🐸", "🦋", "🌟", "🔥", "⚡", "🎯"];

  if (showOnboarding) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="w-full max-w-sm animate-slide-up">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🗣️</div>
            <h1 className="text-3xl font-black text-gray-900 mb-2">Welcome to</h1>
            <h2 className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              TruePhonetics v2
            </h2>
            <p className="text-gray-500 mt-3">Master English sounds with daily practice, streaks & real-time feedback!</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Your name</label>
              <input
                type="text"
                placeholder="Enter your name..."
                value={onboardingName}
                onChange={(e) => setOnboardingName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-400 outline-none text-gray-900 font-medium"
                maxLength={20}
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Pick your avatar</label>
              <div className="grid grid-cols-6 gap-2">
                {avatarOptions.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => setSelectedAvatar(emoji)}
                    className={`text-2xl p-2 rounded-xl transition-all ${
                      selectedAvatar === emoji
                        ? "bg-blue-100 border-2 border-blue-400 scale-110"
                        : "border-2 border-transparent hover:bg-gray-50"
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                if (onboardingName.trim()) {
                  setUsername(onboardingName.trim());
                  setAvatar(selectedAvatar);
                  setShowOnboarding(false);
                }
              }}
              disabled={!onboardingName.trim()}
              className="w-full py-4 rounded-xl font-bold text-white text-lg bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg disabled:opacity-40 active:scale-95 transition-transform"
            >
              Let's Start! 🚀
            </button>
          </div>

          <div className="flex justify-center gap-6 mt-6 text-sm text-gray-500">
            <div className="flex items-center gap-1.5">🔥 Streaks</div>
            <div className="flex items-center gap-1.5">⭐ XP & Levels</div>
            <div className="flex items-center gap-1.5">🏆 Badges</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6 animate-fade-in">
      {/* Hero header */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl p-6 text-white shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-lg font-bold opacity-90">
              {getGreeting()}, {username} {avatarEmoji}
            </div>
            <div className="text-sm opacity-70">Ready to practice today?</div>
          </div>
          <StreakBadge size="md" />
        </div>

        {/* XP Progress */}
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 mt-2">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{level.emoji}</span>
            <div>
              <div className="font-bold">{level.name}</div>
              <div className="text-xs opacity-80">Level {level.level}</div>
            </div>
            <div className="ml-auto font-bold text-yellow-300">{totalXP} XP</div>
          </div>
          <div className="h-3 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-yellow-300 rounded-full transition-all duration-1000"
              style={{ width: `${progress.percent}%` }}
            />
          </div>
          <div className="text-xs opacity-70 mt-1 text-right">
            {progress.current}/{progress.needed} XP to Level {level.level + 1}
          </div>
        </div>
      </div>

      {/* Streak calendar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <Flame size={18} className="text-orange-500" />
            {currentStreak} Day Streak
          </h2>
          {currentStreak > 0 && (
            <div className="text-xs text-orange-500 font-semibold bg-orange-50 px-2 py-1 rounded-full">
              🔥 Keep it up!
            </div>
          )}
        </div>
        <div className="flex gap-2">
          {streakDays.map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div className="text-xs text-gray-400 font-medium">{day.label}</div>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm
                  ${day.isToday && currentStreak > 0
                    ? "bg-gradient-to-br from-orange-400 to-red-500 text-white shadow-md"
                    : i >= 7 - currentStreak && currentStreak > 0
                    ? "bg-orange-200 text-orange-700"
                    : day.isToday
                    ? "border-2 border-gray-300 text-gray-400"
                    : "bg-gray-100 text-gray-300"}`}
              >
                {(day.isToday && currentStreak > 0) || (i >= 7 - currentStreak && currentStreak > 0) ? "🔥" : "·"}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-black text-blue-600">{masteredCount}</div>
          <div className="text-xs text-gray-500 mt-0.5">Mastered</div>
          <div className="text-xs text-gray-300">of {totalPhonemes}</div>
        </div>
        <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-black text-purple-600">{totalSessions}</div>
          <div className="text-xs text-gray-500 mt-0.5">Sessions</div>
          <div className="text-xs text-gray-300">completed</div>
        </div>
        <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-black text-amber-500">{earnedBadges.length}</div>
          <div className="text-xs text-gray-500 mt-0.5">Badges</div>
          <div className="text-xs text-gray-300">earned</div>
        </div>
      </div>

      {/* Daily Challenge CTA */}
      <Link
        href="/challenges"
        className="block bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-4 text-white shadow-lg active:scale-95 transition-transform"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🎯</div>
            <div>
              <div className="font-bold text-lg">Today's Challenge</div>
              <div className="text-sm opacity-80">{todayChallenge.title} — +{todayChallenge.xpBonus} XP bonus</div>
            </div>
          </div>
          <ChevronRight size={24} className="opacity-80" />
        </div>
      </Link>

      {/* Continue Learning */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <BookOpen size={18} className="text-blue-500" />
            Continue Learning
          </h2>
          <Link href="/learn" className="text-sm text-blue-500 font-medium hover:text-blue-600">
            See all
          </Link>
        </div>

        {/* Quick access phonemes */}
        <div className="grid grid-cols-4 gap-2">
          {PHONEMES.filter((p) => phonemeProgress[p.id]?.unlocked).slice(0, 8).map((phoneme) => {
            const prog = phonemeProgress[phoneme.id];
            const mastery = prog?.mastery ?? 0;
            return (
              <Link
                key={phoneme.id}
                href={`/practice/${phoneme.id}`}
                className="flex flex-col items-center p-2 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 active:scale-95 transition-all"
              >
                <div className="text-xl font-bold text-gray-800 font-mono">{phoneme.symbol}</div>
                <div className="w-full mt-1.5 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${mastery >= 80 ? "bg-green-500" : mastery >= 40 ? "bg-blue-500" : "bg-gray-400"}`}
                    style={{ width: `${mastery}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>

        <Link
          href="/learn"
          className="mt-3 flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 active:scale-95 transition-all"
        >
          <BookOpen size={16} />
          View Learning Map
        </Link>
      </div>

      {/* Recent badges */}
      {earnedBadges.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-gray-800 flex items-center gap-2">
              <Award size={18} className="text-amber-500" />
              Recent Badges
            </h2>
            <Link href="/progress" className="text-sm text-blue-500 font-medium hover:text-blue-600">
              All badges
            </Link>
          </div>
          <div className="flex gap-2 flex-wrap">
            {earnedBadges.slice(-6).map((badgeId) => {
              const badge = BADGES.find((b) => b.id === badgeId);
              if (!badge) return null;
              return (
                <div
                  key={badgeId}
                  title={badge.name}
                  className="text-2xl p-2 rounded-xl bg-amber-50 border border-amber-100"
                >
                  {badge.emoji}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent activity */}
      {recentSessions.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <Zap size={18} className="text-purple-500" />
            Recent Activity
          </h2>
          <div className="space-y-2">
            {recentSessions.map((session) => {
              const phoneme = PHONEMES.find((p) => p.id === session.phonemeId);
              if (!phoneme) return null;
              return (
                <div key={session.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                  <div className="text-lg font-bold font-mono text-gray-700 w-10 text-center">
                    {phoneme.symbol}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-700">{phoneme.name}</div>
                    <div className="text-xs text-gray-400">
                      {new Date(session.date).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`text-sm font-bold ${session.accuracy >= 80 ? "text-green-500" : session.accuracy >= 50 ? "text-yellow-500" : "text-red-400"}`}>
                      {session.accuracy}%
                    </div>
                    <div className="text-xs text-amber-500 font-semibold">+{session.xpEarned} XP</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
