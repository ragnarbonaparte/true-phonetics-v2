"use client";

import { useState } from "react";
import Link from "next/link";
import { useGameStore } from "@/lib/gameStore";
import { DAILY_CHALLENGE_SETS, PHONEMES, PHONEME_MAP } from "@/lib/phonemeData";
import { Target, CheckCircle, Clock, Star, Trophy, ChevronRight, Flame } from "lucide-react";

export default function ChallengesPage() {
  const { phonemeProgress, dailyChallenges, completeChallenge, totalXP } = useGameStore();
  const [expandedChallenge, setExpandedChallenge] = useState<string | null>(null);

  const today = new Date();
  const todayStr = today.toDateString();
  
  // Pick today's challenge based on day
  const todayIdx = today.getDate() % DAILY_CHALLENGE_SETS.length;
  const todayChallenge = DAILY_CHALLENGE_SETS[todayIdx];
  const todayRecord = dailyChallenges.find((c) => c.date === todayStr);
  const isTodayCompleted = todayRecord?.completed ?? false;

  // Get all challenges by week
  const completedCount = dailyChallenges.filter((c) => c.completed).length;
  const thisWeekCompleted = dailyChallenges.filter((c) => {
    const date = new Date(c.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return date >= weekAgo && c.completed;
  }).length;

  // Total XP from challenges
  const challengeXP = dailyChallenges.reduce((sum, c) => sum + c.xpEarned, 0);

  // Check if all phonemes in challenge are accessible
  const getChallengeStatus = (challenge: typeof DAILY_CHALLENGE_SETS[0]) => {
    const phonemesUnlocked = challenge.phonemes.every(
      (id) => phonemeProgress[id]?.unlocked
    );
    const phonemesMastered = challenge.phonemes.every(
      (id) => (phonemeProgress[id]?.mastery ?? 0) >= 70
    );
    return { phonemesUnlocked, phonemesMastered };
  };

  const todayStatus = getChallengeStatus(todayChallenge);

  // Weekly streak visualization
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dayStr = d.toDateString();
    const hasChallenge = dailyChallenges.find((c) => c.date === dayStr && c.completed);
    return {
      day: ["S", "M", "T", "W", "T", "F", "S"][d.getDay()],
      isToday: dayStr === todayStr,
      completed: !!hasChallenge,
    };
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
          <Target size={24} className="text-emerald-500" />
          Daily Challenges
        </h1>
        <p className="text-gray-500 text-sm mt-1">Complete daily challenges for bonus XP and build your streak</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-black text-emerald-600">{completedCount}</div>
          <div className="text-xs text-gray-500">Completed</div>
        </div>
        <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-black text-orange-500">{thisWeekCompleted}</div>
          <div className="text-xs text-gray-500">This week</div>
        </div>
        <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
          <div className="text-2xl font-black text-amber-500">{challengeXP}</div>
          <div className="text-xs text-gray-500">Bonus XP</div>
        </div>
      </div>

      {/* Weekly view */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
        <h2 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
          <Flame size={16} className="text-orange-500" />
          This Week
        </h2>
        <div className="flex gap-2">
          {weekDays.map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div className="text-xs text-gray-400 font-medium">{day.day}</div>
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold
                  ${day.completed
                    ? "bg-gradient-to-br from-emerald-400 to-green-500 text-white shadow-md"
                    : day.isToday
                    ? "border-2 border-emerald-400 text-emerald-500 bg-emerald-50"
                    : "bg-gray-100 text-gray-300"}`}
              >
                {day.completed ? "✓" : day.isToday ? "!" : "·"}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Today's challenge - FEATURED */}
      <div className={`rounded-3xl overflow-hidden shadow-xl mb-6 ${isTodayCompleted ? "opacity-75" : ""}`}>
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-semibold opacity-80 flex items-center gap-1">
              <Clock size={14} />
              TODAY'S CHALLENGE
            </div>
            {isTodayCompleted && (
              <div className="flex items-center gap-1 bg-white/20 rounded-full px-2 py-0.5 text-sm font-bold">
                <CheckCircle size={14} />
                Done!
              </div>
            )}
          </div>
          <h2 className="text-2xl font-black mb-1">{todayChallenge.title}</h2>
          <p className="text-sm opacity-80 mb-3">{todayChallenge.description}</p>
          
          {/* Phonemes in challenge */}
          <div className="flex gap-2">
            {todayChallenge.phonemes.map((id) => {
              const ph = PHONEME_MAP.get(id);
              const prog = phonemeProgress[id];
              const mastery = prog?.mastery ?? 0;
              if (!ph) return null;
              return (
                <div key={id} className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl p-2 text-center">
                  <div className="text-xl font-bold font-mono">{ph.symbol}</div>
                  <div className="text-xs opacity-80 mt-0.5">{mastery}%</div>
                </div>
              );
            })}
          </div>

          {/* XP bonus */}
          <div className="flex items-center gap-2 mt-3 bg-white/20 rounded-xl p-2">
            <Star size={18} className="text-yellow-300" fill="currentColor" />
            <span className="font-bold">+{todayChallenge.xpBonus} Bonus XP on completion</span>
          </div>
        </div>

        <div className="bg-white p-4">
          {isTodayCompleted ? (
            <div className="text-center py-2">
              <div className="text-green-500 font-bold text-lg">✅ Challenge Completed!</div>
              <div className="text-gray-400 text-sm mt-1">Come back tomorrow for a new challenge</div>
            </div>
          ) : (
            <div className="space-y-3">
              {!todayStatus.phonemesUnlocked && (
                <div className="text-sm text-amber-600 bg-amber-50 rounded-xl p-3">
                  ⚠️ Practice some phonemes first to unlock this challenge
                </div>
              )}
              
              <div className="space-y-2">
                {todayChallenge.phonemes.map((id) => {
                  const ph = PHONEME_MAP.get(id);
                  const prog = phonemeProgress[id];
                  if (!ph) return null;
                  return (
                    <Link
                      key={id}
                      href={`/practice/${id}`}
                      className="flex items-center gap-3 p-3 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-all active:scale-95"
                    >
                      <div className="text-xl font-bold font-mono text-gray-800 w-10 text-center">{ph.symbol}</div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-700 text-sm">{ph.name}</div>
                        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden mt-1">
                          <div
                            className={`h-full rounded-full ${(prog?.mastery ?? 0) >= 70 ? "bg-green-500" : "bg-blue-500"}`}
                            style={{ width: `${prog?.mastery ?? 0}%` }}
                          />
                        </div>
                      </div>
                      <div className={`text-sm font-bold ${(prog?.mastery ?? 0) >= 70 ? "text-green-500" : "text-gray-400"}`}>
                        {(prog?.mastery ?? 0) >= 70 ? "✓" : `${prog?.mastery ?? 0}%`}
                      </div>
                      <ChevronRight size={16} className="text-gray-400" />
                    </Link>
                  );
                })}
              </div>

              {todayStatus.phonemesMastered && (
                <button
                  onClick={() => {
                    completeChallenge(todayChallenge.id, todayChallenge.xpBonus);
                  }}
                  className="w-full py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
                >
                  <Trophy size={20} />
                  Claim +{todayChallenge.xpBonus} XP Reward!
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* All challenges */}
      <h2 className="font-bold text-gray-800 mb-3">All Challenges</h2>
      <div className="space-y-3">
        {DAILY_CHALLENGE_SETS.map((challenge, idx) => {
          const isToday = idx === todayIdx;
          const status = getChallengeStatus(challenge);
          const completed = dailyChallenges.filter((c) => c.challengeId === challenge.id && c.completed).length;
          
          return (
            <div
              key={challenge.id}
              className={`bg-white rounded-2xl p-4 shadow-sm border-2 transition-all
                ${isToday ? "border-emerald-300" : "border-gray-100"}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl
                  ${isToday ? "bg-emerald-100" : "bg-gray-100"}`}>
                  🎯
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-800">{challenge.title}</span>
                    {isToday && <span className="text-xs bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full">Today</span>}
                  </div>
                  <div className="text-xs text-gray-500">{challenge.description}</div>
                  <div className="flex gap-1 mt-1">
                    {challenge.phonemes.map((id) => {
                      const ph = PHONEME_MAP.get(id);
                      return ph ? (
                        <span key={id} className="text-xs font-bold font-mono text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">
                          {ph.symbol}
                        </span>
                      ) : null;
                    })}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-amber-500">+{challenge.xpBonus} XP</div>
                  {completed > 0 && (
                    <div className="text-xs text-gray-400">{completed}× done</div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
