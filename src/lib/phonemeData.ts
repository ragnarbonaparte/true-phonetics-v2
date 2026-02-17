export type PhonemeCategory = "stops" | "fricatives" | "nasals" | "approximants" | "affricates" | "vowels";

export interface Phoneme {
  id: string;
  symbol: string;
  ipaSymbol: string;
  name: string;
  example: string;
  exampleWord: string;
  level: number; // 1-5
  category: PhonemeCategory;
  description: string;
  mouthPosition: {
    lips: "open" | "closed" | "rounded" | "spread" | "slightly-open";
    tongue: "tip-up" | "tip-down" | "back" | "flat" | "curled";
    teeth: "together" | "apart" | "showing";
    airflow: "voiced" | "voiceless";
  };
  tips: string[];
  nativeSoundUrl?: string;
  xpReward: number;
  prerequisites: string[];
}

export const PHONEMES: Phoneme[] = [
  // Level 1 - Basic Stops & Nasals (most common, easiest)
  {
    id: "p",
    symbol: "/p/",
    ipaSymbol: "p",
    name: "P Sound",
    example: "pen, cap, stop",
    exampleWord: "pen",
    level: 1,
    category: "stops",
    description: "A voiceless bilabial stop. Press lips together, then release with a puff of air.",
    mouthPosition: {
      lips: "closed",
      tongue: "flat",
      teeth: "together",
      airflow: "voiceless",
    },
    tips: [
      "Press both lips firmly together",
      "Hold briefly, then release with a small puff of air",
      "No voice — just air!",
      "Put your hand in front of your mouth to feel the puff",
    ],
    xpReward: 10,
    prerequisites: [],
  },
  {
    id: "b",
    symbol: "/b/",
    ipaSymbol: "b",
    name: "B Sound",
    example: "bat, cab, job",
    exampleWord: "bat",
    level: 1,
    category: "stops",
    description: "A voiced bilabial stop. Like /p/ but with voice added.",
    mouthPosition: {
      lips: "closed",
      tongue: "flat",
      teeth: "together",
      airflow: "voiced",
    },
    tips: [
      "Same as /p/ but add voice (vibration in throat)",
      "Press both lips together, then release",
      "Touch your throat — you should feel vibration",
      "Your vocal cords vibrate for /b/",
    ],
    xpReward: 10,
    prerequisites: ["p"],
  },
  {
    id: "m",
    symbol: "/m/",
    ipaSymbol: "m",
    name: "M Sound",
    example: "mat, ham, swim",
    exampleWord: "mom",
    level: 1,
    category: "nasals",
    description: "A voiced bilabial nasal. Lips closed, air flows through nose.",
    mouthPosition: {
      lips: "closed",
      tongue: "flat",
      teeth: "apart",
      airflow: "voiced",
    },
    tips: [
      "Close your lips gently",
      "Let air flow through your nose, not mouth",
      "Hum — that vibration is /m/!",
      "Touch your nose — you should feel it vibrate",
    ],
    xpReward: 10,
    prerequisites: [],
  },
  {
    id: "t",
    symbol: "/t/",
    ipaSymbol: "t",
    name: "T Sound",
    example: "top, cat, eight",
    exampleWord: "top",
    level: 1,
    category: "stops",
    description: "A voiceless alveolar stop. Tongue tip touches the ridge behind upper teeth.",
    mouthPosition: {
      lips: "slightly-open",
      tongue: "tip-up",
      teeth: "apart",
      airflow: "voiceless",
    },
    tips: [
      "Touch tongue tip to the ridge just behind your upper front teeth",
      "Release quickly with a puff of air",
      "No voice — just air!",
      "The tongue tip is key — not the back of the tongue",
    ],
    xpReward: 10,
    prerequisites: [],
  },
  {
    id: "d",
    symbol: "/d/",
    ipaSymbol: "d",
    name: "D Sound",
    example: "dog, add, bad",
    exampleWord: "dog",
    level: 1,
    category: "stops",
    description: "A voiced alveolar stop. Like /t/ but voiced.",
    mouthPosition: {
      lips: "slightly-open",
      tongue: "tip-up",
      teeth: "apart",
      airflow: "voiced",
    },
    tips: [
      "Same position as /t/ — tongue tip to ridge",
      "Add voice (vibration in throat)",
      "Touch throat — feel the difference from /t/",
      "Release with voice continuing",
    ],
    xpReward: 10,
    prerequisites: ["t"],
  },
  {
    id: "n",
    symbol: "/n/",
    ipaSymbol: "n",
    name: "N Sound",
    example: "no, sun, bin",
    exampleWord: "no",
    level: 1,
    category: "nasals",
    description: "A voiced alveolar nasal. Tongue tip up, air through nose.",
    mouthPosition: {
      lips: "slightly-open",
      tongue: "tip-up",
      teeth: "apart",
      airflow: "voiced",
    },
    tips: [
      "Touch tongue tip to ridge behind upper teeth",
      "Air flows through nose",
      "Voice is on (feel throat vibrate)",
      "Like /m/ but tongue is up instead of lips closed",
    ],
    xpReward: 10,
    prerequisites: ["m"],
  },
  // Level 2 - Fricatives
  {
    id: "f",
    symbol: "/f/",
    ipaSymbol: "f",
    name: "F Sound",
    example: "fish, off, laugh",
    exampleWord: "fish",
    level: 2,
    category: "fricatives",
    description: "A voiceless labiodental fricative. Upper teeth on lower lip.",
    mouthPosition: {
      lips: "slightly-open",
      tongue: "flat",
      teeth: "showing",
      airflow: "voiceless",
    },
    tips: [
      "Bring your upper front teeth gently onto your lower lip",
      "Push air through — creates friction sound",
      "No voice — just air friction",
      "Feel the air rushing past your teeth",
    ],
    xpReward: 15,
    prerequisites: ["p", "t"],
  },
  {
    id: "v",
    symbol: "/v/",
    ipaSymbol: "v",
    name: "V Sound",
    example: "van, love, live",
    exampleWord: "van",
    level: 2,
    category: "fricatives",
    description: "A voiced labiodental fricative. Like /f/ but voiced.",
    mouthPosition: {
      lips: "slightly-open",
      tongue: "flat",
      teeth: "showing",
      airflow: "voiced",
    },
    tips: [
      "Same position as /f/ — teeth on lower lip",
      "Add voice! Feel throat vibrate",
      "The buzzing sensation is correct",
      "Try: /f/ → /v/ to feel the voiced difference",
    ],
    xpReward: 15,
    prerequisites: ["f"],
  },
  {
    id: "th-v",
    symbol: "/ð/",
    ipaSymbol: "ð",
    name: "TH (voiced)",
    example: "the, this, that",
    exampleWord: "the",
    level: 2,
    category: "fricatives",
    description: "Voiced dental fricative. Tongue tip between teeth.",
    mouthPosition: {
      lips: "slightly-open",
      tongue: "tip-down",
      teeth: "showing",
      airflow: "voiced",
    },
    tips: [
      "Stick tongue tip gently between or just behind front teeth",
      "Push air through while voicing",
      "Feel the buzz — it's correct!",
      "The tongue doesn't need to stick far out",
    ],
    xpReward: 20,
    prerequisites: ["t", "d", "f"],
  },
  {
    id: "th-vl",
    symbol: "/θ/",
    ipaSymbol: "θ",
    name: "TH (voiceless)",
    example: "think, bath, math",
    exampleWord: "think",
    level: 2,
    category: "fricatives",
    description: "Voiceless dental fricative. Tongue tip between teeth, no voice.",
    mouthPosition: {
      lips: "slightly-open",
      tongue: "tip-down",
      teeth: "showing",
      airflow: "voiceless",
    },
    tips: [
      "Like /ð/ but no voice",
      "Tongue between/behind teeth",
      "Air only — no buzzing",
      "Think 'thick' vs 'this'",
    ],
    xpReward: 20,
    prerequisites: ["th-v", "f"],
  },
  // Level 3 - Sibilants & More Fricatives
  {
    id: "s",
    symbol: "/s/",
    ipaSymbol: "s",
    name: "S Sound",
    example: "sun, boss, ice",
    exampleWord: "sun",
    level: 3,
    category: "fricatives",
    description: "Voiceless alveolar fricative. Tongue near ridge, sharp hiss.",
    mouthPosition: {
      lips: "spread",
      tongue: "tip-up",
      teeth: "together",
      airflow: "voiceless",
    },
    tips: [
      "Tongue tip near (not touching) the ridge",
      "Teeth close together but not touching",
      "Create a sharp hissing sound",
      "Lips slightly spread — like a smile",
    ],
    xpReward: 15,
    prerequisites: ["t", "f"],
  },
  {
    id: "z",
    symbol: "/z/",
    ipaSymbol: "z",
    name: "Z Sound",
    example: "zoo, buzz, zone",
    exampleWord: "zoo",
    level: 3,
    category: "fricatives",
    description: "Voiced alveolar fricative. Like /s/ with voice.",
    mouthPosition: {
      lips: "spread",
      tongue: "tip-up",
      teeth: "together",
      airflow: "voiced",
    },
    tips: [
      "Same position as /s/",
      "Add voice — feel throat buzz",
      "The buzzing hiss is correct",
      "Try /s/ → /z/ to feel the voiced difference",
    ],
    xpReward: 15,
    prerequisites: ["s"],
  },
  {
    id: "sh",
    symbol: "/ʃ/",
    ipaSymbol: "ʃ",
    name: "SH Sound",
    example: "ship, wish, she",
    exampleWord: "ship",
    level: 3,
    category: "fricatives",
    description: "Voiceless postalveolar fricative. Rounded lips, hushing sound.",
    mouthPosition: {
      lips: "rounded",
      tongue: "tip-up",
      teeth: "together",
      airflow: "voiceless",
    },
    tips: [
      "Round your lips (like blowing a kiss)",
      "Tongue slightly further back than /s/",
      "The hushing sound is correct",
      "Tell someone to be quiet: shhh!",
    ],
    xpReward: 20,
    prerequisites: ["s"],
  },
  {
    id: "zh",
    symbol: "/ʒ/",
    ipaSymbol: "ʒ",
    name: "ZH Sound",
    example: "vision, measure, azure",
    exampleWord: "vision",
    level: 3,
    category: "fricatives",
    description: "Voiced postalveolar fricative. Like /ʃ/ with voice.",
    mouthPosition: {
      lips: "rounded",
      tongue: "tip-up",
      teeth: "together",
      airflow: "voiced",
    },
    tips: [
      "Same position as /ʃ/ but add voice",
      "Lips rounded, tongue back",
      "The buzzing hush is correct",
      "Think 'vision' — the 's' in the middle",
    ],
    xpReward: 20,
    prerequisites: ["sh", "z"],
  },
  // Level 4 - Approximants
  {
    id: "l",
    symbol: "/l/",
    ipaSymbol: "l",
    name: "L Sound",
    example: "lip, tell, bell",
    exampleWord: "lip",
    level: 4,
    category: "approximants",
    description: "A voiced lateral approximant. Tongue tip up, air around sides.",
    mouthPosition: {
      lips: "slightly-open",
      tongue: "tip-up",
      teeth: "apart",
      airflow: "voiced",
    },
    tips: [
      "Touch tongue tip to ridge behind upper teeth",
      "Air flows around the sides of the tongue",
      "Voice is on",
      "The tongue stays up while you voice",
    ],
    xpReward: 20,
    prerequisites: ["t", "d", "n"],
  },
  {
    id: "r",
    symbol: "/r/",
    ipaSymbol: "r",
    name: "R Sound",
    example: "red, car, fur",
    exampleWord: "red",
    level: 4,
    category: "approximants",
    description: "A voiced approximant. Tongue curled back slightly.",
    mouthPosition: {
      lips: "rounded",
      tongue: "curled",
      teeth: "apart",
      airflow: "voiced",
    },
    tips: [
      "Curl tongue tip slightly backward (retroflex)",
      "Lips slightly rounded",
      "Don't let tongue touch anything",
      "One of the hardest English sounds — be patient!",
    ],
    xpReward: 25,
    prerequisites: ["l"],
  },
  {
    id: "w",
    symbol: "/w/",
    ipaSymbol: "w",
    name: "W Sound",
    example: "wet, away, win",
    exampleWord: "wet",
    level: 4,
    category: "approximants",
    description: "A voiced labio-velar approximant. Rounded lips, back of tongue up.",
    mouthPosition: {
      lips: "rounded",
      tongue: "back",
      teeth: "apart",
      airflow: "voiced",
    },
    tips: [
      "Round and protrude lips (like saying 'oo')",
      "Quickly move to next vowel",
      "Back of tongue raised toward soft palate",
      "Feel the lips round, then quickly unround",
    ],
    xpReward: 15,
    prerequisites: ["b", "m"],
  },
  {
    id: "j",
    symbol: "/j/",
    ipaSymbol: "j",
    name: "Y Sound",
    example: "yes, you, yell",
    exampleWord: "yes",
    level: 4,
    category: "approximants",
    description: "A voiced palatal approximant. Tongue near palate.",
    mouthPosition: {
      lips: "spread",
      tongue: "tip-down",
      teeth: "apart",
      airflow: "voiced",
    },
    tips: [
      "Tongue middle arches toward roof of mouth",
      "Lips spread as if saying 'ee'",
      "Glide quickly into the next vowel",
      "Say 'ee' then add the next vowel",
    ],
    xpReward: 15,
    prerequisites: ["s", "n"],
  },
  // Level 5 - Affricates & Complex
  {
    id: "ch",
    symbol: "/tʃ/",
    ipaSymbol: "tʃ",
    name: "CH Sound",
    example: "chip, watch, beach",
    exampleWord: "chip",
    level: 5,
    category: "affricates",
    description: "A voiceless affricate. Combines /t/ + /ʃ/ quickly.",
    mouthPosition: {
      lips: "rounded",
      tongue: "tip-up",
      teeth: "together",
      airflow: "voiceless",
    },
    tips: [
      "Start with tongue in /t/ position",
      "Release into /ʃ/ — the 'sh' sound",
      "Lips round slightly",
      "It's two sounds blended: t + sh",
    ],
    xpReward: 25,
    prerequisites: ["t", "sh"],
  },
  {
    id: "j2",
    symbol: "/dʒ/",
    ipaSymbol: "dʒ",
    name: "J Sound",
    example: "jump, age, judge",
    exampleWord: "jump",
    level: 5,
    category: "affricates",
    description: "A voiced affricate. Combines /d/ + /ʒ/ quickly.",
    mouthPosition: {
      lips: "rounded",
      tongue: "tip-up",
      teeth: "together",
      airflow: "voiced",
    },
    tips: [
      "Like /tʃ/ but add voice",
      "Start with /d/, release into /zh/",
      "Feel the vocal cord vibration",
      "Think 'judge' — both J sounds",
    ],
    xpReward: 25,
    prerequisites: ["ch", "d", "zh"],
  },
  {
    id: "k",
    symbol: "/k/",
    ipaSymbol: "k",
    name: "K Sound",
    example: "cat, back, key",
    exampleWord: "cat",
    level: 5,
    category: "stops",
    description: "A voiceless velar stop. Back of tongue to soft palate.",
    mouthPosition: {
      lips: "slightly-open",
      tongue: "back",
      teeth: "apart",
      airflow: "voiceless",
    },
    tips: [
      "Back of tongue touches soft palate (back of roof)",
      "Release with puff of air",
      "No voice — just air",
      "Different from /t/ — tongue goes way back",
    ],
    xpReward: 20,
    prerequisites: ["t", "g"],
  },
  {
    id: "g",
    symbol: "/g/",
    ipaSymbol: "g",
    name: "G Sound",
    example: "go, big, dog",
    exampleWord: "go",
    level: 5,
    category: "stops",
    description: "A voiced velar stop. Like /k/ with voice.",
    mouthPosition: {
      lips: "slightly-open",
      tongue: "back",
      teeth: "apart",
      airflow: "voiced",
    },
    tips: [
      "Back of tongue to soft palate",
      "Add voice — feel throat vibrate",
      "Like /k/ but voiced",
      "Say /k/ then try adding voice",
    ],
    xpReward: 20,
    prerequisites: ["d", "k"],
  },
];

