# 🗣️ TruePhonetics v2 — Gamified Phonetics Learning

> Master English phonetics with Duolingo-style game mechanics, real-time mouth tracking, and daily challenges.

**Live:** [v2.truephonetics.com](https://v2.truephonetics.com)

## ✨ Features

### 🎮 Gamification
- **XP & Levels** — Earn XP for every practice session (8 levels from Beginner to Legend)
- **Streaks** — Daily practice streak tracking with fire animations
- **Badges** — 16 achievement badges (common, rare, epic, legendary)
- **Leaderboard** — Global rankings with podium display
- **Daily Challenges** — Rotating challenge sets with bonus XP rewards
- **Progress Map** — Visual skill tree unlocking harder sounds as you master easier ones

### 🎯 Learning
- **20+ Phonemes** — All major English consonants organized across 5 skill levels
- **Mouth Diagrams** — SVG mouth position visualizations for each sound
- **Real-time Feedback** — MediaPipe face mesh tracking (with graceful camera-free fallback)
- **Native Sound Playback** — Web Speech API pronunciation demos
- **Mastery System** — Each phoneme tracks mastery 0-100%
- **Prerequisite Unlocking** — Unlock harder sounds only after mastering prerequisites

### 📊 Progress
- **Session History** — Track accuracy and XP across sessions
- **Category Breakdown** — Progress by stops, fricatives, nasals, approximants, affricates
- **Sound Map** — Visual grid showing mastery status of all phonemes
- **Badge Collection** — Trophy case of earned achievements

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/yourusername/true-phonetics-v2.git
cd true-phonetics-v2

# Install
npm install

# Run locally
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

### Optional: Supabase (Cloud Sync + Real Leaderboard)

1. Create a [Supabase](https://supabase.com) project
2. Run this SQL:

```sql
create table user_progress (
  user_id text primary key,
  username text not null,
  total_xp integer default 0,
  current_streak integer default 0,
  longest_streak integer default 0,
  total_sessions integer default 0,
  earned_badges text[] default '{}',
  updated_at timestamptz default now()
);

-- Enable RLS
alter table user_progress enable row level security;
create policy "Public read" on user_progress for select using (true);
create policy "Owner update" on user_progress for all using (true);
```

3. Add your Supabase URL and anon key to `.env.local`

Without Supabase, all progress is stored locally in `localStorage`. Works fully offline!

## 🏗️ Architecture

```
src/
├── app/
│   ├── page.tsx          # Dashboard (home)
│   ├── learn/            # Learning map / phoneme browser
│   ├── practice/[id]/    # Individual phoneme practice
│   ├── challenges/       # Daily challenges
│   ├── progress/         # Progress tracking + badges
│   └── leaderboard/      # Global rankings
├── components/
│   ├── TopNav.tsx        # Navigation (desktop header + mobile tabs)
│   ├── MouthTracker.tsx  # MediaPipe + camera integration
│   ├── MouthDiagram.tsx  # SVG mouth position visualization
│   ├── PhonemeCard.tsx   # Phoneme card with mastery
│   ├── XPBar.tsx         # XP / level progress bar
│   ├── StreakBadge.tsx   # Streak flame badge
│   └── XPNotification.tsx # XP gain + level up + badge toasts
└── lib/
    ├── phonemeData.ts    # All phoneme data, levels, badges, challenges
    ├── gameStore.ts      # Zustand store (game state + actions)
    └── supabase.ts       # Optional Supabase client
```

## 📱 Tech Stack

| Tech | Use |
|------|-----|
| **Next.js 15** | App framework |
| **React 19** | UI components |
| **TailwindCSS v3** | Styling |
| **Zustand** | Game state management |
| **MediaPipe** | Face/mouth tracking |
| **Supabase** | Cloud database (optional) |
| **Framer Motion** | Animations |
| **canvas-confetti** | Celebration effects |
| **Web Speech API** | Pronunciation playback |

## 🎮 Phoneme Levels

| Level | Name | Sounds |
|-------|------|--------|
| 1 | Foundation | /p/ /b/ /m/ /t/ /d/ /n/ |
| 2 | Friction | /f/ /v/ /ð/ /θ/ |
| 3 | Sibilants | /s/ /z/ /ʃ/ /ʒ/ |
| 4 | Flow | /l/ /r/ /w/ /j/ |
| 5 | Mastery | /tʃ/ /dʒ/ /k/ /g/ |

## 🚢 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Or link to custom domain
vercel domains add v2.truephonetics.com
```

## 🧪 Local Development

```bash
npm run dev    # Start dev server
npm run build  # Production build
npm run lint   # Run linter
```

## 📄 License

MIT — Build upon it!

---

Made with ❤️ for phonetics education. True Phonetics v2 — because learning should be addictive.
