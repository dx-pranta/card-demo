# Sound Bank

Sound Bank is a local React and TypeScript application for exploring debit-card controls and AI-assisted software delivery. **Overview** shows two synthetic debit cards, **Cards** (`/#cards`) lets you freeze or unfreeze each card independently, and **Activity** (`/#activity`) lists successful changes. Status and activity persist across navigation and reset on reload.

The application runs entirely in the browser with synthetic fixtures. It requires no backend, account, API keys, or environment variables. [Card-freeze specification](docs/Specification.md)

## Quick start

Use Node.js 20.19 or newer (Node 24 recommended) and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`. Stop the server with Ctrl+C. To use a specific port, run `npm run dev -- --port 5174`.

## Reproduce the demo

### Run the app and tests

Clone this private repository using a GitHub account with access. Use Git, Node.js 20.19 or newer (Node 24 recommended), and npm. Follow [Quick start](#quick-start) to run the app and [Test and build](#test-and-build) to verify it. Install Chromium with `npx playwright install chromium` before running the browser suite. The app uses synthetic data and runs without API keys.

### Replay the test-driven checkpoints

From the repository root, fetch the tags and run the baseline suite in a separate worktree.

```sh
git fetch --tags origin
git worktree add --detach ../card-baseline baseline
(cd ../card-baseline && npm ci && npm test)
```

Repeat the last two commands for each remaining tag, replacing `baseline` with the tag name in both the directory and the Git ref. Git, Node.js, and npm are sufficient for this replay.

| Tag | Expected result |
| --- | --- |
| `baseline` | The existing tests pass. |
| `red` | The isolation test fails because the Freeze action is missing. |
| `seeded-defect` | The same test fails because Travel debit incorrectly shows Frozen. |
| `completed` | The tests pass, including the isolation test. |

### Replay live Codex delegation

Use an authenticated Codex CLI session with available usage. Launch it in the baseline worktree, review the project's hook configuration, and approve project and hook trust when prompted. The `analyst`, `implementer`, and `reviewer` roles and the `banking-ui` and `verify-demo` skills are included in the checkout. Follow the plain-language prompts and human review steps in the [15-minute walkthrough](docs/Walkthrough.md).

### Run the full ticket workflow

Install the [Matt Pocock skills for Codex](https://github.com/mattpocock/skills#installation-30-second-setup). The workflow uses `grill-with-docs` (which calls `grilling` and `domain-modeling`), `to-spec`, `to-tickets`, `implement`, `tdd`, and `code-review`. Include `implement-spec` for whole-spec coordination. The [tracker and triage configuration](docs/agents/issue-tracker.md) is already in the repo.

Use Orca for the worker tabs and worktrees described in the [handoff](HANDOFF.md#worktree-workflow). Publishing and closing tickets require an authenticated GitHub CLI (`gh`) and write access to the configured tracker. Verify the target with `gh repo view` before publishing.

## Codebase map

| Area | Where to look |
| --- | --- |
| App shell and navigation | [src/App.tsx](src/App.tsx) renders the shared layout and hash-based routes. |
| Card fixtures and session state | [src/cards.ts](src/cards.ts) defines card data and the simulated updater. [src/useCardSession.ts](src/useCardSession.ts) manages per-card updates and activity. |
| Customer pages | [OverviewPage](src/pages/OverviewPage.tsx) shows card summaries, [CardsPage](src/pages/CardsPage.tsx) provides card controls, and [ActivityPage](src/pages/ActivityPage.tsx) lists and filters session activity. |
| Card components | [CardPanel](src/components/CardPanel.tsx) renders an individual card and its controls. Overview and CardPanel share [CardStatusBadge](src/components/CardStatusBadge.tsx). |
| Tests | [src/](src/) contains Vitest and Testing Library UI tests, [e2e/](e2e/) contains Playwright journeys, and [scripts/](scripts/) contains Codex hook handlers and guard tests. |
| Project docs | [GLOSSARY.md](GLOSSARY.md) defines domain terms, [plan.md](plan.md) tracks current work, and [docs/Handover.md](docs/Handover.md) records verification evidence. |

## AI-assisted development

Start an agent session at the repository root. Read [AGENTS.md](AGENTS.md) and [HANDOFF.md](HANDOFF.md) before delegating changes. To follow the complete workflow below, use Codex with the Matt Pocock skills installed, Orca for worker worktrees, and an authenticated GitHub CLI with access to the configured tracker. Check the GitHub target with `gh repo view` before publishing. These tools are only needed for the contribution workflow.

### From feature request to verified change

| Stage | How it works | What to inspect |
| --- | --- | --- |
| Discuss | Use `$grill-with-docs` to resolve behaviour and policy questions with the operator. The local `analyst` can inspect the baseline and propose observable criteria. | Agreed scope, domain terms in [GLOSSARY.md](GLOSSARY.md), and any open decisions. |
| Specify | Use `$to-spec` to turn the discussion into one spec. Review the proposed testing approach before publishing. | GitHub spec issue with user stories, scope, and testing decisions. |
| Break down | Use `$to-tickets #<spec>` to propose verifiable implementation slices and blockers. Publish the tickets after the operator approves the breakdown. | Linked tickets with acceptance criteria, dependencies, and the `ready-for-agent` label. |
| Implement | Use `$implement #<ticket>` for an approved ticket. The lead assigns the scoped change to the local `implementer`. Use `$implement-spec` to coordinate a whole spec across tickets. | Worker branch, scoped commit, and test results. |
| Review | The implementation skill calls `$code-review`. A separate review can also be run with the base ref and ticket. Standards and spec reviewers check repo conventions and acceptance criteria independently. | Findings, follow-up fixes, and rerun results. |
| Integrate | The operator approves integration. The lead integrates the reviewed changes, verifies the target branch, and removes the clean worker worktree. | Integrated commit, verification evidence, and cleanup result. |

