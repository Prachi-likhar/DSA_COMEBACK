# DSA Quest

A friendly, mobile-first, installable PWA that helps college students practise Data Structures & Algorithms consistently.

## Key Features (Phase 1)
- **Frictionless Personal Account** — No login/logout screens or passwords. Just enter your name once (plus an optional email to recognise your profile across devices); a long-lived JWT stays saved silently on your device, and your avatar/name/stage are always visible in the top bar.
- **Placement Quiz** — Short 6-question check-in assigns your starting stage: **Beginner**, **Explorer**, **Builder**, or **Challenger**.
- **Daily Check-in ("How much time do you have today?")**
  - `0 min`: 2-minute summary of past topics (or a tiny intro for brand-new users) — keeps your streak alive!
  - `15 min`: Summary/intro + 3-question mini quiz
  - `30 min`: 1 practice question + 1 revision card
  - `60 min`: Short lesson + 2 practice questions
  - `120+ min`: Lesson + 3 practice questions + 1 challenge
- **Quest Map (All 27 Topics)** — Language Basics, Complexity, Maths, Arrays, Strings, Sorting, Searching, Hashing (full lessons, 5-question quizzes, revision cards, and LeetCode links), plus the remaining 19 topics marked **Coming soon**.
- **Adaptive Question Sorter** — LeetCode links for unlocked topics sorted by difficulty, then acceptance rate (higher first). After solving, mark **Easy / Okay / Struggled** and whether hints were used, and the next recommendation adapts. **No problem statements are copied.**
- **4-Rule Topic Mastery** — A topic becomes **Covered** when:
  1. Lesson read
  2. Quiz score 4/5 or better
  3. 5 questions solved (at least 2 without hints)
  4. 1 revision solved 3+ days after your first study
- **Offline Revision Cards** — One card per topic (key idea, pattern to spot, C++ example, common mistakes, "why am I learning this?", editable "what I learned"), synced automatically to **IndexedDB** so they work fully offline.
- **Forgiving Streak & Streak Freezes** — Short missed days are auto-forgiven with freezes (earn more at 7-day milestones, max 3).
- **Comeback Mode** — After 3+ missed days, starts with **one very easy question** and shows **no backlog**.
- **Report a Mistake** — Available on every lesson and revision card, saved directly to MongoDB.
- **UI** — Clean, playful, rounded cards, single Indigo accent colour (`#4F46E5`), light/dark mode, subtle animations, and one big **"Today's task"** button on Home.

## Project Structure
- `server/` — Node.js + Express + Mongoose API (deploy to **Render**)
- `client/` — React + Vite + Tailwind + `vite-plugin-pwa` (deploy to **Vercel**)

## Local Setup

### 1. Backend (`server`)
```bash
cd server
cp .env.example .env
# Edit .env and set MONGODB_URI and JWT_SECRET
npm install
npm run seed    # Seeds all 27 topics (8 full Beginner) + LeetCode links
npm run dev     # Starts API on http://localhost:5000
```

### 2. Frontend (`client`)
```bash
cd client
cp .env.example .env
# Default VITE_API_URL=http://localhost:5000/api
npm install
npm run dev     # Starts app on http://localhost:5173
```

## Deployment Guide

### MongoDB Atlas
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Add a database user and allow network access (`0.0.0.0/0` for Render free tier).
3. Copy your connection string (`mongodb+srv://...`) into `MONGODB_URI`.

### Backend on Render
1. Push this repo to GitHub.
2. On [Render](https://render.com), click **New → Web Service** and connect the repo.
3. Set:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add Environment Variables from `server/.env.example`:
   - `MONGODB_URI`
   - `JWT_SECRET` (long random string)
   - `CLIENT_URL` (your Vercel URL, e.g. `https://dsa-quest.vercel.app`)
   - `NODE_ENV=production`
5. Run the seed once from Render Shell or locally pointing at the same `MONGODB_URI`:
   ```bash
   npm run seed
   ```
6. Verify `https://<your-render-url>/api/health` returns `{ "ok": true }`.

### Frontend on Vercel
1. On [Vercel](https://vercel.com), click **Add New → Project** and import the same repo.
2. Set:
   - **Root Directory**: `client`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add Environment Variable:
   - `VITE_API_URL=https://<your-render-url>/api`
4. Add a `vercel.json` rewrite if refreshing nested routes (included below in `client/vercel.json`).
5. Deploy! Open on your phone and tap **Add to Home Screen** to install as a PWA.

## Phase 2 (Planned Next)
- Morning push reminders at a user-selected time, triggered by an external cron service (e.g., cron-job.org) with `CRON_SECRET` so Render free-tier sleep won't miss reminders.
- Living Summary: type something new you learned on a revision card, let server-side AI (`GEMINI_API_KEY`) suggest a deduplicated update and flag doubtful points, and save only after user approval.
