# 🔎 Daily Mystery

A daily 20-questions game: one hidden thing per day, the same for everyone. Ask an AI detective yes/no questions,
name the answer in as few as you can, and share a spoiler-free result grid. Free to play, no login.

**Live:** _add your Vercel link_ · Built with React, Vite, Vercel serverless functions, Groq (LLM).

## Design decisions
- **Answers never reach the browser.** Puzzles live in `api/_puzzles.js` (server only). The client only receives the category and hint.
- **The LLM cannot leak the answer.** It must reply with one of YES / NO / SOMETIMES / IRRELEVANT; the server parses that word and forwards only the word, so prompt-injection attempts have nothing to extract.
- **Built for free-tier limits.** Content is pre-written (no generation cost), identical questions are cached per day, questions are capped at 20 per game, and failures show a friendly retry message.
- **Daily loop:** shared daily puzzle (resets at midnight IST), streaks, shareable emoji result.
- **API key stays server-side** as a Vercel environment variable.

## Languages
English, Hindi, Hinglish, Telugu, Kannada, Tamil and Marathi. Players can switch language at the top of the page.
- UI text lives in `src/i18n.js`; puzzle translations (name, hint, accepted spellings) live in `I18N` at the bottom of `api/_puzzles.js`.
- Players can ask in native script or typed in English letters; the LLM understands both and always answers with one of four fixed English words, which the app shows in the player's language.
- Guesses accept the English name, the native name and romanized spellings (e.g. `chhatri`, `godugu`).
- Each non-English language's daily pool is the set of puzzles translated for it (currently 12 per language, so the cycle repeats every 12 days). **Adding a translation entry for a puzzle automatically adds it to that language's pool.**
- Translations should be reviewed by native speakers before you promote the game. Wrong or awkward hints hurt the experience.

## Abuse protection (free-tier safe)
The Groq free tier is shared by every player, so the server enforces limits (see `api/_limits.js`):
| Limit | Default | Env variable |
|---|---|---|
| Questions per browser per day | 20 | `PLAYER_DAILY_CAP` |
| Questions per network (hashed IP) per day | 120 | `IP_DAILY_CAP` |
| Guesses per network per day | 60 | `IP_GUESS_CAP` |
| Real Groq calls per day, everyone | 900 | `GLOBAL_DAILY_CAP` |
| Real Groq calls per minute, everyone | 25 | `RPM_CAP` |

- Counters live in Redis (Upstash through the Vercel Marketplace; reads `KV_REST_API_URL` / `KV_REST_API_TOKEN`). Without Redis, or if it fails, limits fall back to per-instance memory so the game never goes down.
- Identical questions are answered from a shared cache and cost no Groq quota. Questions the AI could not understand, and failed calls, are refunded.
- Raw IP addresses are never stored, only a salted hash. Set `IP_SALT` to your own random string.
- Set the daily and per-minute caps to match your current Groq free-tier limits.

## Run locally
```bash
npm install
npm i -g vercel
vercel dev          # runs the React app and the /api functions together
```
Create `.env` from `.env.example` and add a free key from console.groq.com.

## Deploy free
1. Push to GitHub. 2. Import the repo at vercel.com/new (framework: Vite is auto-detected).
3. Add environment variable `GROQ_API_KEY`. 4. Deploy. 5. In the project's **Analytics** tab, click Enable (free) to see real visitors.

## Ideas for v2
Firebase leaderboard and cross-device streaks, Hindi and Hinglish puzzles, a bigger puzzle bank, per-IP rate limiting, server-side guess counting.