export const PHONEME_MAP = new Map(PHONEMES.map((p) => [p.id, p]));

export const LEVELS = [
  { level: 1, name: "Beginner", minXP: 0, color: "from-green-400 to-emerald-500", emoji: "🌱" },
  { level: 2, name: "Learner", minXP: 100, color: "from-blue-400 to-cyan-500", emoji: "📚" },
  { level: 3, name: "Practitioner", minXP: 300, color: "from-violet-400 to-purple-500", emoji: "🎯" },
  { level: 4, name: "Fluent", minXP: 600, color: "from-orange-400 to-red-500", emoji: "🔥" },
  { level: 5, name: "Master", minXP: 1000, color: "from-yellow-400 to-amber-500", emoji: "⭐" },
  { level: 6, name: "Expert", minXP: 1500, color: "from-pink-400 to-rose-500", emoji: "💎" },
  { level: 7, name: "Grandmaster", minXP: 2500, color: "from-red-400 to-pink-500", emoji: "👑" },
  { level: 8, name: "Legend", minXP: 4000, color: "from-amber-400 to-yellow-300", emoji: "🏆" },
];

export function getLevelFromXP(xp: number) {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXP) return LEVELS[i];
  }
  return LEVELS[0];
}

export function getXPToNextLevel(xp: number): { current: number; needed: number; percent: number } {
  const currentLevel = getLevelFromXP(xp);
  const currentIdx = LEVELS.findIndex((l) => l.level === currentLevel.level);
  if (currentIdx >= LEVELS.length - 1) return { current: xp, needed: xp, percent: 100 };
  const nextLevel = LEVELS[currentIdx + 1];
  const xpInLevel = xp - currentLevel.minXP;
  const xpNeeded = nextLevel.minXP - currentLevel.minXP;
  return {
    current: xpInLevel,
    needed: xpNeeded,
    percent: Math.min(100, Math.round((xpInLevel / xpNeeded) * 100)),
  };
}

