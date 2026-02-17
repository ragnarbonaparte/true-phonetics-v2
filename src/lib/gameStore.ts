import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BadgeId } from "./phonemeData";
import { BADGES } from "./phonemeData";

export interface PhonemeProgress {
  phonemeId: string;
  mastery: number; // 0-100
  practiceCount: number;
  lastPracticed: string | null;
  bestAccuracy: number;
  totalXPEarned: number;
  unlocked: boolean;
}

export interface SessionRecord {
  id: string;
  phonemeId: string;
  date: string;
  accuracy: number;
  xpEarned: number;
  duration: number; // seconds
}

export interface DailyChallengeRecord {
  date: string;
  challengeId: string;
  completed: boolean;
  xpEarned: number;
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  xp: number;
  streak: number;
  rank: number;
}

export interface GameState {
  // User identity
  userId: string;
  username: string;
  avatarEmoji: string;

  // XP & Levels
  totalXP: number;
  
  // Streaks
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate: string | null;
  
  // Progress
  phonemeProgress: Record<string, PhonemeProgress>;
  sessions: SessionRecord[];
  totalSessions: number;
  
  // Badges
  earnedBadges: BadgeId[];
  newBadges: BadgeId[]; // badges earned this session (to show notifications)
  
  // Daily Challenges
  dailyChallenges: DailyChallengeRecord[];
  
  // UI State
  showLevelUp: boolean;
  levelUpTo: number | null;
  pendingXP: number;
  
  // Settings
  soundEnabled: boolean;
  hapticEnabled: boolean;
}

export interface GameActions {
  // Setup
  setUsername: (name: string) => void;
  setAvatar: (emoji: string) => void;
  
  // XP & Progress
  awardXP: (amount: number) => void;
  recordPractice: (phonemeId: string, accuracy: number, duration: number, xpEarned: number) => void;
  unlockPhoneme: (phonemeId: string) => void;
  
  // Streaks
  checkAndUpdateStreak: () => void;
  
  // Badges
  checkAndAwardBadges: () => BadgeId[];
  clearNewBadges: () => void;
  
  // Daily challenges
  completeChallenge: (challengeId: string, xpEarned: number) => void;
  getTodayChallenge: () => DailyChallengeRecord | null;
  
  // UI
  dismissLevelUp: () => void;
  clearPendingXP: () => void;
  toggleSound: () => void;
  toggleHaptic: () => void;
  
  // Reset (for testing)
  resetProgress: () => void;
}

