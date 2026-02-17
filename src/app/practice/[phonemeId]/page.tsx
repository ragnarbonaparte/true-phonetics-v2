"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { PHONEMES, PHONEME_MAP, getLevelFromXP, PHONEMES as ALL_PHONEMES } from "@/lib/phonemeData";
import { useGameStore } from "@/lib/gameStore";
import MouthTracker from "@/components/MouthTracker";
import MouthDiagram from "@/components/MouthDiagram";
import { ArrowLeft, Lightbulb, Play, RotateCcw, ChevronRight, Star, Volume2 } from "lucide-react";

type SessionState = "intro" | "practicing" | "result";

export default function PracticePage() {
  const params = useParams();
  const router = useRouter();
  const phonemeId = params.phonemeId as string;
  const phoneme = PHONEME_MAP.get(phonemeId);

  const { phonemeProgress, recordPractice, totalXP } = useGameStore();
  const [sessionState, setSessionState] = useState<SessionState>("intro");
  const [currentAccuracy, setCurrentAccuracy] = useState(0);
  const [finalAccuracy, setFinalAccuracy] = useState(0);
  const [activeTip, setActiveTip] = useState(0);
  const [sessionDuration, setSessionDuration] = useState(0);
  const startTimeRef = useRef<number>(0);

  const progress = phoneme ? phonemeProgress[phoneme.id] : null;

  useEffect(() => {
    if (!phoneme) {
      router.push("/learn");
    }
  }, [phoneme, router]);

  const handleStartPractice = () => {
    setSessionState("practicing");
    startTimeRef.current = Date.now();
  };

  const handleAccuracyUpdate = useCallback((accuracy: number) => {
    setCurrentAccuracy(accuracy);
  }, []);

  const handleSessionComplete = useCallback((accuracy: number) => {
    if (!phoneme) return;
    
    const duration = Math.round((Date.now() - startTimeRef.current) / 1000);
    setFinalAccuracy(accuracy);
    setSessionDuration(duration);
    setSessionState("result");

    // Calculate XP based on accuracy
    const baseXP = phoneme.xpReward;
    const accuracyMultiplier = accuracy >= 90 ? 1.5 : accuracy >= 70 ? 1.2 : accuracy >= 50 ? 1.0 : 0.5;
    const xpEarned = Math.round(baseXP * accuracyMultiplier);

    recordPractice(phoneme.id, accuracy, duration, xpEarned);

    // Confetti for high accuracy
    if (accuracy >= 80 && typeof window !== "undefined") {
      import("canvas-confetti").then(({ default: confetti }) => {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
          colors: ["#0ea5e9", "#7c3aed", "#f59e0b", "#22c55e"],
        });
      });
    }
  }, [phoneme, recordPractice]);

  if (!phoneme) return null;

  const progress2 = phonemeProgress[phoneme.id];
  const mastery = progress2?.mastery ?? 0;
  const baseXP = phoneme.xpReward;

  // Find next phoneme to practice
  const currentIdx = PHONEMES.findIndex((p) => p.id === phoneme.id);
  const nextPhoneme = PHONEMES.slice(currentIdx + 1).find(
    (p) => phonemeProgress[p.id]?.unlocked
  );

  const level = getLevelFromXP(totalXP);

  return (
    <div className="max-w-xl mx-auto px-4 py-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <Link
          href="/learn"
          className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft size={20} className="text-gray-600" />
        </Link>
        <div className="flex-1">
          <div className="text-xs text-gray-400 font-medium uppercase tracking-wide">Level {phoneme.level} · {phoneme.category}</div>
          <h1 className="text-lg font-black text-gray-900">{phoneme.name}</h1>
        </div>
        <div className="flex items-center gap-1 text-amber-500">
          <Star size={16} fill="currentColor" />
          <span className="font-bold text-sm">{baseXP} XP</span>
        </div>
      </div>

      {/* Mastery bar */}
      <div className="mb-4 bg-white rounded-xl p-3 shadow-sm border border-gray-100">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-500 font-medium">Your mastery</span>
          <span className={`font-bold ${mastery >= 80 ? "text-green-500" : mastery >= 50 ? "text-blue-500" : "text-gray-400"}`}>
            {mastery}%
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              mastery >= 80 ? "bg-green-500" : mastery >= 50 ? "bg-blue-500" : "bg-gray-400"
            }`}
            style={{ width: `${mastery}%` }}
          />
        </div>
      </div>

      {/* INTRO STATE */}
      {sessionState === "intro" && (
        <div className="space-y-4">
          {/* Phoneme showcase */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 text-center border border-blue-100">
            <div className="text-6xl font-black text-blue-700 font-mono mb-2 phoneme-symbol">
              {phoneme.symbol}
            </div>
            <div className="text-gray-600 text-sm font-medium mb-1">{phoneme.exampleWord}</div>
            <div className="text-gray-400 text-sm">{phoneme.example}</div>
          </div>

          {/* Mouth diagram */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
              👄 Mouth Position
            </h2>
            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <MouthDiagram phoneme={phoneme} size={100} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600 leading-relaxed">{phoneme.description}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-gray-50 rounded-lg p-2">
                    <span className="text-gray-400">Lips: </span>
                    <span className="font-semibold text-gray-700 capitalize">{phoneme.mouthPosition.lips.replace("-", " ")}</span>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2">
                    <span className="text-gray-400">Tongue: </span>
                    <span className="font-semibold text-gray-700 capitalize">{phoneme.mouthPosition.tongue.replace("-", " ")}</span>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2">
                    <span className="text-gray-400">Teeth: </span>
                    <span className="font-semibold text-gray-700 capitalize">{phoneme.mouthPosition.teeth}</span>
                  </div>
                  <div className={`rounded-lg p-2 ${phoneme.mouthPosition.airflow === "voiced" ? "bg-purple-50" : "bg-blue-50"}`}>
                    <span className="text-gray-400">Voice: </span>
                    <span className={`font-semibold capitalize ${phoneme.mouthPosition.airflow === "voiced" ? "text-purple-600" : "text-blue-600"}`}>
                      {phoneme.mouthPosition.airflow}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tips carousel */}
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold text-amber-800 flex items-center gap-2">
                <Lightbulb size={16} />
                Tips ({activeTip + 1}/{phoneme.tips.length})
              </h2>
              <div className="flex gap-1">
                {phoneme.tips.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTip(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${i === activeTip ? "bg-amber-500" : "bg-amber-200"}`}
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-amber-700 leading-relaxed">{phoneme.tips[activeTip]}</p>
            {activeTip < phoneme.tips.length - 1 && (
              <button
                onClick={() => setActiveTip((a) => Math.min(a + 1, phoneme.tips.length - 1))}
                className="mt-2 text-xs text-amber-600 font-semibold"
              >
                Next tip →
              </button>
            )}
          </div>

          {/* Audio button (if supported) */}
          <button
            onClick={() => {
              // Use Web Speech API to pronounce the phoneme
              if ("speechSynthesis" in window) {
                const utterance = new SpeechSynthesisUtterance(phoneme.exampleWord);
                utterance.rate = 0.7;
                utterance.lang = "en-US";
                window.speechSynthesis.speak(utterance);
              }
            }}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-blue-200 text-blue-600 font-semibold hover:bg-blue-50 active:scale-95 transition-all"
          >
            <Volume2 size={18} />
            Hear the sound: "{phoneme.exampleWord}"
          </button>

          {/* Start button */}
          <button
            onClick={handleStartPractice}
            className="w-full py-4 rounded-2xl font-bold text-white text-lg bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
          >
            <Play size={20} fill="white" />
            Start Practice
          </button>
        </div>
      )}

      {/* PRACTICING STATE */}
      {sessionState === "practicing" && (
        <div className="space-y-4">
          <div className="bg-blue-50 rounded-2xl p-3 flex items-center gap-3 border border-blue-100">
            <div className="text-3xl font-black text-blue-700 font-mono phoneme-symbol">{phoneme.symbol}</div>
            <div>
              <div className="font-semibold text-blue-800">Practicing {phoneme.name}</div>
              <div className="text-xs text-blue-600">Hold the position for 10 seconds</div>
            </div>
          </div>

          <MouthTracker
            phonemeId={phoneme.id}
            targetMouthShape={phoneme.mouthPosition}
            onAccuracyUpdate={handleAccuracyUpdate}
            onSessionComplete={handleSessionComplete}
            isActive={true}
          />

          {/* Reference diagram during practice */}
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex items-center gap-3">
            <MouthDiagram phoneme={phoneme} size={70} />
            <div className="flex-1">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Reference Position</div>
              <div className="text-sm text-gray-600">{phoneme.tips[0]}</div>
            </div>
          </div>
        </div>
      )}

      {/* RESULT STATE */}
      {sessionState === "result" && (
        <div className="space-y-4">
          {/* Score card */}
          <div className={`rounded-3xl p-6 text-center text-white shadow-xl
            ${finalAccuracy >= 80 ? "bg-gradient-to-br from-green-500 to-emerald-600" :
              finalAccuracy >= 50 ? "bg-gradient-to-br from-blue-500 to-cyan-600" :
              "bg-gradient-to-br from-orange-500 to-red-600"}`}>
            <div className="text-6xl mb-2">
              {finalAccuracy >= 80 ? "🎉" : finalAccuracy >= 50 ? "💪" : "🔄"}
            </div>
            <div className="text-5xl font-black mb-1">{finalAccuracy}%</div>
            <div className="text-lg opacity-90">
              {finalAccuracy >= 80 ? "Excellent work!" :
               finalAccuracy >= 50 ? "Good effort!" :
               "Keep practicing!"}
            </div>
            
            {/* XP earned */}
            <div className="mt-4 bg-white/20 rounded-2xl p-3">
              <div className="flex items-center justify-center gap-2">
                <Star size={18} fill="currentColor" className="text-yellow-300" />
                <span className="font-bold text-lg">
                  +{Math.round(baseXP * (finalAccuracy >= 90 ? 1.5 : finalAccuracy >= 70 ? 1.2 : finalAccuracy >= 50 ? 1.0 : 0.5))} XP earned
                </span>
              </div>
              {finalAccuracy >= 90 && (
                <div className="text-sm opacity-80 mt-1">⚡ 1.5× accuracy bonus!</div>
              )}
            </div>
          </div>

          {/* New mastery */}
          {progress2 && (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-semibold text-gray-700">Updated Mastery</span>
                <span className="font-bold text-blue-600">{progress2.mastery}%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000"
                  style={{ width: `${progress2.mastery}%` }}
                />
              </div>
              {progress2.mastery >= 80 && (
                <div className="mt-2 text-sm font-semibold text-green-600 flex items-center gap-1">
                  ✅ Sound Mastered! 
                </div>
              )}
            </div>
          )}

          {/* Feedback */}
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
            <h3 className="font-bold text-gray-700 mb-2">Feedback</h3>
            {finalAccuracy >= 80 ? (
              <p className="text-sm text-gray-600">Perfect! Your mouth position is spot-on. Keep practicing to maintain this mastery!</p>
            ) : finalAccuracy >= 50 ? (
              <p className="text-sm text-gray-600">Good job! Focus on: <strong>{phoneme.tips[0]}</strong>. A few more sessions and you'll have it!</p>
            ) : (
              <p className="text-sm text-gray-600">Don't give up! Review the tips and try again. <strong>{phoneme.tips[1] || phoneme.tips[0]}</strong></p>
            )}
          </div>

          {/* Action buttons */}
          <div className="space-y-3">
            <button
              onClick={() => {
                setSessionState("intro");
                setCurrentAccuracy(0);
                setFinalAccuracy(0);
              }}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-blue-600 bg-blue-50 border-2 border-blue-200 hover:bg-blue-100 active:scale-95 transition-all"
            >
              <RotateCcw size={18} />
              Practice Again
            </button>

            {nextPhoneme ? (
              <Link
                href={`/practice/${nextPhoneme.id}`}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg active:scale-95 transition-transform"
              >
                Next: {nextPhoneme.symbol}
                <ChevronRight size={18} />
              </Link>
            ) : (
              <Link
                href="/learn"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-green-500 to-emerald-600 shadow-lg active:scale-95 transition-transform"
              >
                Back to Learning Map
                <ChevronRight size={18} />
              </Link>
            )}

            <Link
              href="/"
              className="flex items-center justify-center w-full py-3 rounded-2xl font-medium text-gray-500 hover:text-gray-700 transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
