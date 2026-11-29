[![CI](https://github.com/zanzers/Palawan-homes/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/zanzers/Palawan-homes/actions/workflows/ci.yml)

# Palawan Homes Agent Portal

**Your Properties. Your Business. One Workspace.**

An AI-assisted workspace for real estate agents to manage property listings, create promotional content, publish to social media, and handle client communication in one place.

## Status

| Area | State |
|---|---|
| Authentication (login, splash, session cookies) | Working |
| Signup | UI done, backend pending |
| Dashboard shell (sidebar, mobile bottom nav, top bar, logout) | Working |
| Dashboard pages (listings, profile, publishing, messages, notifications, settings) | Placeholders |
| Route protection (`proxy.ts`) | Pending |
| AI, social publishing, Messenger inbox | Planned |

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js (App Router) + React + TypeScript | Framework and UI |
| Tailwind CSS v4 | Styling |
| Radix UI, class-variance-authority | Accessible UI primitives |
| Motion | Animations |
| Supabase (Auth + Postgres) | Authentication and database |
| Lucide React, Sonner | Icons, toasts |
| Leaflet + OpenStreetMap | Property maps (planned) |
| ESLint | Linting (0 warnings allowed in CI) |

## Getting Started

```bash
npm install
```

Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-or-publishable-key
```

Run the dev server and open http://localhost:3000:

```bash
npm run dev
```

| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run lint` | Lint (fails on warnings) |
| `npm run build` | Production build and type check |

## Supabase Setup

Login and the dashboard read the signed-in user's own rows, so Row Level Security needs these policies:

```sql
create policy "read own profile" on public.users
  for select using (auth.uid() = id);

create policy "read own role" on public.user_roles
  for select using (auth.uid() = user_id);
```

Main tables: `users`, `user_roles`, `profile_info`, `profile_social`, `listings`, `developers`, `conversations`, `messages`, `usage_events`. `users.id` matches `auth.users.id`.

## Project Structure

```text
src/
├── app/
│   ├── (auth)/              login, signup
│   ├── api/auth/            login and logout route handlers
│   └── dashboard/           protected agent workspace
├── components/
│   ├── auth/                forms, AuthLayout, submit hooks
│   ├── dashboard/           Sidebar, BottomNav, TopBar
│   ├── brand/               Wordmark, LoadingScreen
│   ├── splash/              intro animation
│   └── ui/                  Button, Input, Checkbox, Label, LoadingButton
├── config/                  navigation config (dashboard-nav.ts)
├── lib/                     supabase clients, API helpers, validation, animations
├── services/                server-only business logic (auth)
└── types/
```

## Architecture

- **Server logic stays on the server.** Services in `src/services/` import `server-only` and are only reached through route handlers in `src/app/api/`.
- **Request flow:** form → hook (`useLoginSubmit`) → client helper (`lib/api/auth.ts`) → route handler → service → Supabase.
- **Navigation lives in one config** (`config/dashboard-nav.ts`) shared by the desktop sidebar and the mobile bottom bar.
- **Layout:** sidebar on desktop (`lg` and up), bottom navigation on mobile.
- **"Remember this device"** controls whether the session cookie persists or ends with the browser session.

## Roadmap

1. Route protection with `proxy.ts` (redirect signed-out users to `/login`, signed-in users away from `/login`)
2. Signup backend (create the `users` row)
3. Forgot password
4. Listing management (create, edit, delete, images, Leaflet location picker)
5. Agent profile
6. AI-assisted listing creation (provider fallback: primary → secondary → manual)
7. Publishing management (captions, drafts, status tracking)
8. Outbound messages and notifications
9. Settings (theme, connected accounts)
10. Social publishing and Messenger inbox integrations

## Principles

- **Agent first:** build around an agent's daily work.
- **Manual fallback:** essential workflows never depend on AI being available.
- **Modular:** keep integrations isolated in services, and don't couple the UI to a single provider.
- **Incremental:** build and ship in small steps.