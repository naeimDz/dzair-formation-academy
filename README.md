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

## Build & Vercel
```bash
npm run build
```
- `vercel.json` handles SPA rewrites so direct route refreshes work in production.
- For live previews without touching production, work on a separate branch (e.g. `dev`) — Vercel generates a preview URL automatically on push.
- To enable the AI chat widget, set an active `VITE_API_KEY` in Vercel Environment Variables and update the model ID in `services/geminiService.tsx` if needed.
