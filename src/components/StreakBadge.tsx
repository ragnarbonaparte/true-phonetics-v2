"use client";

import { useGameStore } from "@/lib/gameStore";
import { Flame } from "lucide-react";

export default function StreakBadge({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const { currentStreak } = useGameStore();

  const sizeClasses = {
    sm: "text-sm px-2 py-0.5 gap-1",
    md: "text-base px-3 py-1 gap-1.5",
    lg: "text-lg px-4 py-2 gap-2",
  };

  const iconSize = { sm: 14, md: 18, lg: 24 }[size];

  if (currentStreak === 0) {
    return (
      <div className={`flex items-center ${sizeClasses[size]} bg-gray-100 rounded-full text-gray-400`}>
        <Flame size={iconSize} />
        <span className="font-bold">0</span>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center ${sizeClasses[size]} rounded-full font-bold
        ${currentStreak >= 30 ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" :
          currentStreak >= 7 ? "bg-gradient-to-r from-orange-500 to-red-500 text-white" :
          currentStreak >= 3 ? "bg-gradient-to-r from-orange-400 to-amber-500 text-white" :
          "bg-orange-100 text-orange-600"}
        ${currentStreak >= 7 ? "animate-streak-glow shadow-lg" : ""}`}
    >
      <Flame size={iconSize} className={currentStreak >= 3 ? "animate-pulse2" : ""} />
      <span>{currentStreak}</span>
    </div>
  );
}
