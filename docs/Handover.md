# Handover

| Criteria | Observed evidence |
| --- | --- |
| AC1 | The isolation test fails at red because the Freeze button is missing. It also fails at seeded-defect because the Travel card displays Frozen. The same test passes on main. |
| AC2, AC5 | The rendered UI test uses Tab, Enter and Space. It checks retained focus, named controls, and status text. |
| AC3, AC4 | The rendered UI test simulates a rejected request, confirms one request for repeated activation, verifies preserved status, and retries successfully. |

Four tests passed. TypeScript, ESLint and the Vite production build passed. The hook handler wrote a metadata-only event when called with synthetic input. Live Codex hook dispatch, delegated rehearsal, physical browser layout and screen-reader output still need verification in the presentation environment.

The bank, brand standards and card details are fictional. State resets on reload. Payment handling and real issuer policies remain open decisions outside the simulation.

## Submission draft

Hi [name],

Here is my weekend assignment [repository link]. The demo starts with a two-card banking UI and follows a request to temporarily freeze one card through requirements, human review, implementation, testing and handover. The README includes setup commands and a 15-minute walkthrough.

Could we meet for 15 minutes on [date and time, with time zone]? I’ll show the baseline, the payment-policy decision, the Codex workflow and the tested result.

Thanks,  
[Your name]
