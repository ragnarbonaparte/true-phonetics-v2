"use client";

import Link from "next/link";
import { Lock, Star, CheckCircle } from "lucide-react";
import type { Phoneme } from "@/lib/phonemeData";
import type { PhonemeProgress } from "@/lib/gameStore";

interface PhonemeCardProps {
  phoneme: Phoneme;
  progress: PhonemeProgress | null;
  compact?: boolean;
}

export default function PhonemeCard({ phoneme, progress, compact = false }: PhonemeCardProps) {
  const isUnlocked = progress?.unlocked ?? false;
  const mastery = progress?.mastery ?? 0;
  const practiceCount = progress?.practiceCount ?? 0;
  const isMastered = mastery >= 80;

  const masteryColor = mastery >= 80 ? "bg-green-500" :
                       mastery >= 50 ? "bg-blue-500" :
                       mastery >= 20 ? "bg-yellow-500" :
                       "bg-gray-300";

  const categoryEmoji: Record<string, string> = {
    stops: "💥",
    fricatives: "🌬️",
    nasals: "👃",
    approximants: "〰️",
    affricates: "⚡",
    vowels: "🎵",
  };

  if (compact) {
    return (
      <Link
        href={isUnlocked ? `/practice/${phoneme.id}` : "#"}
        className={`relative flex flex-col items-center p-3 rounded-xl border-2 transition-all
          ${isUnlocked
            ? isMastered
              ? "border-green-300 bg-green-50 hover:shadow-md active:scale-95"
              : "border-blue-200 bg-white hover:border-blue-400 hover:shadow-md active:scale-95"
            : "border-gray-200 bg-gray-50 cursor-not-allowed opacity-60"}`}
      >
        {isMastered && (
          <CheckCircle size={16} className="absolute top-1 right-1 text-green-500" />
        )}
        {!isUnlocked && (
          <Lock size={16} className="absolute top-1 right-1 text-gray-400" />
        )}
        <div className="text-2xl font-bold text-gray-800 font-mono">{phoneme.symbol}</div>
        <div className="text-xs text-gray-500 mt-0.5">{phoneme.name.replace(" Sound", "")}</div>
        {isUnlocked && (
          <div className="w-full mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full ${masteryColor} rounded-full transition-all`}
              style={{ width: `${mastery}%` }}
            />
          </div>
        )}
      </Link>
    );
  }

  return (
    <Link
      href={isUnlocked ? `/practice/${phoneme.id}` : "#"}
      className={`relative flex flex-col p-4 rounded-2xl border-2 transition-all
        ${isUnlocked
          ? isMastered
            ? "border-green-300 bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-lg active:scale-95"
            : "border-blue-200 bg-white hover:border-blue-400 hover:shadow-lg active:scale-95"
          : "border-gray-200 bg-gray-50 cursor-not-allowed opacity-60"}`}
    >
      {/* Status icon */}
      <div className="absolute top-3 right-3">
        {isMastered ? (
          <CheckCircle size={20} className="text-green-500" />
        ) : !isUnlocked ? (
          <Lock size={20} className="text-gray-400" />
        ) : null}
      </div>

      {/* Phoneme symbol */}
      <div className="flex items-center gap-2 mb-2">
        <div className="text-3xl font-bold text-gray-900 font-mono">{phoneme.symbol}</div>
        <div className="text-lg">{categoryEmoji[phoneme.category]}</div>
      </div>

      {/* Name & example */}
      <div className="text-sm font-semibold text-gray-700">{phoneme.name}</div>
      <div className="text-xs text-gray-400 mt-0.5 italic">"{phoneme.exampleWord}"</div>

      {/* XP reward */}
      <div className="flex items-center gap-1 mt-2">
        <Star size={12} className="text-amber-400" fill="currentColor" />
        <span className="text-xs text-amber-600 font-semibold">{phoneme.xpReward} XP</span>
      </div>

      {isUnlocked && (
        <>
          {/* Mastery bar */}
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Mastery</span>
              <span>{mastery}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${masteryColor} rounded-full transition-all duration-500`}
                style={{ width: `${mastery}%` }}
              />
            </div>
          </div>
          
          {/* Practice count */}
          <div className="text-xs text-gray-400 mt-2">
            {practiceCount} {practiceCount === 1 ? "session" : "sessions"}
          </div>
        </>
      )}

      {!isUnlocked && (
        <div className="mt-3 text-xs text-gray-400 flex items-center gap-1">
          <Lock size={10} />
          <span>Practice prerequisites first</span>
        </div>
      )}
    </Link>
  );
}
