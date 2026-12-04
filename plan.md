# Sound Bank demo plan

Deliver a 15-minute Codex walkthrough that takes a mock banking change from analysis through implementation, independent review, fixes, and handover. The change lets a customer freeze and unfreeze one debit card independently of the other. Follow [the approved specification](docs/Specification.md) and [the walkthrough](docs/Walkthrough.md).

## Current state

| Git tag | Purpose |
| --- | --- |
| `baseline` | Two active mock cards and the reusable Codex workflow. |
| `red` | The acceptance test fails because the Freeze card action is missing. |
| `seeded-defect` | The same test catches an intentional defect that displays the updated status on both cards. |
| `completed` | Working feature and recorded verification. |

Four UI tests, type checking, linting, and the production build passed at the completed checkpoint. The hook handler passed a synthetic input check. See [verification evidence and submission draft](docs/Handover.md).

## Customer site tasks

Implement the [customer-site spec](docs/CustomerSiteSpec.md) in the current demo checkout. Each agent should read the spec and take one task. The checkout already contains the initial three-page demo, so preserve that work as the starting point.

| Task | Ownership and deliverable | Dependency |
| --- | --- | --- |
| A. Customer views | Own the Overview and Activity components and their page-specific CSS. Build against the read-only data contracts in the spec. | Can start now |
| B. Navigation and card state | Own the app shell and card controls. Wire the customer routes, lift card status into app state, and connect A’s views. | Can start against the shared contracts. Integrate with A. |
| C. Automated tests | Own test files. Cover navigation, cross-page state, activity order, empty state, and rejected updates. Preserve existing card-control coverage. | Can draft now. Run after A and B integrate. |
| D. Submission docs | Own README updates. Describe the customer pages and link to the interview walkthrough and verification evidence. | Can start now |
| E. Independent verification | Review the combined change, check browser behaviour, run the four repo checks, and record evidence in the handover. | After A, B, and C integrate |

## Remaining rehearsal work

1. Rehearse in a separate baseline worktree using the README. Delegate analysis, stop at the policy question, and record the operator's answer before implementation. The approved decision limits the feature to simulated card status and leaves payment policy open.
2. Introduce the red test, delegate implementation, and have a reviewer rerun the same test. Rehearse the defect and fix in a separate worktree. Keep the tagged checkpoints available for replay.
3. Confirm live Codex dispatch of `SubagentStop` and inspect the local metadata-only log. In a browser, check desktop and narrow layouts, keyboard focus, and freeze/unfreeze. Verify status and error announcements with a screen reader. Record observations and gaps in the handover.
4. Prepare the submission and demo invitation. Sending and scheduling require recipient and meeting details.

See [HANDOFF.md](HANDOFF.md) for role ownership and operating instructions.
