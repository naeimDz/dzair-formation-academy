# Dzair Formation Academy

Landing page, heavy machinery catalog, course schedule, lead capture, and training advisor for **Dzair Formation & Services**.

## Stack
- Vite 6 + React 19 + TypeScript (`strict`)
- Tailwind CSS v4 (`@tailwindcss/vite`, `@tailwindcss/typography`)
- React Router v7 (lazy-loaded routes + 404 fallback)
- Vercel Serverless Functions (`api/chat.ts`, `api/contact.ts`)
- Framer Motion · Lucide React · `@google/generative-ai` (server-side only)

## Project Structure
```text
api/               Vercel Serverless Functions (/api/chat, /api/contact)
public/            Static assets (favicon)
src/
  assets/          Media and machine imagery
  components/      Layout, common UI, and landing page sections
  data/            Centralized catalog, courses, FAQ, and site metadata
  hooks/           Client hooks
  pages/           Route pages
  services/        API client wrappers
  types/           TypeScript interfaces
```

## Local Setup
```bash
npm install
cp .env.example .env.local
```
- Frontend only: `npm run dev`
- Full stack with `/api/*` serverless routes: `npx vercel dev`
- Typecheck & production build: `npm run typecheck && npm run build`

## Build & Deployment Workflow (Vercel)
- **`main` (Production):** Live production branch. Baseline release is tagged at `v1.0`.
- **`dev` (Staging / Live Preview):** Active development branch. Every push to `dev` triggers an automatic Vercel Preview URL without affecting production.
- **`vercel.json`:** Handles SPA rewrites while excluding `/api/*` serverless endpoints.
- **Server-side Env Vars (Vercel Dashboard):** Set `GEMINI_API_KEY`, `GEMINI_MODEL` (defaults to `gemini-2.5-flash`), and optionally `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID`. None of these secrets are bundled into the client.

## Contributions & Access
- Direct pushes to `dev` / `main` and Vercel preview deployments are restricted to **authorized repository collaborators** only.
- External forks and unapproved pull requests do not receive project environment variables or preview deployments.
