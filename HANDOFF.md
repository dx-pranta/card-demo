# Agent handoff

Start with [AGENTS.md](AGENTS.md) and [plan.md](plan.md). Use the current feature's spec or ticket as the source of scope. For the card-freeze rehearsal, use the [approved specification](docs/Specification.md) and [walkthrough](docs/Walkthrough.md).

## Feature workflow

Skills guide the steps. Select a local Codex role explicitly when delegating part of a step.

1. **`grill-with-docs`**. The lead works through unresolved decisions with the operator. Use `analyst` to inspect the baseline and prepare acceptance criteria or policy questions. Bring in `design_system` when a UI decision needs specialist input.
2. **`to-spec`**. The lead checks the testing approach with the operator, then publishes the agreed spec to the [configured tracker](docs/agents/issue-tracker.md).
3. **`to-tickets`**. The lead proposes verifiable slices and blockers, gets approval, and publishes the tickets. Give each worker the spec, ticket, acceptance criteria, and file ownership.
4. **`implement`**. Use `implementer` for an approved app slice and `e2e_tester` when a slice needs browser coverage. The skill includes a commit and follow-up code review. When delegating only a scoped change, specify whether the worker should commit or return a diff for integration. Use `implement-spec` when coordinating implementation across the whole spec.
5. **`code-review`**. Review the change against its base and originating spec. Use independent standards and spec reviewers as directed by the skill. Assign the local `reviewer` a clearly scoped review and add design or security review when the change calls for it. The lead integrates fixes, reruns checks, and records evidence.

## Worktree workflow

1. **Start.** Give each approved, unblocked implementation ticket its own branch and Orca worktree from the intended target branch. Run independent tickets in parallel with one implementation owner per worktree and clear file ownership. Start dependent tickets after their prerequisites are integrated.
2. **Ready for operator review.** Each worker commits its scoped changes and reports the ticket, branch, commit, and check results. The lead reviews the diff against the acceptance criteria, resolves findings, and presents the commit, verification results, and any open issues to the operator. Keep the worktree available while awaiting approval or requested revisions.
3. **Done.** After the operator approves integration, the lead integrates the reviewed changes and reruns the relevant checks on the target branch. Confirm all worker commits are accounted for on the target, including equivalent changes if commits were cherry-picked or squashed, and that the worker worktree is clean. Remove the worktree through Orca without forcing removal. Keep the branch unless branch deletion was separately requested. Report the integrated commit and cleanup result.

4. **Close the GitHub ticket.** Once the approved work is verified and available on the intended GitHub target branch, the lead records the integrated commit and verification in the issue and closes it as completed. If publication is pending, leave the issue open and report why. Close a parent spec only after all its tickets and the full spec are verified. Follow the [tracker closeout procedure](docs/agents/issue-tracker.md#close-completed-work).

Keep the worktree open if integration or verification fails, the worktree has pending changes, or Orca cannot safely remove it. Report the blocker and leave the work available for follow-up. Cleanup belongs to the lead after integration verification.

## Local Codex roles

Choose the declared role name from `.codex/agents/` in the worker's checkout. In an Orca worker tab, explicitly ask the worker to select that role. Ask it to report the role it loaded, its scope, and its evidence. If the role is unavailable, report that in the handoff.

| Role | When to use it | What it hands back |
| --- | --- | --- |
| [`analyst`](.codex/agents/analyst.toml) | Before implementation, when requirements, UI states, or policy choices need clarification. Read-only, with a human review gate. | User story, numbered acceptance criteria, UI and architecture impacts, and unresolved decisions. |
| [`implementer`](.codex/agents/implementer.toml) | After approval, to own a scoped app and test change and verify it against the acceptance criteria. | Diff or commit, test results, and remaining risks. |
| [`reviewer`](.codex/agents/reviewer.toml) | After implementation or a fix, to independently inspect the diff and verify assigned criteria without editing source. | Findings with reproduction steps, affected criteria, and observed check results. |
| [`e2e_tester`](.codex/agents/e2e_tester.toml) | When a customer journey needs Chromium coverage. Owns assigned Playwright tests and test configuration. | Browser results, test changes, and reproducible failures. |
| [`design_system`](.codex/agents/design_system.toml) | When a change affects visual hierarchy, responsive layout, shared UI, or accessibility. Give it a read-only brief for a design audit. | Prioritized findings with page, viewport, reproduction, and suggested changes. |
| [`security_auditor`](.codex/agents/security_auditor.toml) | When a change affects dependencies, sensitive data handling, app security, or Codex hooks and rules. Assign a defensive review. | Findings by severity, evidence, remediation, and verification limits. |

## Handoff checks

Use [banking-ui](.agents/skills/banking-ui/SKILL.md) for customer UI work and [verify-demo](.agents/skills/verify-demo/SKILL.md) for demo verification.

Assign one implementation owner per worktree. Use the approved criteria to resolve routine details. Bring ambiguous requirements or policy decisions to the human operator before coding the affected behavior. Keep fixture values synthetic, state local, and payment-processing claims out of the app.

Run `npm ci` in a fresh worktree. Run the affected test during iteration. Before handover, run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`. Update [the handover](docs/Handover.md) with commands actually run, results, findings, fixes, and open checks. Identify deliberate defects and synthetic hook input as rehearsal evidence.
