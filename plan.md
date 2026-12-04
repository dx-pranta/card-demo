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

## Remaining work

1. Rehearse in a separate baseline worktree using the README. Delegate analysis, stop at the policy question, and record the operator's answer before implementation. The approved decision limits the feature to simulated card status and leaves payment policy open.
2. Introduce the red test, delegate implementation, and have a reviewer rerun the same test. Rehearse the defect and fix in a separate worktree. Keep the tagged checkpoints available for replay.
3. Confirm live Codex dispatch of `SubagentStop` and inspect the local metadata-only log. In a browser, check desktop and narrow layouts, keyboard focus, and freeze/unfreeze. Verify status and error announcements with a screen reader. Record observations and gaps in the handover.
4. Prepare the submission and demo invitation. Sending and scheduling require recipient and meeting details.

Start with [agent.md](agent.md) for ownership and operating instructions.