export const DAILY_CHALLENGE_SETS = [
  { id: "dc1", phonemes: ["p", "b", "m"], title: "Lip Builders", description: "Master the bilabial sounds!", xpBonus: 30 },
  { id: "dc2", phonemes: ["t", "d", "n"], title: "Tip Attack", description: "Tongue tip precision!", xpBonus: 30 },
  { id: "dc3", phonemes: ["f", "v", "th-v"], title: "Friction Masters", description: "Conquer the fricatives!", xpBonus: 40 },
  { id: "dc4", phonemes: ["s", "z", "sh"], title: "Sibilant Squad", description: "Master the hissing sounds!", xpBonus: 40 },
  { id: "dc5", phonemes: ["l", "r", "w"], title: "Liquid Flow", description: "Flow through approximants!", xpBonus: 50 },
];

export type BadgeId = 
  | "first-phoneme" | "streak-3" | "streak-7" | "streak-30"
  | "level-2" | "level-5" | "level-8"
  | "all-level-1" | "all-level-2" | "all-level-3" | "all-level-4" | "all-level-5"
  | "perfect-session" | "100-practices" | "500-practices"
  | "daily-challenge" | "daily-challenge-week";

export interface Badge {
  id: BadgeId;
  name: string;
  description: string;
  emoji: string;
  rarity: "common" | "rare" | "epic" | "legendary";
}

