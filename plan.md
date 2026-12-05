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

The debit-card session refactor, accessibility fixes, and both project skill updates are present in the current working tree. The Sound Bank masthead stays visible on scroll. The current app passed all nine tests, typecheck, lint, and the production build. See [masthead verification](docs/Handover.md#sticky-masthead).

The customer UI now has a dedicated Cards page and one shared status badge for Overview and Cards. See [refactor verification](docs/Handover.md#react-component-refactor).

An independent Orca review found the React structure sufficient for the demo. All 25 tests, typecheck, lint, and the production build passed on the reviewed working tree. See [React refactor verification](docs/Handover.md#react-component-refactor).

The project has a Codex secret-path guard and path-specific agent instructions. The guard passed synthetic tests and a live Codex check that denied a protected path and permitted a sample template. See [hook verification](docs/Handover.md#secret-path-hook-and-ownership-guidance).

Codex workspace settings and command-policy rules are configured for the demo. The walkthrough includes an offline rules check. See [configuration verification](docs/Handover.md#codex-configuration).

## Chromium smoke test

The Chromium Playwright smoke test is merged into `main` at `03667eb`. It covers Overview → Cards → Activity, keyboard freeze, card isolation, and retained focus. Run it separately from Vitest with `npm run test:e2e`. See [Playwright verification](docs/Handover.md#chromium-smoke-test).

## Remaining rehearsal work

The Orca worktree example is complete. A worker committed the [quick check guide](docs/DemoQuickCheck.md) on `worktree-demo`, and the lead reviewed and fast-forwarded that commit into `main`. See [integration evidence](docs/Handover.md#orca-worktree-example).

1. **Live delegation and human review.** Recreate the separate baseline worktree using the README. The prior rehearsal reached the expected red test, then a Codex usage limit interrupted live delegation. Replay the analyst decision, implementation, independent review, and seeded-defect fix using the walkthrough. The approved scope is simulated card status.
2. **Live subagent hook.** Verify that a real completed Codex subagent produces a new metadata-only `SubagentStop` record. Live `PreToolUse` secret-path enforcement has already been observed.
3. **Presentation accessibility.** Desktop and narrow layouts and keyboard card controls have browser evidence. Verify successful updates and errors with a live screen reader and record the results.
4. **Submission and invitation.** A draft exists in [Handover](docs/Handover.md#submission-draft). The [private GitHub repository](https://github.com/dx-pranta/card-demo) has been created. Publishing `main` and the rehearsal tags is pending because this session cannot approve `git push`. Finalising the invitation requires the recipient and meeting details. Confirm reviewer access before sending.

See [HANDOFF.md](HANDOFF.md) for role ownership and operating instructions.
