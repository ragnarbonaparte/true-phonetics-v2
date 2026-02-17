"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Trophy, Target, TrendingUp } from "lucide-react";
import StreakBadge from "./StreakBadge";
import { useGameStore } from "@/lib/gameStore";
import { getLevelFromXP } from "@/lib/phonemeData";

export default function TopNav() {
  const pathname = usePathname();
  const { totalXP, username } = useGameStore();
  const level = getLevelFromXP(totalXP);

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/learn", icon: BookOpen, label: "Learn" },
    { href: "/challenges", icon: Target, label: "Daily" },
    { href: "/progress", icon: TrendingUp, label: "Progress" },
    { href: "/leaderboard", icon: Trophy, label: "Ranks" },
  ];

  return (
    <>
      {/* Top bar - desktop */}
      <header className="hidden md:flex fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto w-full px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🗣️</span>
            <span className="font-bold text-xl text-gray-900">TruePhonetics</span>
            <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-semibold">v2</span>
          </Link>
          
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                  ${pathname === item.href
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`}
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <StreakBadge size="sm" />
            <div className={`flex items-center gap-1 text-sm font-bold bg-gradient-to-r ${level.color} bg-clip-text text-transparent`}>
              {level.emoji} Lv.{level.level}
            </div>
            {username && (
              <div className="text-sm text-gray-500 font-medium">{username}</div>
            )}
          </div>
        </div>
      </header>

      {/* Bottom tab bar - mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 safe-area-inset-bottom">
        <div className="flex items-stretch">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 text-xs font-medium transition-colors
                ${pathname === item.href
                  ? "text-blue-600"
                  : "text-gray-400"}`}
            >
              <item.icon size={22} strokeWidth={pathname === item.href ? 2.5 : 1.5} />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
