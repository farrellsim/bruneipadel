# Public site (phase 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the public pages of bruneipadelleague.com in Next.js with the same logo, colours and copy, a padel-themed intro and scroll motion, and a data layer Supabase can replace later.

**Architecture:** Next.js 16 App Router with Cache Components. Pages are server components that read from `src/lib/data` (async functions over typed sample data). Interactive and animated parts are small client components using `motion`. The intro runs on CSS keyframes so it plays before hydration, and is skipped for returning visits in the same tab session and under reduced motion.

**Tech Stack:** Next.js 16.5, React 19, Tailwind CSS 4, motion, next-themes, lucide-react, Vitest + Testing Library.

**Spec:** the owner's brief in chat (2026-12-15): recreate bruneipadelleague.com (exact colours, logo, content, features), upgrade the UI/UX with padel-specific motion that feels alive but stays professional; public pages first, Supabase later. Owner said to start building without a mockup round.

## Global Constraints

- Brand colours from the live site: background `hsl(222 47% 11%)`, deep navy `#070F21`, brand navy `#0E1A33`, card `hsl(217 33% 15%)`, primary blue `hsl(215 58% 50%)`, light blue `#60A5FA`, silver `hsl(215 18% 72%)`, border `hsl(215 28% 27%)`. Light theme uses the live site's `:root` values.
- Type: wide display face for headings (Archivo at width 125 stands in for Benzin until a web licence is confirmed; swapping is one CSS variable), Fira Code for labels, Inter for body.
- Copy is the live site's copy, word for word.
- Every animation respects `prefers-reduced-motion` and never delays reading or tapping.
- No AI names in branches, commits or PRs.

## Review Focus

- Rankings with tied points: equal points share a rank (1, 1, 3), ties sorted by name; test in `rankings.test.ts`.
- Search on rankings matches name, club or BPL ID case-insensitively, and the empty result shows a clear message.
- A player or tournament URL that doesn't exist shows the 404 page, not a crash.
- Placeholder club values typed by players ("NA", "None", "No club", "Any", "Not Applicable") display as no club.
- The intro never shows twice in one tab session and never shows with reduced motion.

---

### Task 1: Scaffold, tooling and CI
**Files:** `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.mts`, `.github/workflows/ci.yml`, `.claude/launch.json`
- [ ] `npm run lint`, `npm run type-check`, `npm test`, `npm run build` all pass on the empty app.

### Task 2: Data layer and ranking logic
**Files:** `src/lib/types.ts`, `src/lib/data/players.ts`, `src/lib/data/tournaments.ts`, `src/lib/data/index.ts`, `src/lib/rankings.ts`, `src/lib/rankings.test.ts`
**Interfaces (produces):** `getPlayers(): Promise<Player[]>`, `getPlayer(id): Promise<Player | null>`, `getFeaturedPlayers(): Promise<Player[]>`, `getTournaments(): Promise<Tournament[]>`, `getTournament(id)`, `rankPlayers(players, division): RankedPlayer[]`, `filterRanked(rows, { level, query }): RankedPlayer[]`, `displayClub(club): string | null`.
- [ ] Tests: tie ranks, name order on ties, division split, level filter, search by name/club/ID, placeholder clubs.

### Task 3: Theme, layout, header, footer
**Files:** `src/app/globals.css`, `src/app/layout.tsx`, `src/components/site/*`
- [ ] Dark by default, Appearance toggle (system / light / dark), sticky header that tucks in on scroll, footer with the big outlined wordmark and the live site's links.

### Task 4: Intro and home page
**Files:** `src/components/home/*`, `src/app/page.tsx`
- [ ] Intro: roundel ring draws, a ball bounces across the court line, logo lands, the screen splits along the net line to reveal the hero (about 2 s, click or key skips).
- [ ] Sections in the live order: hero, player journey (ball path draws with scroll), #1, upcoming tournaments, organizer call-out, featured players, join call-out.

### Task 5: Rankings
**Files:** `src/app/rankings/page.tsx`, `src/components/rankings/*`
- [ ] Division tabs with counts (`?division=Men|Women`), search, level filter, podium (2-1-3), table with movement, legend.

### Task 6: Tournaments, players, auth screens, 404
**Files:** `src/app/tournaments/**`, `src/app/players/[id]/page.tsx`, `src/app/(auth)/**`, `src/app/dashboard/page.tsx`, `src/app/organizer-apply/page.tsx`, `src/app/not-found.tsx`
- [ ] Tournaments list with empty state, tournament page, player profile (stats, achievements, RallyPoint history, external results), login and register screens (phase 1: no accounts yet, a clear notice on submit), dashboard and organizer-apply send visitors to login.

### Task 7: Verify and open the PR
- [ ] Lint, type-check, tests, build. Browser check at 375, 768, 1440, 1920, light and dark, reduced motion. Impeccable detect, Emil animation review. PR `feat: public site …` with screenshots.
