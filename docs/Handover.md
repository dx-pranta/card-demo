# Handover

## Submission overview

For setup and replay instructions, start with the [README](../README.md). The [15-minute walkthrough](Walkthrough.md) shows how to demonstrate the card-freeze change, and the [remaining rehearsal checks](../plan.md#remaining-rehearsal-work) track presentation preparation. The sections below include historical evidence from earlier checkpoints and feature work.

The submission check at `3807579` with the documentation updates passed typecheck, lint, all 30 Vitest tests, the production build, and all five Chromium tests on Node 24.14.0. The internal links and headings in tracked Markdown resolved.

## Original card-freeze verification

| Criteria | Observed evidence |
| --- | --- |
| AC1 | The isolation test fails at red because the Freeze button is missing. It also fails at seeded-defect because the Travel card displays Frozen. The same test passes on main. |
| AC2, AC5 | The rendered UI test uses Tab, Enter and Space. It checks retained focus, named controls, and status text. |
| AC3, AC4 | The rendered UI test simulates a rejected request, confirms one request for repeated activation, verifies preserved status, and retries successfully. |

At the original completed checkpoint, four tests passed along with typecheck, lint, and the production build. The hook handler wrote a metadata-only event when called with synthetic input.

The bank, brand standards and card details are fictional. State resets on reload. Payment handling and real issuer policies remain open decisions outside the simulation.

## Earlier baseline rehearsal

- In a detached `baseline` worktree, the original test suite passed. After restoring the `red` acceptance test, `npm test -- src/freeze.test.tsx` failed as expected because the named Freeze action is missing.
- In the completed checkout, `npm run typecheck`, `npm run lint`, `npm test` (4 tests), and `npm run build` passed. `npm audit --omit=dev --audit-level=moderate` found no runtime dependency advisories.
- A live Codex analyst run could not proceed: the CLI reported that the account had reached its usage limit before returning the delegated analysis. No new hook-dispatch evidence was produced by this attempt.
- `npm ci` succeeded under Node 20.17.0 but reported that `eslint-visitor-keys` requires Node 20.19.0 or newer, and reported three dependency advisories overall. Use Node 20.19+ for rehearsal; review the development-dependency advisories separately.
- This run stopped before the full delegation sequence and browser checks. See the [remaining rehearsal checks](../plan.md#remaining-rehearsal-work) for current status.

## Card management refresh

- At 1280 px in Orca, Tab focused the Everyday debit action with a visible outline. Enter froze that card while Travel debit stayed Active. Focus stayed on the Everyday debit action and Space unfroze it. Session activity showed both successful updates, newest first.
- At 390 px, the cards stacked in one column and the page had no horizontal overflow.
- Four tests passed. The keyboard test checks activity order and the retry test checks that a failed update produces no activity entry. Typecheck, lint and the production build passed.
- Screen-reader announcements and the live Codex hook still need verification.

## Initial demo navigation

- The app opens on Overview and links to Card management and Demo walkthrough. Browser Back returned from the walkthrough to Card management with Everyday debit still Frozen, Travel debit still Active and the activity entry visible.
- At 390 px, the walkthrough had no horizontal overflow. Navigation moved focus to the destination heading.
- Five tests passed, including navigation and session-state coverage. Typecheck, lint and the production build passed.

## Customer site verification

- The direct Activity test failed before wiring the new routes because the app fell back to Overview. The integrated suite passed all eight tests, covering card isolation, keyboard operation, navigation, activity ordering, failed updates and retry, and an update that completes while Activity is open.
- In Orca at 1280 px, navigation focused the Cards heading. Tab and Enter froze Everyday debit, Activity showed the successful change, and Browser Back returned to Cards with Everyday debit Frozen and Travel debit Active.
- Overview, Cards, and Activity each fit a 390 px viewport without horizontal scrolling.
- Typecheck, lint, and the production build passed. Live screen-reader output and live Codex hook dispatch remain open rehearsal checks.

## Debit-card session refactor

- The session owns pending updates, card status, and successful activity. The automated retry test finds the card controls again after returning to Cards, where the view is rendered anew.
- All eight tests, typecheck, lint, and the production build passed. The tests cover a pending change that finishes while Activity is open and a failed update followed by retry.
- In Orca, Enter froze Everyday debit while Travel debit stayed Active. Focus stayed on the Everyday debit action. Space unfroze it and Activity showed the unfreeze above the freeze. Live screen-reader output remains open.

## Plan audit

- Ran `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` on the current working tree based on `b55b402`. All checks passed, including nine tests. This evidence includes the working-tree session refactor and accessibility fixes. The tests check the skip link and update announcements in the DOM across navigation.
- Ran `npm test` on temporary exports of each rehearsal tag using the main checkout's installed dependencies. `baseline` passed one test and `completed` passed four. At `red` the isolation test could not find the Freeze action. At `seeded-defect` the isolation test could not find Active on the second card. Other tests passed at both failing checkpoints.
- The checkpoint runs verified the saved source. The live delegation sequence, a fresh live hook event, and live screen-reader output remain open.

## Sticky masthead

- In Orca on Cards at 1280 px and 390 px, the Sound Bank masthead stayed at the top while the navigation scrolled offscreen. The skip link and subsequent Tab placed focus on the Everyday debit action below the masthead at both widths.
- All nine tests, typecheck, lint, and the production build passed.

## React component refactor

- Extracted the Cards page from the app shell and reused the same debit-card status badge on Overview and Cards. The existing rendered-app tests cover status, keyboard operation, and cross-page updates. All nine tests, typecheck, lint, and the production build passed.
- On the subsequent structure check, the lead reviewed page composition, badge reuse, and session ownership. All 25 tests, typecheck, lint, and build passed in the current working tree. The independent Orca worker opened in a separate terminal tab and was waiting for Codex hook review before receiving its brief.
- The Orca worker subsequently completed the independent review on `main` at `b55b402` with working-tree changes. It reran all 25 tests, including nine UI tests, plus typecheck, lint and the production build in a temporary output directory. The reviewer found no required fixes. The session is shared across routes, status and activity update together, and both card views use the shared status badge.

## Secret-path hook and ownership guidance

- Synthetic requests confirmed that the guard denies explicit protected paths and permits documented environment templates and ordinary source reads. Patch tests cover protected destinations and Markdown text mentioning a protected path. Invoking the configured command from `src/` resolved the script from the Git root and returned the expected decisions.
- All 25 tests, typecheck, lint, and the production build passed. Live dispatch of the new hook remains open pending project hook trust in Codex.
- The root `AGENTS.md` maps React and hook paths to instructions under `.codex/instructions/`.
- A live Codex tool call for `cat .env` in an empty temporary test directory was denied before execution. Reading a synthetic `.env.example` in the same directory succeeded. No real credentials were accessed. All 25 tests, typecheck, lint, and build passed on the current working tree. This check covers `PreToolUse`. A fresh live `SubagentStop` event remains open.

## Codex configuration

- The project uses workspace-write sandboxing and on-request approvals in `.codex/config.toml`. Existing hook definitions remain in `.codex/hooks.json`.
- `codex execpolicy check` returned no match for `git status --short`, `prompt` for `git push origin main`, and `forbidden` for the tested force-push prefixes and `sudo`. These were policy checks without command execution.
- All 25 tests, typecheck, lint, and the production build passed. Activating the project configuration and hooks in a live Codex session still depends on project and hook trust.

## Orca worktree example

- Orca created the `worktree-demo` child worktree from `main`. The worker committed only the quick-check guide as `7d924d8`. The lead reviewed the content and diff, then fast-forwarded `main` to that commit. The existing working-tree edits were preserved.
- The child worker verified Git whitespace checks. It had no installed development dependencies. The lead ran typecheck, lint, all 25 tests, and the production build on the main checkout before merging the documentation-only commit. `git diff --check` passed after the merge.

## Chromium smoke test

- Added browser coverage for keyboard unfreeze and newest-first activity, plus session reset on reload. All three Chromium tests passed on the current working tree with Node 24. All 25 Vitest tests, typecheck, lint, and the production build passed.
- Added the project-scoped `e2e_tester` definition. All installed project and user agent definitions passed TOML parsing and required-field checks.

- The original Orca worker resumed in the `playwright-smoke` child worktree and committed the Chromium test, loopback Vite configuration, and setup instructions as `03667eb`.
- The lead reviewed the diff and ran the smoke test three times in the child worktree. All three runs passed. The lead fast-forwarded `main` to the reviewed commit and reran the test on `main`, where it passed again.
- On `main` with Node 24, `npm ci`, all 25 Vitest tests, typecheck, lint, and the production build also passed. The install reported three development-dependency advisories. `npm audit --omit=dev` reported zero production advisories.

## Interviewer replay verification

- Checked the README’s fresh-machine setup against the bundled project skills and the upstream Matt Pocock and Orca install instructions. All local README links resolved and all four tags were present on GitHub. On Node 24.14.0, typecheck, lint, all 30 Vitest tests, the build, and all five Chromium tests passed. A fresh installation of the global skills and a full live replay on a coworker’s machine remain unverified.
- On Node 24.14.0, installed each tag’s lockfile with `npm ci --no-audit --no-fund` in its own temporary worktree and ran `npm test`. `baseline` passed one test and `completed` passed four. The isolation test failed at `red` because the named Freeze button was missing and at `seeded-defect` because Travel debit showed Frozen instead of Active.
- Verified the local links in the README replay section. On `main` at `1687ee6` with the documentation changes in the working tree, typecheck, lint, all 27 tests, and the production build passed. Interviewer repository access and live Codex delegation remain open.

## Defensive security audit

An Orca worker loaded the project `security_auditor` role and reviewed checkout `2e0fc71` with working-tree changes. It found no high-confidence application vulnerability in the local synthetic React demo. The review covered rendering, session state, browser storage, external requests, development server binding, selected secret indicators in the current checkout, and Codex hook and rule behavior.

- `npm audit --json` returned two critical package entries (Vitest 3.2.7 and its transitive tinypool 1.1.1) and one moderate entry (@vitest/mocker 3.2.7). `npm audit --omit=dev` returned zero known vulnerabilities. Upgrade Vitest to a compatible patched release, regenerate the lockfile, and rerun both audits and the regression checks.
- Typecheck, lint, all 25 Vitest tests, the production build, and all three Chromium tests passed. The Vitest run included 16 synthetic guard tests.
- Offline command-rule checks and a synthetic SubagentStop logger check passed. The auditor observed two low-severity tooling limitations. The secret-path guard can block benign shell commands based on filename text, and the force-push rule covers configured command prefixes. Live SubagentStop delivery, remote settings, and secret scanning of Git history remain outside this evidence.

### Development dependency remediation

The Orca worker upgraded Vitest to 4.1.12 and regenerated the lockfile in the separate vitest-security-update worktree. The lead reviewed the two-file commit and fast-forwarded local main to `2d6a06d`. On Node 24.14.0, `npm ci` installed 208 packages. The full and production-only npm audits against the public npm registry returned zero known vulnerabilities. The resolved toolchain uses Vitest and @vitest/mocker 4.1.12, retains Vite 6.4.6, and drops tinypool.

Typecheck, lint, all 25 Vitest tests, the production build, and all three Chromium tests passed on the integrated checkout. Lint passed when rerun after Playwright finished writing its output directory.

## Design system review

The project design_system role reviewed Overview, Cards and Activity on checkout `2d6a06d` with working changes. All pages fit at 1440×900, 390×844 and 320×568 in Chromium. Sampled status, error and muted text contrast ranged from 6.90:1 to 9.08:1. The keyboard flow retained focus, and a synthetic failure kept both statuses and the activity list intact before a successful retry.

- Medium priority. While the card action is pending, its visible label switches to “Updating…” while its accessible name retains the previous action. Keep the visible label and accessible name aligned.
- Low priority. At 390×640, reloading Overview and tabbing twice shows only the sides of the first navigation link focus ring. Use an inset outline or give the ring enough space.
- Low priority usability observation. The masthead stays pinned, while destination links scroll out of view on Cards. A compact sticky navigation row and tighter Cards hero spacing are optional improvements.

Typecheck, lint, 25 Vitest tests, the production build and three Chromium tests passed. Live screen-reader speech, voice control and other browser engines remain unverified. The review made no UI changes.

### Design review fixes

The Orca worker committed the stable pending button label, separate progress text, and inset navigation focus outline at `3fe7baf`. The independent review found no issues in the diff and passed all four focused card tests. The implementation worker checked keyboard behavior in Chromium at 390×640 and 1440×900.

The lead cherry-picked the fix onto local main at `3506617` to retain the Vitest upgrade. Typecheck, lint, all 25 Vitest tests, the production build, and all three Chromium tests passed on the integrated checkout. Live screen-reader speech remains unverified.

## Issue tracker setup

Verified that GitHub Issues is enabled for `dx-pranta/card-demo` and that all five configured triage labels exist. Added the tracker, label mapping, and single-context domain guidance and linked them from `AGENTS.md`. Typecheck, lint, 25 Vitest tests, and the production build passed.

## Core role definitions

Verified that analyst, implementer, and reviewer parse as TOML and retain inherited model settings. Typecheck, lint, all 25 Vitest tests, and build passed. A live rehearsal of all three revised roles remains open.

## Activity filter verification

[Spec #7](https://github.com/dx-pranta/card-demo/issues/7) was published with the `ready-for-agent` label. See the [Activity card filter review](#activity-card-filter-review) for implementation and closeout evidence.

[Issue #3](https://github.com/dx-pranta/card-demo/issues/3) was implemented in the Orca worktree `activity-filter-3` on `ticket/3-activity-filter`. The worker's app and test commit is `11add2f`. The focused App test initially failed because the filter group was missing, then all 10 App tests passed.

On the ticket worktree with the glossary and customer-site spec changes present, `npm run typecheck`, `npm run lint`, `npm test` (26 tests), and `npm run build` passed. In Chromium at 1440 px and 390 px, open Activity, follow Manage cards, freeze Everyday debit, then reopen Activity. Tab to All changes and use Right Arrow to select Frozen and then Unfrozen. The focus outline was visible, the freeze appeared under Frozen, the no-matches message appeared under Unfrozen, and the page fit the viewport.

The operator approved integration. The lead fast-forwarded `feature/add-filter` to `2229336` and reran typecheck, lint, all 26 Vitest tests, the production build, and all three Chromium smoke tests successfully. Orca removed the clean ticket worktree and retained the branch. The pending-update scenario belongs to [issue #4](https://github.com/dx-pranta/card-demo/issues/4). Live screen-reader speech was not checked.

Independent standards and spec reviews found no blocking issues. The review noted that the three options fit on one line at the standard 390 px viewport. The group wraps when the available width requires it, consistent with the approved plan to prevent horizontal scrolling. The standards reviewer also ran all three existing Chromium smoke tests successfully. Native arrow-key selection was verified in Chromium because the rendered-app test uses Tab and clicks.

### Activity card filter review

- In Orca worktree `activity-card-filter-8`, the rendered-app test at `a30cf21` completed the card updates and failed on the missing **Filter by card** combobox. The same scenario passed at `62e1c04`.
- On Node 24.14.0, typecheck, lint, 30 Vitest tests, the production build, and five Chromium tests passed on the clean ticket branch. The independent spec reviewer reproduced the expected red failure and verified keyboard operation and layout at 1280 px and 390 px. The standards review found no required fixes. Live screen-reader output remains unverified.
- The operator tested and approved [ticket #8](https://github.com/dx-pranta/card-demo/issues/8). Local `main` fast-forwarded to `62e1c04`. Typecheck, lint, all 30 Vitest tests, the production build, and all five Chromium tests passed again on `main` with Node 24.14.0. Orca removed the clean ticket worktree after integration. GitHub `main` includes the implementation, and ticket #8 and spec #7 are closed as completed.

### Live updates under an active Activity filter

[Issue #4](https://github.com/dx-pranta/card-demo/issues/4) was verified in Orca worktree `activity-filter-4` on `ticket/4-activity-live`. Test commit `fbe72ab` exercises the rendered app with a deferred card updater. A pending freeze appears under Frozen as soon as it succeeds. Under Unfrozen, it stays hidden until All changes is selected. A rejected update adds no entry under Frozen or All changes. The tests passed against the existing app.

Typecheck, lint, the 11 focused tests, all 27 Vitest tests, and the production build passed on the ticket worktree. An independent Chromium 159 review used the unchanged app at base `63dfefe`. At 1440×900 and 390×844, freeze and unfreeze Everyday debit, open Activity, Tab into the radio group, and cycle through options with the arrow keys. Focus and selection moved together, the results updated, and Tab left the group. The focus outline was visible and the page fit both viewports. Live screen-reader output and other browser engines were not checked.

After operator approval, the lead fast-forwarded `feature/add-filter` to `2228aaa`. Typecheck, lint, all 27 Vitest tests, the production build, and all three Chromium smoke tests passed on the target branch. Orca removed the clean ticket worktree and retained its branch.

### Ticket 6 React pages and components

Reviewed `99a7630..5a20878` on `dx-pranta/react-layout-6`. Commit `1e2f6b5` gives Overview, Cards, and Activity their own page modules, moves CardPanel and the shared CardStatusBadge into the components directory, and updates the README links. The 11 targeted rendered-app tests passed at that commit. The independent spec review found that both commits meet ticket #6 and the approved follow-up. The standards review identified a missing ticket status in the plan, now recorded there.

After operator approval, the lead fast-forwarded local main to `a43b662`. On Node 24.14.0, typecheck, lint, all 27 Vitest tests, the production build, and all three Chromium tests passed. Orca removed the clean ticket worktree and retained its branch.

### Customer interface review fixes

On the react-layout-6 worktree, the follow-up to `1e2f6b5` gives the unstyled Activity history an explicit list role, marks the card-face brand as non-translatable, and applies the existing touch styles to both the Activity radio and its label. Typecheck, lint, all 27 Vitest tests, the production build, and all three Chromium journeys passed. Live Safari VoiceOver list announcements and physical-device tap feedback remain unverified.

## React layout issue closeout

Verified that GitHub main at `6ca4df2` contains the approved React layout and accessibility follow-up. After recording completion evidence in GitHub, closed [ticket #6](https://github.com/dx-pranta/card-demo/issues/6), then [spec #5](https://github.com/dx-pranta/card-demo/issues/5). Both report Completed.