export const BADGES: Badge[] = [
  { id: "first-phoneme", name: "First Sound", description: "Complete your first phoneme practice", emoji: "🎵", rarity: "common" },
  { id: "streak-3", name: "On a Roll", description: "3-day practice streak", emoji: "🔥", rarity: "common" },
  { id: "streak-7", name: "Week Warrior", description: "7-day practice streak", emoji: "⚡", rarity: "rare" },
  { id: "streak-30", name: "Unstoppable", description: "30-day practice streak", emoji: "💪", rarity: "legendary" },
  { id: "level-2", name: "Leveling Up", description: "Reach Level 2", emoji: "📈", rarity: "common" },
  { id: "level-5", name: "Halfway There", description: "Reach Level 5", emoji: "🏃", rarity: "rare" },
  { id: "level-8", name: "Legend Status", description: "Reach Level 8", emoji: "👑", rarity: "legendary" },
  { id: "all-level-1", name: "Foundation Built", description: "Master all Level 1 sounds", emoji: "🌱", rarity: "common" },
  { id: "all-level-2", name: "Friction Free", description: "Master all Level 2 sounds", emoji: "🌊", rarity: "rare" },
  { id: "all-level-3", name: "Sibilant Star", description: "Master all Level 3 sounds", emoji: "⭐", rarity: "rare" },
  { id: "all-level-4", name: "Approximation King", description: "Master all Level 4 sounds", emoji: "👌", rarity: "epic" },
  { id: "all-level-5", name: "Phoneme Legend", description: "Master ALL sounds!", emoji: "🏆", rarity: "legendary" },
  { id: "perfect-session", name: "Perfect Score", description: "100% accuracy in a session", emoji: "💯", rarity: "rare" },
  { id: "100-practices", name: "Centurion", description: "Complete 100 practice sessions", emoji: "💯", rarity: "rare" },
  { id: "500-practices", name: "Dedicated", description: "Complete 500 practice sessions", emoji: "🎖️", rarity: "epic" },
  { id: "daily-challenge", name: "Challenger", description: "Complete a daily challenge", emoji: "📅", rarity: "common" },
  { id: "daily-challenge-week", name: "Challenge Accepted", description: "Complete 7 daily challenges", emoji: "🗓️", rarity: "rare" },
];
