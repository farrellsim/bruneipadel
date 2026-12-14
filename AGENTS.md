# Rules for everyone working on Brunei Padel League (people and AI agents)

Claude Code, Codex and other coding agents read this file. If you work by hand, these rules apply to you too.
Setup, the daily flow and the handover guide are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Git and GitHub

- **Never push to `main`.** Work on a branch, open a PR into `main`, wait for CI to pass, and the owner (@farrellsim) reviews and merges.
- **Branch names:** `feat/…`, `fix/…`, `update/…`, `bugfix/…`, `chore/…`. Never `claude/…`, `codex/…` or anything that names an AI. If your tool creates a branch like that, rename it before the first push: `git branch -m feat/<topic>`.
- **PR titles start with the same type as the branch:** `feat: …`, `fix: …`, `update: …`, `bugfix: …`, `chore: …`, then a plain-English summary (for example `feat: rankings page with division tabs`).
- **No AI mentions in git or GitHub:** no `Co-Authored-By` AI trailers and no "Generated with …" lines in commits, PRs or branch names, even if your tool adds them by default.
- One topic per PR. Keep commits small, in plain English.
- Never commit secrets. `.env.local` stays out of git; add new variables to `.env.local.example` with a comment and no real value.

## How to work

- **Ask, don't guess.** If a CI run or deploy fails, read the failing step's log first. Ask the owner about product choices; for small details, pick a sensible default and say which one in the PR.
- **Think through the logic.** When a change touches data, check what else depends on it (rankings, player profiles, tournament pages, the dashboard) and enforce the rule in server code on every path, not only in the screen that usually does it. Never show a problem count without a way to see and fix the items.
- **Done means verified.** Run `npm run lint`, `npm run type-check` and `npm test`. For anything visible, open it in the browser and check it.

## Product rules (easy to break)

- **Only verified organizers submit results.** A player can never change their own matches, points or ranking. RallyPoints come from verified results only.
- **Rankings are a rolling 52 weeks of RallyPoints,** per division (Men's, Women's), and can be filtered by level (Bronze, Silver, Gold). They recalculate after each completed tournament.
- **External results count only once verified,** and then they count towards the official RallyPoints total.
- **Player IDs (`BPL-0001`…) are unique and never reused or renumbered.**
- **Authorization lives on the server.** Players edit only their own profile; organizers manage only their own tournaments; only admins approve organizers.

## Frontend

- The brand is fixed: the BPL roundel logo, the navy / blue / silver palette and the type in [DESIGN.md](DESIGN.md) (once it exists). Use its colours, type and components; don't invent new ones in a feature PR.
- **Motion has a job.** Animation should feel like padel (ball flight, court lines, the scoreboard), stay short, never block reading or tapping, and switch off under `prefers-reduced-motion`.
- **Check every change at phone width (375 px) and desktop,** plus 1440 and 1920 for empty space. Put before/after screenshots in UI PRs.
- **Editable must look editable:** inline fields need a visible resting cue (tint, outline or underline), stronger on hover and a ring on focus. Never hover-only.
- A "redesign" must look new. Show 2–3 directions to the owner before building one.

## Backend and database (Supabase, from phase 2)

- Phase 1 is front-end only: pages read sample data from one place so Supabase can replace it without touching the pages.
- Validate input at the route or server-action boundary.
- Schema changes go through Supabase migrations in `supabase/migrations`, tested locally first. Every table has Row Level Security on. Keep migrations additive where you can; never edit a migration that is already on `main`.
- Never connect to or change the production database or Vercel project by hand. Production is deployed from `main` only, after a merge.

## AI pairing (optional)

If you use both Claude Code and Codex, Claude leads (plans, writes the code, opens the PR) and Codex is the second opinion:
- before coding a large change, Codex reviews the plan;
- on a bug still unsolved after two real attempts, hand it to Codex;
- before opening a PR, run `codex review --base main`;
- for auth, payments or infra changes, run an adversarial Codex review.

Check each Codex finding against the code before acting on it. Agents never push to `main`, merge or force-push.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
