# Working on Brunei Padel League

Welcome. This guide gets you from a fresh clone to your first merged PR.
The rules every change must follow (for people and AI agents) are in [AGENTS.md](AGENTS.md). Read it first.

## 1. Setup (once)

You need Node 22 (what CI uses) and git.

```bash
git clone git@github.com:farrellsim/bruneipadel.git
cd bruneipadel
npm install
npm run dev
```

Phase 1 is front-end only and needs no environment variables. When Supabase arrives, copy `.env.local.example` to `.env.local` and ask the owner for development keys, sent privately and never in GitHub, chat logs or commits.

## 2. Daily flow

1. Start from an up-to-date `main`:
   ```bash
   git switch main && git pull
   git switch -c feat/short-topic
   ```
2. Make the change. Keep the PR to one topic.
3. Check it locally:
   ```bash
   npm run lint && npm run type-check && npm test
   ```
   For UI changes, check phone (375 px), desktop, 1440 and 1920 widths, and with reduced motion turned on.
4. Push your branch and open a PR into `main`. Fill in the template.
5. CI runs lint, type check, unit tests and the build. Fix anything red.
6. The owner reviews and merges. `main` is what goes to production on Vercel, so it must always be shippable.
7. After the merge, delete your branch and pull `main` before starting the next one.

**Never push to `main`, force-push a shared branch or merge your own PR.**

## 3. Working in parallel

- Say what you're picking up before you start, so two people don't change the same pages or files at once.
- If your branch falls behind, update it with `git pull --rebase origin main`. If that's hard, ask before forcing anything.
- Database migrations (from phase 2): only one open PR should add a migration at a time.

## 4. AI tools

Vibe-coding is fine. Your agent must follow [AGENTS.md](AGENTS.md). Codex loads AGENTS.md automatically; Claude Code loads CLAUDE.md, which imports AGENTS.md. Other tools: point them at AGENTS.md. You are responsible for what it writes, so read the diff before you push.

The plugins the team uses with Claude Code (Superpowers, Impeccable, Emil Kowalski's skills, Codex, Caveman) are listed in `.claude/settings.json`. When you open the project in Claude Code and trust the folder, it offers to install them. The `ui-ux-pro-max` skill ships inside the repo in `.claude/skills/` (its search script needs Python 3). The Codex plugin also needs the Codex CLI (`npm i -g @openai/codex`), signed in with `codex login`.

Check that your tool doesn't add AI co-author lines to commits or name branches after itself. Turn that off in its settings if it does.
