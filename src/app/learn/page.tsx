"use client";

import { useState } from "react";
import { useGameStore } from "@/lib/gameStore";
import { PHONEMES, getLevelFromXP } from "@/lib/phonemeData";
import PhonemeCard from "@/components/PhonemeCard";
import { Filter } from "lucide-react";

export default function LearnPage() {
  const { phonemeProgress, totalXP } = useGameStore();
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const levels = [1, 2, 3, 4, 5];
  const categories = ["stops", "fricatives", "nasals", "approximants", "affricates"];

  const filteredPhonemes = PHONEMES.filter((p) => {
    if (selectedLevel && p.level !== selectedLevel) return false;
    if (selectedCategory && p.category !== selectedCategory) return false;
    return true;
  });

  const levelInfo = [
    { level: 1, name: "Foundation", emoji: "🌱", color: "from-green-400 to-emerald-500", description: "Basic stops & nasals — the building blocks" },
    { level: 2, name: "Friction", emoji: "🌬️", color: "from-blue-400 to-cyan-500", description: "Fricatives — air friction sounds" },
    { level: 3, name: "Sibilants", emoji: "🐍", color: "from-violet-400 to-purple-500", description: "Sibilants & complex fricatives" },
    { level: 4, name: "Flow", emoji: "〰️", color: "from-orange-400 to-red-500", description: "Approximants — gliding sounds" },
    { level: 5, name: "Mastery", emoji: "⚡", color: "from-yellow-400 to-amber-500", description: "Affricates & complex consonants" },
  ];

  const categoryEmoji: Record<string, string> = {
    stops: "💥",
    fricatives: "🌬️",
    nasals: "👃",
    approximants: "〰️",
    affricates: "⚡",
    vowels: "🎵",
  };

  // Count mastered per level
  const levelStats = levels.map((lvl) => {
    const phonemesAtLevel = PHONEMES.filter((p) => p.level === lvl);
    const mastered = phonemesAtLevel.filter(
      (p) => (phonemeProgress[p.id]?.mastery ?? 0) >= 80
    ).length;
    const unlocked = phonemesAtLevel.filter(
      (p) => phonemeProgress[p.id]?.unlocked
    ).length;
    return { level: lvl, total: phonemesAtLevel.length, mastered, unlocked };
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-900">Learning Map</h1>
        <p className="text-gray-500 text-sm mt-1">Master sounds in order — unlock new levels as you progress</p>
      </div>

      {/* Level overview cards */}
      <div className="space-y-3 mb-6">
        {levelInfo.map((info) => {
          const stats = levelStats.find((s) => s.level === info.level)!;
          const pct = Math.round((stats.mastered / stats.total) * 100);
          const isActive = selectedLevel === info.level;
          
          return (
            <button
              key={info.level}
              onClick={() => setSelectedLevel(isActive ? null : info.level)}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all
                ${isActive
                  ? "border-blue-400 bg-blue-50 shadow-md"
                  : "border-gray-200 bg-white hover:border-blue-200 hover:shadow-sm"}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center text-2xl shadow-sm`}>
                  {info.emoji}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-800">Level {info.level}: {info.name}</span>
                    {stats.mastered === stats.total && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">✓ Complete</span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{info.description}</div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${info.color} rounded-full transition-all`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 shrink-0">
                      {stats.mastered}/{stats.total} mastered
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 -mx-4 px-4">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium border transition-colors
            ${!selectedCategory ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200"}`}
        >
          All types
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
            className={`shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium border transition-colors
              ${selectedCategory === cat ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200"}`}
          >
            {categoryEmoji[cat]} {cat}
          </button>
        ))}
      </div>

      {/* Phoneme grid */}
      <div className="grid grid-cols-2 gap-3">
        {filteredPhonemes.map((phoneme) => (
          <PhonemeCard
            key={phoneme.id}
            phoneme={phoneme}
            progress={phonemeProgress[phoneme.id] || null}
          />
        ))}
      </div>

      {filteredPhonemes.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <div className="text-4xl mb-3">🔍</div>
          <div className="font-medium">No phonemes match this filter</div>
        </div>
      )}
    </div>
  );
}
