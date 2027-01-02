# Palawan Homes Agent Portal

[![CI](https://github.com/zanzers/Palawan-homes/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/zanzers/Palawan-homes/actions/workflows/ci.yml)

**Your Properties. Your Business. One Workspace.**

An AI-assisted workspace for real estate agents to manage property listings, create promotional content, publish to social media, and handle client communication in one place.

Palawan Homes also provides public agent property catalogs, allowing potential clients to discover properties and connect directly with real estate agents.

## Status

| Area | State |
|---|---|
| Authentication (login, splash, session cookies) | Working |
| Signup | UI done, backend pending |
| Dashboard shell (sidebar, mobile bottom nav, top bar, logout) | Working |
| Dashboard pages (listings, profile, publishing, messages, notifications, settings) | Placeholders |
| Public agent catalog | MVP in progress |
| Agent profile and public information | Working |
| Property listing queries | Working |
| Featured Properties | Working |
| Nearby Properties | Implemented, needs verification |
| Discover Properties | Working |
| Know Your Agent | Working |
| Catalog footer | Working |
| Search and filtering | Initial implementation |
| See All Properties | Pending |
| Property Details Page | Pending |
| Contact Agent form | Pending |
| Schedule Property Visit form | Pending |
| Route protection (`proxy.ts`) | Pending |
| AI, social publishing, Messenger inbox | Planned |

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js (App Router) + React + TypeScript | Framework and UI |
| Tailwind CSS v4 | Styling |
| Radix UI, class-variance-authority | Accessible UI primitives |
| Motion | Animations |
| Supabase (Auth + Postgres + Storage) | Authentication, database, and file storage |
| Lucide React, Sonner | Icons and notifications |
| Leaflet + OpenStreetMap | Property maps (planned) |
| ESLint | Linting (0 warnings allowed in CI) |



## Project Structure

```text
src/
├── app/
│   ├── (auth)/              login, signup
│   ├── (public)/            public agent catalog
│   │   ├── catalog/         agent catalog routes
│   │   ├── features/        catalog components and types
│   │   └── queries/         public catalog queries
│   ├── api/auth/            login and logout route handlers
│   └── dashboard/           protected agent workspace
├── components/
│   ├── auth/                forms, AuthLayout, submit hooks
│   ├── dashboard/           Sidebar, BottomNav, TopBar
│   ├── brand/               Wordmark, LoadingScreen
│   ├── splash/              intro animation
│   └── ui/                  reusable UI components
├── config/                  navigation configuration
├── lib/                     Supabase clients, API helpers, validation
├── services/                server-only business logic
└── types/                   shared TypeScript types
```

## Architecture

- **Server logic stays on the server.** Services in `src/services/` import `server-only` and are only reached through route handlers in `src/app/api/`.
- **Request flow:** form → hook → client helper → route handler → service → Supabase.
- **Public catalog:** server-side queries retrieve agent and property information using the appropriate Supabase client and access policies.
- **Public data separation:** the `public_agents` view exposes selected agent information instead of exposing private user records.
- **Navigation lives in one config** (`config/dashboard-nav.ts`) shared by the desktop sidebar and mobile bottom navigation.
- **Responsive layout:** sidebar on desktop (`lg` and up), bottom navigation on mobile.
- **Session persistence:** "Remember this device" controls whether the session cookie persists or ends with the browser session.

## Roadmap

### January 3, 2027 — Public Catalog MVP Completion

1. Implement See All Properties page.
2. Create a reusable property results component.
3. Connect search results and See All to the reusable component.
4. Build the complete Property Details page.
5. Add Contact Agent inquiry form.
6. Add Schedule Property Visit form.
7. Associate inquiries and visit requests with the selected property and agent.
8. Implement form validation and submission handling.
9. Test catalog navigation, search, filtering, and property details.
10. Verify responsive behavior and public access.
11. Run ESLint and production build.
12. Review and clean up the completed catalog MVP.

### Future Development

1. Route protection with `proxy.ts`.
2. Signup backend (create the `users` row).
3. Forgot password.
4. Listing management (create, edit, delete, images, Leaflet location picker).
5. Agent profile management.
6. AI-assisted listing creation (provider fallback: primary → secondary → manual).
7. Publishing management (captions, drafts, status tracking).
8. Outbound messages and notifications.
9. Settings (theme, connected accounts).
10. Social publishing and Messenger inbox integrations.

## Principles

- **Agent first:** Build around an agent's daily work.
- **Manual fallback:** Essential workflows never depend on AI being available.
- **Modular:** Keep integrations isolated in services, and don't couple the UI to a single provider.
- **Incremental:** Build and ship in small steps.
- **Client focused:** Make public property discovery and agent communication straightforward.
- **Secure by design:** Keep private account information separate from publicly accessible information.