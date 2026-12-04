# Handover

| Criteria | Observed evidence |
| --- | --- |
| AC1 | The isolation test fails at red because the Freeze button is missing. It also fails at seeded-defect because the Travel card displays Frozen. The same test passes on main. |
| AC2, AC5 | The rendered UI test uses Tab, Enter and Space. It checks retained focus, named controls, and status text. |
| AC3, AC4 | The rendered UI test simulates a rejected request, confirms one request for repeated activation, verifies preserved status, and retries successfully. |

Four tests passed. TypeScript, ESLint and the Vite production build passed. The hook handler wrote a metadata-only event when called with synthetic input. Live Codex hook dispatch, delegated rehearsal, physical browser layout and screen-reader output still need verification in the presentation environment.

The bank, brand standards and card details are fictional. State resets on reload. Payment handling and real issuer policies remain open decisions outside the simulation.

## Latest rehearsal attempt

- In a detached `baseline` worktree, the original test suite passed. After restoring the `red` acceptance test, `npm test -- src/freeze.test.tsx` failed as expected because the named Freeze action is missing.
- In the completed checkout, `npm run typecheck`, `npm run lint`, `npm test` (4 tests), and `npm run build` passed. `npm audit --omit=dev --audit-level=moderate` found no runtime dependency advisories.
- A live Codex analyst run could not proceed: the CLI reported that the account had reached its usage limit before returning the delegated analysis. No new hook-dispatch evidence was produced by this attempt.
- `npm ci` succeeded under Node 20.17.0 but reported that `eslint-visitor-keys` requires Node 20.19.0 or newer, and reported three dependency advisories overall. Use Node 20.19+ for rehearsal; review the development-dependency advisories separately.
- Still open: replaying delegation and the implementation/fix sequence, confirming a new live hook event, and observing desktop/narrow browser behavior and screen-reader output.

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

## Submission draft

Hi [name],

Here is my weekend assignment [repository link]. The demo starts with a two-card banking UI and follows a request to temporarily freeze one card through requirements, human review, implementation, testing and handover. The README includes setup commands and a 15-minute walkthrough.

Could we meet for 15 minutes on [date and time, with time zone]? I’ll show the baseline, the payment-policy decision, the Codex workflow and the tested result.

Thanks,  
[Your name]
