"use client";

import { useGameStore } from "@/lib/gameStore";
import { getLevelFromXP, getXPToNextLevel } from "@/lib/phonemeData";

export default function XPBar() {
  const { totalXP } = useGameStore();
  const level = getLevelFromXP(totalXP);
  const progress = getXPToNextLevel(totalXP);

  return (
    <div className="flex items-center gap-2 w-full">
      <div className={`text-xl font-bold bg-gradient-to-r ${level.color} bg-clip-text text-transparent`}>
        {level.emoji} L{level.level}
      </div>
      <div className="flex-1">
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${level.color} transition-all duration-1000 ease-out rounded-full`}
            style={{ width: `${progress.percent}%` }}
          />
        </div>
        <div className="text-xs text-gray-400 mt-0.5 text-right">
          {progress.current}/{progress.needed} XP
        </div>
      </div>
    </div>
  );
}