const generateUserId = () => `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

const getInitialPhonemeProgress = (): Record<string, PhonemeProgress> => {
  const { PHONEMES } = require("./phonemeData");
  const progress: Record<string, PhonemeProgress> = {};
  PHONEMES.forEach((p: { id: string; level: number }) => {
    progress[p.id] = {
      phonemeId: p.id,
      mastery: 0,
      practiceCount: 0,
      lastPracticed: null,
      bestAccuracy: 0,
      totalXPEarned: 0,
      unlocked: p.level === 1, // Level 1 phonemes start unlocked
    };
  });
  return progress;
};

export type GameStore = GameState & GameActions;

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      // Initial state
      userId: generateUserId(),
      username: "",
      avatarEmoji: "🎤",
      totalXP: 0,
      currentStreak: 0,
      longestStreak: 0,
      lastPracticeDate: null,
      phonemeProgress: getInitialPhonemeProgress(),
      sessions: [],
      totalSessions: 0,
      earnedBadges: [],
      newBadges: [],
      dailyChallenges: [],
      showLevelUp: false,
      levelUpTo: null,
      pendingXP: 0,
      soundEnabled: true,
      hapticEnabled: true,

      setUsername: (name) => set({ username: name }),
      setAvatar: (emoji) => set({ avatarEmoji: emoji }),

      awardXP: (amount) => {
        const { totalXP, getLevelFromXP } = get() as GameStore & { getLevelFromXP?: (xp: number) => { level: number } };
        const { getLevelFromXP: getLevel } = require("./phonemeData");
        const oldLevel = getLevel(totalXP);
        const newXP = totalXP + amount;
        const newLevel = getLevel(newXP);
        
        set((state) => ({
          totalXP: newXP,
          pendingXP: state.pendingXP + amount,
          showLevelUp: newLevel.level > oldLevel.level ? true : state.showLevelUp,
          levelUpTo: newLevel.level > oldLevel.level ? newLevel.level : state.levelUpTo,
        }));
      },

      recordPractice: (phonemeId, accuracy, duration, xpEarned) => {
        const session: SessionRecord = {
          id: `sess_${Date.now()}`,
          phonemeId,
          date: new Date().toISOString(),
          accuracy,
          xpEarned,
          duration,
        };

        set((state) => {
          const existing = state.phonemeProgress[phonemeId] || {
            phonemeId,
            mastery: 0,
            practiceCount: 0,
            lastPracticed: null,
            bestAccuracy: 0,
            totalXPEarned: 0,
            unlocked: true,
          };

          // Mastery increases based on accuracy, caps at 100
          const masteryGain = Math.round(accuracy * 0.3);
          const newMastery = Math.min(100, existing.mastery + masteryGain);

          const updatedProgress = {
            ...state.phonemeProgress,
            [phonemeId]: {
              ...existing,
              mastery: newMastery,
              practiceCount: existing.practiceCount + 1,
              lastPracticed: new Date().toISOString(),
              bestAccuracy: Math.max(existing.bestAccuracy, accuracy),
              totalXPEarned: existing.totalXPEarned + xpEarned,
            },
          };

          // Unlock prerequisites completed phonemes' dependents
          const { PHONEMES } = require("./phonemeData");
          PHONEMES.forEach((p: { id: string; prerequisites: string[]; level: number }) => {
            if (!updatedProgress[p.id]?.unlocked) {
              const prereqsMet = p.prerequisites.every(
                (prereqId: string) => (updatedProgress[prereqId]?.mastery || 0) >= 30
              );
              if (prereqsMet) {
                updatedProgress[p.id] = { ...updatedProgress[p.id], unlocked: true };
              }
            }
          });

          return {
            phonemeProgress: updatedProgress,
            sessions: [session, ...state.sessions].slice(0, 200), // Keep last 200
            totalSessions: state.totalSessions + 1,
            totalXP: state.totalXP + xpEarned,
            pendingXP: state.pendingXP + xpEarned,
          };
        });

        get().checkAndUpdateStreak();
        
        // Check badges after updating
        setTimeout(() => {
          const newlyEarned = get().checkAndAwardBadges();
        }, 100);
      },

      unlockPhoneme: (phonemeId) => {
        set((state) => ({
          phonemeProgress: {
            ...state.phonemeProgress,
            [phonemeId]: {
              ...state.phonemeProgress[phonemeId],
              unlocked: true,
            },
          },
        }));
      },

      checkAndUpdateStreak: () => {
        const { lastPracticeDate, currentStreak, longestStreak } = get();
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();

        if (lastPracticeDate === today) return; // Already practiced today

        let newStreak = currentStreak;
        if (lastPracticeDate === yesterday) {
          newStreak = currentStreak + 1;
        } else if (lastPracticeDate !== today) {
          newStreak = 1; // Reset streak (missed a day or first practice)
        }

        set({
          currentStreak: newStreak,
          longestStreak: Math.max(newStreak, longestStreak),
          lastPracticeDate: today,
        });
      },

      checkAndAwardBadges: () => {
        const state = get();
        const newBadges: BadgeId[] = [];
        const { PHONEMES } = require("./phonemeData");
        const { getLevelFromXP } = require("./phonemeData");

        const checkBadge = (id: BadgeId, condition: boolean) => {
          if (condition && !state.earnedBadges.includes(id)) {
            newBadges.push(id);
          }
        };

        // First phoneme
        const hasPracticed = Object.values(state.phonemeProgress).some(
          (p) => (p as PhonemeProgress).practiceCount > 0
        );
        checkBadge("first-phoneme", hasPracticed);

        // Streaks
        checkBadge("streak-3", state.currentStreak >= 3);
        checkBadge("streak-7", state.currentStreak >= 7);
        checkBadge("streak-30", state.currentStreak >= 30);

        // Levels
        const currentLevel = getLevelFromXP(state.totalXP);
        checkBadge("level-2", currentLevel.level >= 2);
        checkBadge("level-5", currentLevel.level >= 5);
        checkBadge("level-8", currentLevel.level >= 8);

        // Mastery by level
        for (let lvl = 1; lvl <= 5; lvl++) {
          const levelPhonemes = PHONEMES.filter((p: { level: number }) => p.level === lvl);
          const allMastered = levelPhonemes.every(
            (p: { id: string }) => (state.phonemeProgress[p.id]?.mastery || 0) >= 80
          );
          checkBadge(
            `all-level-${lvl}` as BadgeId,
            allMastered && levelPhonemes.length > 0
          );
        }

        // Session counts
        checkBadge("100-practices", state.totalSessions >= 100);
        checkBadge("500-practices", state.totalSessions >= 500);

        // Perfect session
        const hasPerfect = state.sessions.some((s) => s.accuracy >= 95);
        checkBadge("perfect-session", hasPerfect);

        // Daily challenges
        const completedChallenges = state.dailyChallenges.filter((c) => c.completed);
        checkBadge("daily-challenge", completedChallenges.length >= 1);
        checkBadge("daily-challenge-week", completedChallenges.length >= 7);

        if (newBadges.length > 0) {
          set((state) => ({
            earnedBadges: [...state.earnedBadges, ...newBadges],
            newBadges: [...state.newBadges, ...newBadges],
          }));
        }

        return newBadges;
      },

      clearNewBadges: () => set({ newBadges: [] }),

      completeChallenge: (challengeId, xpEarned) => {
        const today = new Date().toDateString();
        set((state) => ({
          dailyChallenges: [
            ...state.dailyChallenges,
            { date: today, challengeId, completed: true, xpEarned },
          ],
          totalXP: state.totalXP + xpEarned,
          pendingXP: state.pendingXP + xpEarned,
        }));
      },

      getTodayChallenge: () => {
        const today = new Date().toDateString();
        return get().dailyChallenges.find((c) => c.date === today) || null;
      },

      dismissLevelUp: () => set({ showLevelUp: false, levelUpTo: null }),
      clearPendingXP: () => set({ pendingXP: 0 }),
      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
      toggleHaptic: () => set((s) => ({ hapticEnabled: !s.hapticEnabled })),

      resetProgress: () => {
        set({
          totalXP: 0,
          currentStreak: 0,
          longestStreak: 0,
          lastPracticeDate: null,
          phonemeProgress: getInitialPhonemeProgress(),
          sessions: [],
          totalSessions: 0,
          earnedBadges: [],
          newBadges: [],
          dailyChallenges: [],
          showLevelUp: false,
          levelUpTo: null,
          pendingXP: 0,
        });
      },
    }),
    {
      name: "true-phonetics-v2",
      version: 1,
    }
  )
);
