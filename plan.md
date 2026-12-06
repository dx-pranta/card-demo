# Sound Bank demo plan

Deliver a 15-minute Codex walkthrough that takes a mock banking change from analysis through implementation, independent review, fixes, and handover. The change lets a customer freeze and unfreeze one debit card independently of the other. Follow [the approved specification](docs/Specification.md) and [the walkthrough](docs/Walkthrough.md).

## Current state

| Git tag | Purpose |
| --- | --- |
| `baseline` | Two active mock cards and the reusable Codex workflow. |
| `red` | The acceptance test fails because the Freeze card action is missing. |
| `seeded-defect` | The same test catches an intentional defect that displays the updated status on both cards. |
| `completed` | Working feature and recorded verification. |

All four tags were replayed with their own source and the local dependencies. `baseline` and `completed` passed. `red` and `seeded-defect` failed the isolation test for the expected reasons. The hook handler previously passed a synthetic input check. See [checkpoint verification](docs/Handover.md#plan-audit).

## Customer site tasks

The [customer-site spec](docs/CustomerSiteSpec.md) is implemented. The app now has Overview, Cards, and Activity.

| Task | Completed work |
| --- | --- |
| A. Customer views | Overview summaries and the Activity list and empty state. |
| B. Navigation and card state | Customer routes and shared session state. |
| C. Automated tests | Navigation, cross-page state, activity ordering, and failed updates. |
| D. Submission docs | README entry points for the customer pages and interview material. |
| E. Independent verification | Browser checks and automated results are in the [handover](docs/Handover.md#customer-site-verification). |

The debit-card session refactor, accessibility fixes, and both project skill updates are integrated. The Sound Bank masthead stays visible on scroll. The original masthead verification passed nine tests, typecheck, lint, and build. See [masthead verification](docs/Handover.md#sticky-masthead).

The customer UI now has a dedicated Cards page and one shared status badge for Overview and Cards. See [refactor verification](docs/Handover.md#react-component-refactor).

An independent Orca review found the React structure sufficient for the demo. All 25 tests, typecheck, lint, and the production build passed on the reviewed working tree. See [React refactor verification](docs/Handover.md#react-component-refactor).

The project has a Codex secret-path guard and path-specific agent instructions. The guard passed synthetic tests and a live Codex check that denied a protected path and permitted a sample template. See [hook verification](docs/Handover.md#secret-path-hook-and-ownership-guidance).

Codex workspace settings and command-policy rules are configured for the demo. The walkthrough includes an offline rules check. See [configuration verification](docs/Handover.md#codex-configuration).

## Chromium smoke test

The Chromium Playwright suite covers Overview → Cards → Activity, independent card status, retained keyboard focus through freeze and unfreeze, newest-first activity, and session reset on reload. The project `e2e_tester` role owns browser-test work within its assigned scope. Run the three browser tests separately from Vitest with `npm run test:e2e`. See [Playwright verification](docs/Handover.md#chromium-smoke-test).

## Agent definitions to revisit

The three core project roles now document their workflow and expected handoff. See [role verification](docs/Handover.md#core-role-definitions).

The project has a concise `e2e_tester` under `.codex/agents/`. The global agents directory has concise `debug_detective` and `research_agent` definitions. Global `frontend_developer` still pins `gpt-6.2-sol` at medium effort and its sandbox and browser guidance were cleaned up. The project `analyst`, `implementer`, and `reviewer` already inherit model settings.

The operator found the three new definitions too far removed from the [upstream catalog](https://github.com/proflead/codex-agents-library/tree/ab1fbbbf45a578b736b83bcd45dbb82bf6b06aaf/.codex/agents). The proposed follow-up, pending direction, is to rebuild them from the upstream TOML files while preserving useful workflows, guidelines, and examples. Remove the older model and effort pins and the per-agent sandbox setting, and tailor only the project E2E role to the local Chromium suite and synthetic fixtures. Keep `e2e_tester` in the project and the other two global.

The expanded three-test Chromium suite and new project agent are published on main. All three Chromium tests, 25 Vitest tests, typecheck, lint, and build passed after the coverage expansion.

## Security audit follow-up

The independent security audit found no high-confidence application vulnerability. The Vitest upgrade to 4.1.12 was integrated into local `main` at `2d6a06d`. Both npm audits now report zero known vulnerabilities, and all regression checks passed on the current checkout. See [security audit and remediation evidence](docs/Handover.md#defensive-security-audit).

## Issue tracker setup

The Matt Pocock skills use [GitHub Issues](docs/agents/issue-tracker.md) and the [default triage labels](docs/agents/triage-labels.md). See [setup verification](docs/Handover.md#issue-tracker-setup).

## Activity filters

[Spec #7](https://github.com/dx-pranta/card-demo/issues/7) defines filtering Activity by debit card alongside change type. After operator approval, [ticket #8](https://github.com/dx-pranta/card-demo/issues/8) was integrated and verified on local `main` at `62e1c04`. The Orca worktree was removed. GitHub publication and issue closeout are pending. See [verification evidence](docs/Handover.md#activity-card-filter-review).

[Issue #3](https://github.com/dx-pranta/card-demo/issues/3) is integrated and verified on `feature/add-filter`. [Issue #4](https://github.com/dx-pranta/card-demo/issues/4) is integrated and verified on `feature/add-filter`. See [live-update verification](docs/Handover.md#live-updates-under-an-active-activity-filter). See [Activity filter verification](docs/Handover.md#activity-filter-verification).

[Ticket #6](https://github.com/dx-pranta/card-demo/issues/6) and its parent spec #5 are closed as completed after verification and publication on GitHub main. Commit `1e2f6b5` separates the route pages and groups the card components, and `5a20878` addresses the interface review. See [verification for ticket #6](docs/Handover.md#ticket-6-react-pages-and-components).

## Remaining rehearsal work

The two accessibility fixes from the design-system review are integrated into local main at `3506617`. The pending card action keeps its label and shows separate progress, and the navigation focus outline stays within the link. Sticky destination links and tighter Cards hero spacing remain optional. See [fix verification](docs/Handover.md#design-review-fixes).

The Orca worktree example is complete. A worker committed the [quick check guide](docs/DemoQuickCheck.md) on `worktree-demo`, and the lead reviewed and fast-forwarded that commit into `main`. See [integration evidence](docs/Handover.md#orca-worktree-example).

1. **Live delegation and human review.** Recreate the separate baseline worktree using the README. The prior rehearsal reached the expected red test, then a Codex usage limit interrupted live delegation. Replay the analyst decision, implementation, independent review, and seeded-defect fix using the walkthrough. The approved scope is simulated card status.
2. **Live subagent hook.** Verify that a real completed Codex subagent produces a new metadata-only `SubagentStop` record. Live `PreToolUse` secret-path enforcement has already been observed.
3. **Presentation accessibility.** Desktop and narrow layouts and keyboard card controls have browser evidence. Verify successful updates and errors with a live screen reader and record the results.
4. **Submission and invitation.** A draft exists in [Handover](docs/Handover.md#submission-draft). The [private GitHub repository](https://github.com/dx-pranta/card-demo) tracks the current committed `main`. Finalising the invitation requires the recipient and meeting details. Confirm reviewer access before sending.

See [HANDOFF.md](HANDOFF.md) for role ownership and operating instructions.
