// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { App } from './App';

beforeEach(() => window.history.replaceState(null, '', '#cards'));
afterEach(cleanup);

test('freezes only the selected card', async () => {
  const user = userEvent.setup();
  render(<App />);
  const everyday = within(screen.getByRole('article', { name: 'Everyday debit' }));
  const travel = within(screen.getByRole('article', { name: 'Travel debit' }));
  await user.click(everyday.getByRole('button', { name: 'Freeze card: Everyday debit' }));
  expect(await everyday.findByText('Frozen')).toBeTruthy();
  expect(travel.getByText('Active')).toBeTruthy();
});

test('uses the keyboard to freeze and unfreeze while retaining focus', async () => {
  const user = userEvent.setup();
  render(<App />);
  for (const link of screen.getAllByRole('link')) {
    await user.tab();
    expect(document.activeElement).toBe(link);
  }
  await user.tab();
  const action = screen.getByRole('button', { name: 'Freeze card: Everyday debit' });
  expect(document.activeElement).toBe(action);
  await user.keyboard('{Enter}');
  expect((await screen.findByText('Everyday debit is now frozen.')).getAttribute('role')).toBe('status');
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Unfreeze card: Everyday debit' }));
  await user.keyboard('[Space]');
  expect((await screen.findByText('Everyday debit is now active.')).getAttribute('role')).toBe('status');
  expect(document.activeElement).toBe(action);
});

test.each([
  { card: 'Everyday debit', filter: 'Frozen', emptyMessage: null },
  { card: 'All cards', filter: 'Unfrozen', emptyMessage: 'No unfreeze changes this session' },
  { card: 'Everyday debit', filter: 'Unfrozen', emptyMessage: 'No activity matches these filters' },
  { card: 'Travel debit', filter: 'Frozen', emptyMessage: 'No activity matches these filters' },
])('records a pending freeze while Activity shows $card and $filter', async ({ card, filter, emptyMessage }) => {
  const user = userEvent.setup();
  let finishUpdate = () => {};
  render(<App updateCard={(id, status) => new Promise(resolve => {
    finishUpdate = () => resolve({ id, status, nickname: 'Everyday debit', lastFour: '2048', tone: 'ocean' });
  })} />);

  await user.click(screen.getByRole('button', { name: 'Freeze card: Everyday debit' }));
  const navigation = within(screen.getByRole('navigation'));
  await user.click(navigation.getByRole('link', { name: 'Activity' }));
  const activity = within(await screen.findByRole('region', { name: 'Session activity' }));
  const cardFilter = activity.getByRole('combobox', { name: 'Filter by card' });
  await user.selectOptions(cardFilter, card);
  await user.click(activity.getByRole('radio', { name: filter }));
  expect(activity.getByRole('link', { name: 'Manage cards' })).toBeTruthy();
  expect(activity.queryByRole('listitem')).toBeNull();

  finishUpdate();
  expect((await screen.findByText('Everyday debit is now frozen.')).getAttribute('role')).toBe('status');
  expect(activity.getByRole('radio', { name: filter, checked: true })).toBeTruthy();
  expect(activity.getByRole('option', { name: card, selected: true })).toBeTruthy();
  if (emptyMessage) {
    expect(activity.getByText(emptyMessage)).toBeTruthy();
    expect(activity.queryByRole('listitem')).toBeNull();
    await user.selectOptions(cardFilter, 'All cards');
    await user.click(activity.getByRole('radio', { name: 'All changes' }));
  }
  expect(within(activity.getByRole('listitem')).getByText('Card frozen')).toBeTruthy();

  await user.click(navigation.getByRole('link', { name: 'Cards' }));
  expect(await screen.findByRole('button', { name: 'Unfreeze card: Everyday debit' })).toBeTruthy();
});

test('ignores repeated activation while pending and allows retry after failure', async () => {
  const user = userEvent.setup();
  let rejectUpdate: (error: Error) => void = () => {};
  let calls = 0;
  render(<App updateCard={(id, status) => {
    calls += 1;
    if (calls === 1) return new Promise((_, reject) => { rejectUpdate = reject; });
    return Promise.resolve({ id, status, nickname: 'Everyday debit', lastFour: '2048', tone: 'ocean' });
  }} />);
  const everyday = within(screen.getByRole('article', { name: 'Everyday debit' }));
  for (const link of screen.getAllByRole('link')) {
    await user.tab();
    expect(document.activeElement).toBe(link);
  }
  await user.tab();
  await user.keyboard('{Enter}{Enter}');
  expect(calls).toBe(1);
  const pendingAction = everyday.getByRole('button', { name: 'Freeze card: Everyday debit' });
  expect(pendingAction.textContent).toBe('Freeze card');
  expect(document.activeElement).toBe(pendingAction);
  expect(pendingAction.getAttribute('aria-disabled')).toBe('true');
  expect(everyday.getByText('Updating…')).toBeTruthy();
  expect(screen.getByText('Updating Everyday debit…').getAttribute('role')).toBe('status');
  const navigation = within(screen.getByRole('navigation'));
  await user.click(navigation.getByRole('link', { name: 'Activity' }));
  const activity = within(await screen.findByRole('region', { name: 'Session activity' }));
  await user.click(activity.getByRole('radio', { name: 'Frozen' }));
  rejectUpdate(new Error('Simulated failure'));
  expect((await screen.findByText('Could not update Everyday debit. Try again.')).getAttribute('role')).toBe('alert');
  expect(activity.getByRole('radio', { name: 'Frozen', checked: true })).toBeTruthy();
  expect(activity.queryByRole('listitem')).toBeNull();
  await user.click(activity.getByRole('radio', { name: 'All changes' }));
  expect(activity.queryByRole('listitem')).toBeNull();
  await user.click(navigation.getByRole('link', { name: 'Cards' }));
  const reopenedCard = within(await screen.findByRole('article', { name: 'Everyday debit' }));
  expect(reopenedCard.getByText('Could not update Everyday debit. Try again.')).toBeTruthy();
  expect(reopenedCard.getByText('Active')).toBeTruthy();
  await user.click(reopenedCard.getByRole('button', { name: 'Freeze card: Everyday debit' }));
  expect(await reopenedCard.findByText('Frozen')).toBeTruthy();
  expect(screen.queryByText('Could not update Everyday debit. Try again.')).toBeNull();
  await user.click(navigation.getByRole('link', { name: 'Activity' }));
  const successfulActivity = within(await screen.findByRole('region', { name: 'Session activity' }));
  expect(successfulActivity.getAllByRole('listitem')).toHaveLength(1);
});
