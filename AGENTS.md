# Sound Bank demo

Use synthetic fixtures only. Keep the app local and avoid adding payment, account, or identity integrations. Read the banking-ui and verify-demo skills. Follow docs/Walkthrough.md for delegation and human review. Run npm run typecheck, npm run lint, npm test, and npm run build before handover.

Start with [plan.md](plan.md) for the current state and remaining work, then read [HANDOFF.md](HANDOFF.md) for role ownership and handoff instructions.

Act as the lead for project tasks. Delegate scoped work or an independent review to subagents and own the final integration and verification. Use Orca worker tabs when available so the operator can follow the work. Keep the walkthrough's human review gates in place.

Before reading or changing a matching path, load the applicable project guidance:

- `src/**` or `index.html` — [React source and tests](.codex/instructions/react.md).
- `.codex/config.toml`, `.codex/hooks.json`, `.codex/rules/**`, or hook files under `scripts/` — [Codex configuration and hooks](.codex/instructions/hooks.md).

Keep real secrets out of the demo. Use synthetic fixtures or documented environment templates when working on configuration.

Before finishing a task that changes the project's scope, implementation status, blockers, or remaining work, update [plan.md](plan.md) in the same worktree. Record new verification evidence in [docs/Handover.md](docs/Handover.md) and link to it from the plan when it changes task status. For delegated work, the integrating agent owns the shared plan update. Edit this file when the standing workflow itself changes.
