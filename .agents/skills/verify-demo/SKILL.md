---
name: verify-demo
description: Independently verify a Sound Bank change or tagged rehearsal and record reproducible evidence for handover.
---

# Verify the Sound Bank demo

Use this skill when reviewing a change, comparing rehearsal checkpoints, or updating the verification evidence. Use the [card criteria](../../../docs/Specification.md) and, for the three-page app, the [customer-site spec](../../../docs/CustomerSiteSpec.md). Start with the criteria affected by the change.

## Review the change

1. Record the checkout or tag and whether the evidence includes uncommitted changes. In a reviewer role, report reproducible findings before edits. For a reported defect, reproduce it on the affected checkout when possible. For a routine change, use the relevant acceptance test and avoid requiring an artificial failure.
2. Verify through the rendered app. For card-control changes, freeze Everyday debit and confirm Travel debit stays Active. Unfreeze with the keyboard and check focus stays on the action. Use the injected updater tests for repeated activation, failure and retry.
3. For session or navigation changes, check that Overview and Cards agree and successful changes appear in Activity newest first. Verify that an update can finish after leaving Cards, a failed update produces no entry, and reload resets the session. Sample desktop and narrow widths when layout changes.
4. Rerun the affected test after a fix. Run the handover commands required by [AGENTS.md](../../../AGENTS.md) before handing over.

## Rehearse the checkpoints

Follow the [walkthrough](../../../docs/Walkthrough.md) in the rehearsal checkout. The `red` isolation test should fail because the Freeze action is missing. At `seeded-defect` it should fail because the other card displays Frozen. The fix is verified when the same isolation scenario passes. Label these expected failures as rehearsal evidence and report any different failure with reproduction steps.

## Record the evidence

Update [Handover](../../../docs/Handover.md) with the criterion, checkout, command or manual steps, and observed result. State which checks remain open. A DOM assertion for status or alert text is automated evidence. Claim screen-reader output only after observing it with a screen reader. Likewise, a synthetic hook invocation verifies the handler. Claim live `SubagentStop` dispatch only after observing a new metadata event from a real completed subagent.
