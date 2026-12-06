# Sound Bank

Sound Bank is a local React and TypeScript application for exploring debit-card controls and AI-assisted software delivery. **Overview** shows two synthetic debit cards, **Cards** (`/#cards`) lets you freeze or unfreeze each card independently, and **Activity** (`/#activity`) lists successful changes. Status and activity persist across navigation and reset on reload.

The application runs entirely in the browser with synthetic fixtures. It requires no backend, account, API keys, or environment variables. [Card-freeze specification](docs/Specification.md)

## Quick start

You’ll need Git, Node.js 20.19 or newer (Node 24 recommended), npm, and a GitHub account with access to this private repository. Authenticate Git with that account before cloning.

```sh
git clone https://github.com/dx-pranta/card-demo.git
cd card-demo
npm ci
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`. Stop the server with Ctrl+C. To use a specific port, run `npm run dev -- --port 5174`.

## Reproduce the demo

### Run the app and tests

Follow [Quick start](#quick-start) and [Test and build](#test-and-build). To try the main customer flow, open **Cards**, freeze **Everyday debit**, and confirm **Travel debit** stays Active. Open **Activity** to see the entry and try filtering by card and change type. Reload to start a fresh session.

### Replay the test-driven checkpoints

This replay uses Git, Node.js, and npm. From the repository root, fetch the tags and run the baseline suite in a separate worktree.

```sh
git fetch --tags origin
git worktree add --detach ../card-baseline baseline
(cd ../card-baseline && npm ci && npm test)
```

Run the remaining checkpoints from the same repository root. Install dependencies in each worktree so it uses its own lockfile. The `red` and `seeded-defect` test commands should exit with a failure, as shown below.

```sh
git worktree add --detach ../card-red red
(cd ../card-red && npm ci && npm test)
git worktree add --detach ../card-seeded-defect seeded-defect
(cd ../card-seeded-defect && npm ci && npm test)
git worktree add --detach ../card-completed completed
(cd ../card-completed && npm ci && npm test)
```

| Tag | Expected result |
| --- | --- |
| `baseline` | The existing tests pass. |
| `red` | The isolation test fails because the Freeze action is missing. |
| `seeded-defect` | The same test fails because Travel debit incorrectly shows Frozen. |
| `completed` | The tests pass, including the isolation test. |

### Replay live Codex delegation

Install and sign in to the [Codex CLI](https://developers.openai.com/codex/cli/) with an account that can run agents. Run `codex` from `../card-baseline` and follow the plain-language prompts in the current branch’s [15-minute walkthrough](docs/Walkthrough.md). The baseline includes its own `analyst`, `implementer`, and `reviewer` roles, plus `banking-ui` and `verify-demo`. Review `.codex/hooks.json` and the referenced script before granting project and hook trust. Use `/hooks` to inspect hook approval in Codex. A live subagent completion should append a metadata-only entry to `.demo/agent-events.jsonl` in that worktree.

For the side-by-side demo, start Vite in `../card-baseline` on port 5174 and in `../card-completed` on port 5173. Run `npm run dev -- --port <port>` in each worktree after `npm ci`. Keep the tagged worktrees if you want to repeat the walkthrough. Use `git worktree remove <path>` from the original checkout once you’ve saved any rehearsal changes you want to keep.

### Run the full ticket workflow

Use the latest project checkout for new ticket work. It includes the two Sound Bank skills under `.agents/skills/`, six project roles under `.codex/agents/`, and the project’s Codex configuration and hooks. Install the tools and user-level skills below for the parts of the workflow you want to reproduce.

| Tool or skill | Setup and purpose |
| --- | --- |
| Matt Pocock skills | Follow the [upstream Codex installation instructions](https://github.com/mattpocock/skills#installation-30-second-setup). Install or enable `grill-with-docs`, `grilling`, `domain-modeling`, `to-spec`, `to-tickets`, `implement`, `tdd`, and `code-review`. Include `implement-spec` for a spec with multiple tickets. |
| Orca and `orca-cli` | Install [Orca](https://github.com/stablyai/orca) and add the clone as a repository. Install the separate [`orca-cli` skill](https://orca.dev/docs/cli/skills) so Codex can create worker tabs and worktrees and clean them up after approval. The `orchestration` skill is optional for supervised workers, and `orca-computer-use` is optional for desktop GUI tasks. Both come from the same Orca skills registry. |
| GitHub CLI | Install [`gh`](https://cli.github.com/), run `gh auth login`, and verify the target with `gh repo view dx-pranta/card-demo`. Read access is enough to inspect the example. Use an account with the appropriate permissions if you plan to publish issues, close them, or push a branch. |

After installing skills, start a fresh Codex session in the clone and use `/skills` to confirm they are available. The existing checkout already has [tracker configuration](docs/agents/issue-tracker.md) and [triage labels](docs/agents/triage-labels.md). If you’re practising in your own copy, configure its tracker with `setup-matt-pocock-skills` and verify the destination before publishing. [Spec #7](https://github.com/dx-pranta/card-demo/issues/7) and [ticket #8](https://github.com/dx-pranta/card-demo/issues/8) show how a small change was specified, tested, and reviewed.

To install the user-level skills from a terminal, use these upstream commands. Select Codex if the Orca skills installer asks for an agent. If you already installed the Matt Pocock pack as files, you can keep that installation.

```sh
codex plugin marketplace add mattpocock/skills
codex plugin add mattpocock-skills@mattpocock
npx skills add https://github.com/stablyai/orca --skill orca-cli --global
```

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

Start an agent session at the repository root after [setting up the ticket workflow](#run-the-full-ticket-workflow). Read [AGENTS.md](AGENTS.md) and [HANDOFF.md](HANDOFF.md) before delegating changes.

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

## Interview reference

[Walkthrough and paste-ready prompts](docs/Walkthrough.md) · [Verification evidence](docs/Handover.md) · [Open rehearsal checks](plan.md#remaining-rehearsal-work)
