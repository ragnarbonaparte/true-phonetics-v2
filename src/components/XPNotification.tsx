"use client";

import { useEffect, useState } from "react";
import { useGameStore } from "@/lib/gameStore";
import { getLevelFromXP } from "@/lib/phonemeData";
import { BADGES } from "@/lib/phonemeData";
import type { BadgeId } from "@/lib/phonemeData";

export default function XPNotification() {
  const { pendingXP, clearPendingXP, showLevelUp, levelUpTo, dismissLevelUp, newBadges, clearNewBadges, totalXP } = useGameStore();
  const [visible, setVisible] = useState(false);
  const [displayXP, setDisplayXP] = useState(0);
  const [showBadge, setShowBadge] = useState<BadgeId | null>(null);

  useEffect(() => {
    if (pendingXP > 0) {
      setDisplayXP(pendingXP);
      setVisible(true);
      clearPendingXP();
      const timer = setTimeout(() => setVisible(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [pendingXP]);

  useEffect(() => {
    if (newBadges.length > 0) {
      setShowBadge(newBadges[0]);
      clearNewBadges();
    }
  }, [newBadges]);

  const level = levelUpTo ? getLevelFromXP(totalXP) : null;

  return (
    <>
      {/* XP gain notification */}
      {visible && (
        <div className="fixed top-20 right-4 z-[100] animate-slide-up">
          <div className="bg-amber-400 text-amber-900 font-bold text-lg px-4 py-2 rounded-full shadow-lg flex items-center gap-2 animate-xp-pop">
            <span>⭐</span>
            <span>+{displayXP} XP</span>
          </div>
        </div>
      )}

      {/* Level up celebration */}
      {showLevelUp && level && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 max-w-sm mx-4 text-center shadow-2xl animate-bounce-in">
            <div className="text-6xl mb-4">{level.emoji}</div>
            <div className="text-2xl font-bold text-gray-900 mb-2">Level Up! 🎉</div>
            <div className={`text-4xl font-black bg-gradient-to-r ${level.color} bg-clip-text text-transparent mb-2`}>
              Level {level.level}
            </div>
            <div className="text-xl text-gray-600 mb-6">{level.name}</div>
            <button
              onClick={dismissLevelUp}
              className={`w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r ${level.color} shadow-lg active:scale-95 transition-transform`}
            >
              Keep Going! 🚀
            </button>
          </div>
        </div>
      )}

      {/* Badge earned */}
      {showBadge && (() => {
        const badge = BADGES.find((b) => b.id === showBadge);
        if (!badge) return null;
        const rarityColors: Record<string, string> = {
          common: "from-green-400 to-emerald-500",
          rare: "from-blue-400 to-cyan-500",
          epic: "from-violet-500 to-purple-600",
          legendary: "from-yellow-400 to-amber-500",
        };
        return (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-3xl p-8 max-w-sm mx-4 text-center shadow-2xl animate-bounce-in">
              <div className="text-6xl mb-4">{badge.emoji}</div>
              <div className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">Badge Earned!</div>
              <div className="text-2xl font-bold text-gray-900 mb-2">{badge.name}</div>
              <div className="text-gray-500 mb-4">{badge.description}</div>
              <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${rarityColors[badge.rarity]} mb-6`}>
                {badge.rarity.toUpperCase()}
              </div>
              <button
                onClick={() => setShowBadge(null)}
                className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg active:scale-95 transition-transform"
              >
                Awesome! 🎊
              </button>
            </div>
          </div>
        );
      })()}
    </>
  );
}
