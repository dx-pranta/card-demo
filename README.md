# Sound Bank card freeze demo

A local React and TypeScript simulation for an agentic UI interview. Use Node 20.19 or newer and a local Codex CLI session.

```sh
npm ci
npm run dev
npm test
npm run typecheck
npm run lint
npm run build
```

From this repository, run `git worktree add --detach ../card-baseline baseline` to prepare a clean live workspace. Run `npm ci` there and start Vite on a separate port with `npm run dev -- --port 5174`. In that worktree, launch `codex`, review the project hook source, and approve project trust and hooks when prompted. Keep the completed checkout open on the default Vite port. Rehearse subagent delegation and confirm that a completed agent produces a local JSONL event before presenting.

The app opens on **Overview**, where you can see both synthetic debit cards and their current status. Use **Cards** (`/#cards`) to freeze or unfreeze either card, and **Activity** (`/#activity`) to review successful changes. Card status and activity persist while moving between pages and reset on reload.

[Walkthrough and paste-ready prompts](docs/Walkthrough.md)

[Verification and submission draft](docs/Handover.md)
