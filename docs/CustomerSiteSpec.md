# Sound Bank customer site

## Problem Statement

The banking site mixes customer card controls with instructions for presenting the demo. Customers need a clear way to see their debit cards, manage a misplaced card, and review changes.

## Solution

Use three customer pages called Overview, Cards, and Activity. Keep the fictional Sound Bank identity and the existing RBA-inspired styling. Keep the AI workflow in the repository’s [walkthrough](Walkthrough.md).

## User Stories

1. As a customer, I want to see each debit card’s nickname, ending digits, and status on Overview, so that I can check both cards at a glance.
2. As a customer, I want links from Overview to Cards and Activity, so that I can reach either task directly.
3. As a customer who misplaced a debit card, I want to freeze it independently, so that my other card keeps its current status.
4. As a customer who found a frozen debit card, I want to unfreeze it, so that it returns to Active.
5. As a keyboard or screen-reader user, I want distinct action names, visible focus, and status and error announcements, so that I can manage either card.
6. As a customer waiting for an update, I want repeated activation to submit only one change, so that I can avoid duplicates.
7. As a customer whose update failed, I want my existing status preserved and a retry available, so that I can recover.
8. As a customer, I want successful changes listed newest first, so that I can see what happened in this session.
9. As a customer with an empty activity list, I want an explanation and a link to Cards, so that I know what to do next.
10. As a customer moving between pages, I want consistent card status and activity, so that I can follow the results of my actions.
11. As a customer on a narrow screen, I want the navigation and page content to fit the viewport, so that I can use the site comfortably.
12. As an interview reviewer, I want the README to point to the walkthrough and its verification evidence, so that I can assess the delivery process.

## Implementation Decisions

- Use the existing hash navigation. The root and `#overview` show Overview, `#cards` shows Cards, and `#activity` shows Activity. Unknown hashes, including `#walkthrough`, fall back to Overview. Indicate the current page, update the document title, and move focus to the destination heading when the page changes.
- The debit-card session owns the current cards, per-card update outcomes, and successful activity. A successful update replaces the selected card by ID and records the change together. A failed update preserves card status and activity. Reload restores the synthetic fixtures and clears activity.
- The session suppresses duplicate updates for the same card and completes pending changes across navigation. Card controls render pending, retry, and announcement feedback while Cards is open.
- Overview displays the current debit cards. Activity displays successful freeze and unfreeze entries in completion order, newest first, with the nickname, ending digits, and change description. Its empty state links to Cards.
- Each visit to Activity starts with **All changes** in the **Filter by change** radio group and **All cards** in the native **Filter by card** dropdown. The other change options are **Frozen** and **Unfrozen**. List both wallet cards in order, **Everyday debit** then **Travel debit**, even before either has activity.
- Display entries matching both selections, newest first. Match the stable card ID and the action recorded on each successful update. An earlier freeze remains under **Frozen** after the card returns to Active. Updates that finish while Activity is open follow the current selections.
- Keep both controls available when results are empty. An empty session shows the explanation and **Manage cards** link. When a session has history and a specific card has no matching entries, show “No activity matches these filters”. With **All cards**, retain “No freeze changes this session” and “No unfreeze changes this session” for the respective change filters.
- Cards retains the freeze and unfreeze controls and the misplaced-card guide. Place the session reset and synthetic-data explanation where customers can find it from Cards and Activity.

## Testing Decisions

- Exercise the rendered app through its links, controls, statuses, and activity entries. Reuse the injected card updater for pending, failed, and retried operations.
- Freeze Everyday debit and confirm Travel debit stays Active. Check Overview and Activity, return to Cards, and unfreeze Everyday debit. Verify both entries appear newest first and reload restores both cards to Active with empty activity.
- Confirm failed and pending duplicate attempts produce no extra activity entries. Verify retry, focus retention during updates, and accessible status and error messages.
- Check direct links, browser Back, destination-heading focus, and a 390 px layout without horizontal overflow. Run typecheck, lint, tests, and build. Record any live screen-reader checks still open.

## Out of Scope

Real card or account data, payment processing, authentication, persistent storage, banking integrations, and changes to the tagged rehearsal checkpoints.

## Further Notes

Use the [task assignments in the plan](../plan.md#customer-site-tasks). The app integration and read-only views can proceed in parallel using the component contracts above.