The tracker is GitHub Issues. [Tracker setup](docs/agents/issue-tracker.md) · [Triage labels](docs/agents/triage-labels.md)

### Parallel work and the approval gate

Approved, unblocked tickets get separate branches and Orca worktrees. Independent tickets can run in parallel with clear file ownership. Dependent tickets wait for their prerequisites to be integrated. The worker commits the scoped change and reports it to the lead.

**Ready for review** means the lead has reviewed the change and can show you the commit, check results, and open issues. The worktree stays available for inspection or revisions. **Done** means you approved integration, the lead verified the target branch, and the worker's changes are accounted for. The lead then removes the clean worktree through Orca. [Worktree workflow](HANDOFF.md#worktree-workflow)

### What guides the agents

- [AGENTS.md](AGENTS.md) gives each session project constraints, path-specific guidance, and verification commands.
- [HANDOFF.md](HANDOFF.md#local-codex-roles) maps the six local roles to their responsibilities. The core roles are `analyst`, `implementer`, and `reviewer`. The lead can bring in `e2e_tester`, `design_system`, or `security_auditor` when the task calls for it. Workers report the role they actually loaded.
- [banking-ui](.agents/skills/banking-ui/SKILL.md) guides the fictional banking UI and its accessibility behaviour. [verify-demo](.agents/skills/verify-demo/SKILL.md) guides independent verification and how to report evidence.
- The Codex demo includes a secret-path guard, command rules that prompt for ordinary pushes and forbid configured force-push forms, and a metadata-only subagent completion logger. The [walkthrough](docs/Walkthrough.md) shows how to demonstrate these controls, and the [handover](docs/Handover.md#secret-path-hook-and-ownership-guidance) records which hook checks were observed live.

The feature workflow uses separately installed Matt Pocock skills. The repo includes their tracker configuration, the local Codex role definitions, and the two Sound Bank skills.

## Test and build

Run checks from the repository root after `npm ci`. They can run in a separate terminal while the dev server is open.

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Check TypeScript types. |
| `npm run lint` | Run ESLint. |
| `npm test` | Run the Vitest UI and hook-handler tests. |
| `npm run build` | Build the static site into `dist/`. |
| `npm run test:e2e` | Run the Chromium customer journeys in a real browser. |

Run the first four checks before handover. Run the browser suite when changing customer journeys or navigation.

### Chromium smoke test

The browser test starts its own local Vite server on `127.0.0.1:4175`. Leave that port free. Run these commands from the repository root.

```sh
npm ci
npx playwright install chromium
npm run test:e2e
```

Use `npm run test:e2e -- --headed` to watch the keyboard interaction. Failed runs retain a trace under `test-results/`. Run `npm test` for the separate Vitest suite.

## Tagged interview rehearsal

The tags let an interviewer follow the original card-freeze workflow independently of any new ticket. Start at `baseline`, use `red` to see the test fail because the Freeze action is missing, use `seeded-defect` to show that the isolation test catches the second card incorrectly showing Frozen, and use `completed` for the working result.

From this repository, run `git worktree add --detach ../card-baseline baseline` to prepare a clean live workspace. Run `npm ci` there and start Vite on a separate port with `npm run dev -- --port 5174`. In that worktree, launch `codex`, review the project hook source, and approve project trust and hooks when prompted. Keep the completed checkout open on the default Vite port. Rehearse subagent delegation and confirm that a completed agent produces a local JSONL event before presenting.

[Walkthrough and paste-ready prompts](docs/Walkthrough.md)

[Verification and submission draft](docs/Handover.md) · [Open rehearsal checks](plan.md#remaining-rehearsal-work)
