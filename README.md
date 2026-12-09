# Dzair Formation Academy

Landing page, heavy machinery catalog, course schedule, and AI chat advisor for **Dzair Formation & Services**.

## Stack
- Vite 6 + React 19 + TypeScript
- React Router v7 (`/` · `/schedule` · `/machines` · `/machines/:id` · `/contact`)
- Framer Motion · Lucide React · `@google/generative-ai`

## Local Setup
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Build & Deployment Workflow (Vercel)
```bash
npm run build
```
- **`main` (Production):** Live production branch. Baseline release is tagged at `v1.0`.
- **`dev` (Staging / Live Preview):** Active development branch. Every push to `dev` triggers an automatic Vercel Preview URL without affecting production.
- **`vercel.json`:** Handles SPA rewrites so direct route refreshes work in production.
- **AI Chat & Logging:** Set `VITE_API_KEY` (and optionally `VITE_TELEGRAM_BOT_TOKEN` / `VITE_TELEGRAM_CHAT_ID`) in Vercel Environment Variables, and update the model ID in `services/geminiService.tsx` before enabling chat in production.

## Contributions & Access
- Direct pushes to `dev` / `main` and Vercel preview deployments are restricted to **authorized repository collaborators** only.
- External forks and unapproved pull requests do not receive project environment variables or preview deployments.
