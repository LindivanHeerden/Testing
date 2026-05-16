# Inner Circle

Personality typing + growth-journey platform. Web (Next.js) and mobile (Expo) clients sharing a Supabase backend.

## Structure

```
apps/
  web/        Next.js 15 app (App Router, Tailwind)
  mobile/     Expo / React Native app (scaffold)
packages/
  design-system/   Shared design tokens (colors, fonts, spacing)
  supabase/        Typed Supabase client + DB types
```

## Getting started

```bash
pnpm install
pnpm dev          # runs the web app on http://localhost:3000
```

## Environment variables

Copy `apps/web/.env.example` to `apps/web/.env.local` and fill in your Supabase project credentials.

## Roadmap

- [x] Monorepo scaffold
- [x] Design tokens package
- [x] Dashboard screen (web)
- [ ] Supabase schema (users, personality_types, growth_tracks, track_progress)
- [ ] Auth flow
- [ ] Onboarding quiz
- [ ] Growth track detail screens
- [ ] Mobile app (Expo) — same flows, shared tokens
