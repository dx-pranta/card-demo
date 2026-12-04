# React source and tests

Applies to `src/**` and `index.html`.

- Keep Overview, Cards, and Activity focused on their customer tasks. Compose them from small, named views and share UI when both callers already need the same markup and semantics.
- Keep card status, pending updates, and activity in the debit-card session. Pass data and callbacks to page views. Keep live announcements mounted when routes change.
- For changes in `src/*.test.tsx`, exercise the rendered app by role, accessible name or visible text. Inject the existing card updater for pending and failure scenarios.
- Run `npm test -- src/App.test.tsx src/freeze.test.tsx` during iteration. Use the repo handover checks before finishing.
