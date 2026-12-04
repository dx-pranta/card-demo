# Temporarily freeze a card

As a customer who has misplaced a debit card, I want to freeze it temporarily and unfreeze it when I find it.

The operator approved simulated status changes only. The prototype leaves payment-processing policy open. All card details are synthetic. Sound Bank and its brand rules are fictional.

| Criterion | Expected behavior |
| --- | --- |
| AC1 | Freeze one active card and show Frozen while the second card stays active. |
| AC2 | Unfreeze the selected card and show Active. |
| AC3 | During an update, the selected action stays focusable and duplicate activations are ignored. |
| AC4 | An update failure preserves status, announces an error, and allows retry. |
| AC5 | Keyboard controls have unique names and visible focus. A polite region announces successful changes. |

The debit-card session owns per-card operation state. The simulated updater accepts a status update by card ID and provides a controlled failure seam for UI tests. Reload restores the initial fixtures. Each card face is a CSS rendering of the fictional debit card. The wallet uses a two-column desktop grid and stacks at small widths.
