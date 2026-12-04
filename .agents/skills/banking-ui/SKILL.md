---
name: banking-ui
description: Design, implement, or review Sound Bank's fictional banking UI using researched Reserve Bank of Australia public-site patterns and local accessibility and mock-data rules.
---

# Sound Bank banking UI

Keep Sound Bank recognisably fictional. Use the Reserve Bank of Australia public site as a reference for information hierarchy and presentation. The RBA is Australia's central bank and its public site serves a different audience from the Sound Bank debit-card demo. Use original Sound Bank branding and assets, and avoid implying RBA affiliation or retail card issuance.

## Design decisions

- For a theme or layout change, read [RBA website findings](references/rba-website.md). Identify the relevant public-site pattern and how it fits a customer task before changing the design. Recheck the source if the brief calls for the current site.
- For new RBA-inspired work, start with a light canvas, white content surfaces, a confident blue for navigation and headings, and legible system sans-serif type. Use thin dividers and light blue grouping to establish hierarchy. Treat the existing navy hero, serif headings, and ocean and lavender card faces as Sound Bank choices. Reuse local tokens for routine fixes and revisit them when a theme refresh calls for it.
- Keep the three customer destinations clear. **Overview** shows current debit-card status at a glance. **Cards** keeps freeze and unfreeze next to the affected card, with help nearby. **Activity** lists successful changes newest first and gives an empty state with a way back to Cards. Keep the interview walkthrough in repo documentation.
- Use short, sentence-case Australian English copy. Put the task or result first, followed by the context needed to act. Use text labels alongside colour for status and current navigation. Keep decorative card faces out of the accessibility tree and repeat the nickname, ending digits and status in readable text.

## Behaviour and verification

- Use synthetic last-four digits only. Keep session state local, with no payment, account, identity or external data integrations. Describe freeze and unfreeze as simulated changes to the selected card's status.
- Verify keyboard navigation, the skip link, visible focus, unique action names, and contrast. Keep update announcements available across navigation. Explain errors inline with a retry path. Check that the other card retains its status and failed updates add no activity entry.
- Check desktop and narrow layouts, text wrapping, and focus after navigation. Use the rendered app to test the pending, success and error states. Record any live screen-reader checks that remain open.
