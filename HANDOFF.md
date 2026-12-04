# Agent handoff

Work from the repository root in `HCL_Demo/card-demo`. Read [plan.md](plan.md), the [approved specification](docs/Specification.md), and the [walkthrough](docs/Walkthrough.md). Use the tracked Codex role definitions under `.codex/agents/` and the banking-ui and verify-demo skills under `.agents/skills/`.

| Role | Owns | Hands back |
| --- | --- | --- |
| Main session | Delegation, human decisions, scope and integration | Approved scope, final evidence and open issues |
| Analyst | Requirement analysis and UI specification | Story, numbered acceptance criteria, UI states, architecture impact and unresolved policy questions |
| Implementer | Scoped app and test changes | Diff, targeted test results and remaining risks |
| Reviewer | Independent verification | Reproduction steps, affected criteria, findings and rerun results |

Assign one implementation owner per worktree. Use the approved criteria to resolve routine details. Bring ambiguous requirements or policy decisions to the human operator before coding the affected behavior. Keep fixture values synthetic, state local, and payment-processing claims out of the app.

Run `npm ci` in a fresh worktree. Run the affected test during iteration. Before handover, run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`. Update [the handover](docs/Handover.md) with commands actually run, results, findings, fixes, and open checks. Identify deliberate defects and synthetic hook input as rehearsal evidence.
