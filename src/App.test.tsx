// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { App } from './App';

beforeEach(() => window.history.replaceState(null, '', '#cards'));
afterEach(cleanup);

test('shows two active debit cards', () => {
  render(<App />);
  expect(screen.getAllByRole('article')).toHaveLength(2);
  expect(screen.getAllByText('Active')).toHaveLength(2);
});

test('opens the customer activity page directly', () => {
  window.history.replaceState(null, '', '#activity');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Activity', level: 1 })).toBeTruthy();
  const activity = within(screen.getByRole('region', { name: 'Session activity' }));
  expect(activity.queryByRole('listitem')).toBeNull();
  expect(activity.getByRole('radio', { name: 'All changes', checked: true })).toBeTruthy();
  expect(activity.getAllByRole('radio')).toHaveLength(3);
  const card = within(activity.getByRole('combobox', { name: 'Filter by card' }));
  expect(card.getAllByRole('option').map(option => option.textContent)).toEqual([
    'All cards', 'Everyday debit', 'Travel debit',
  ]);
  expect(card.getByRole('option', { name: 'All cards', selected: true })).toBeTruthy();
  expect(activity.getByText('Successful freeze and unfreeze changes will appear here.')).toBeTruthy();
  expect(activity.getByRole('link', { name: 'Manage cards' })).toBeTruthy();
});

test('navigates from Overview and preserves card changes across pages', async () => {
  window.history.replaceState(null, '', '/');
  const user = userEvent.setup();
  const { unmount } = render(<App />);

  const main = within(screen.getByRole('main'));
  const navigation = within(screen.getByRole('navigation'));
  expect(main.getByRole('heading', { name: 'Overview', level: 1 })).toBeTruthy();
  expect(main.getByRole('link', { name: 'View activity' })).toBeTruthy();
  await user.click(main.getByRole('link', { name: 'Manage cards' }));
  const heading = await screen.findByRole('heading', { name: 'Cards', level: 1 });
  expect(document.activeElement).toBe(heading);
  await user.click(screen.getByRole('button', { name: 'Freeze card: Everyday debit' }));
  await screen.findByRole('button', { name: 'Unfreeze card: Everyday debit' });
  await user.click(navigation.getByRole('link', { name: 'Overview' }));
  await main.findByRole('heading', { name: 'Overview', level: 1 });
  const everyday = within(main.getByRole('article', { name: 'Everyday debit' }));
  const travel = within(main.getByRole('article', { name: 'Travel debit' }));
  expect(everyday.getByText('Frozen')).toBeTruthy();
  expect(travel.getByText('Active')).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Unfreeze card: Everyday debit' })).toBeNull();

  await user.click(main.getByRole('link', { name: 'View activity' }));
  const activity = within(await main.findByRole('region', { name: 'Session activity' }));
  expect(activity.getAllByRole('listitem')).toHaveLength(1);
  expect(activity.getByText('Card frozen')).toBeTruthy();
  expect(navigation.getByRole('link', { name: 'Activity' }).getAttribute('aria-current')).toBe('page');

  await user.click(navigation.getByRole('link', { name: 'Cards' }));
  await user.click(await main.findByRole('button', { name: 'Unfreeze card: Everyday debit' }));
  await main.findByRole('button', { name: 'Freeze card: Everyday debit' });
  await user.click(navigation.getByRole('link', { name: 'Activity' }));
  const entries = within(await main.findByRole('region', { name: 'Session activity' })).getAllByRole('listitem');
  expect(entries).toHaveLength(2);
  expect(within(entries[0]).getByText('Card unfrozen')).toBeTruthy();
  expect(within(entries[1]).getByText('Card frozen')).toBeTruthy();

  unmount();
  render(<App />);
  expect(within(screen.getByRole('region', { name: 'Session activity' })).queryByRole('listitem')).toBeNull();
  await user.click(within(screen.getByRole('navigation')).getByRole('link', { name: 'Cards' }));
  const cards = await screen.findAllByRole('article');
  expect(cards).toHaveLength(2);
  for (const card of cards) expect(within(card).getByText('Active')).toBeTruthy();
});

test('falls back to Overview from an old walkthrough link', () => {
  window.history.replaceState(null, '', '#walkthrough');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Overview', level: 1 })).toBeTruthy();
  expect(screen.queryByRole('link', { name: 'Demo walkthrough' })).toBeNull();
});

test('skips navigation without changing the current page', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Skip to main content' }));
  await user.keyboard('{Enter}');
  expect(document.activeElement).toBe(screen.getByRole('main'));
  expect(window.location.hash).toBe('#cards');
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Freeze card: Everyday debit' }));
});

test('filters session activity by change type across both cards', async () => {
  const user = userEvent.setup();
  const { unmount } = render(<App />);

  await user.click(screen.getByRole('button', { name: 'Freeze card: Everyday debit' }));
  await screen.findByRole('button', { name: 'Unfreeze card: Everyday debit' });
  await user.click(screen.getByRole('button', { name: 'Freeze card: Travel debit' }));
  await screen.findByRole('button', { name: 'Unfreeze card: Travel debit' });
  await user.click(screen.getByRole('link', { name: 'Activity' }));

  const activity = within(await screen.findByRole('region', { name: 'Session activity' }));
  const filters = within(activity.getByRole('group', { name: 'Filter by change' }));
  const allChanges = filters.getByRole('radio', { name: 'All changes', checked: true });
  await user.tab();
  expect(document.activeElement).toBe(allChanges);
  await user.click(filters.getByRole('radio', { name: 'Frozen' }));
  expect(document.activeElement).toBe(filters.getByRole('radio', { name: 'Frozen', checked: true }));

  const [travel, everyday] = activity.getAllByRole('listitem');
  expect(within(travel).getByText('Travel debit')).toBeTruthy();
  expect(within(travel).getByText('Ending in 7316')).toBeTruthy();
  expect(within(everyday).getByText('Everyday debit')).toBeTruthy();
  expect(within(everyday).getByText('Ending in 2048')).toBeTruthy();
  expect(activity.getAllByText('Card frozen')).toHaveLength(2);

  await user.click(filters.getByRole('radio', { name: 'Unfrozen' }));
  expect(activity.getByText('No unfreeze changes this session')).toBeTruthy();

  await user.click(screen.getByRole('link', { name: 'Cards' }));
  await user.click(await screen.findByRole('button', { name: 'Unfreeze card: Everyday debit' }));
  await screen.findByRole('button', { name: 'Freeze card: Everyday debit' });
  await user.click(screen.getByRole('link', { name: 'Activity' }));

  const reopenedActivity = within(await screen.findByRole('region', { name: 'Session activity' }));
  expect(reopenedActivity.getByRole('radio', { name: 'All changes', checked: true })).toBeTruthy();
  expect(reopenedActivity.getAllByRole('listitem')).toHaveLength(3);
  await user.click(reopenedActivity.getByRole('radio', { name: 'Unfrozen' }));
  const unfreeze = within(reopenedActivity.getByRole('listitem'));
  expect(unfreeze.getByText('Everyday debit')).toBeTruthy();
  expect(unfreeze.getByText('Card unfrozen')).toBeTruthy();
  await user.click(reopenedActivity.getByRole('radio', { name: 'Frozen' }));
  expect(reopenedActivity.getAllByRole('listitem')).toHaveLength(2);
  expect(within(reopenedActivity.getByRole('list')).getByText('Everyday debit')).toBeTruthy();
  await user.click(reopenedActivity.getByRole('radio', { name: 'All changes' }));
  expect(reopenedActivity.getAllByRole('listitem')).toHaveLength(3);

  await user.click(reopenedActivity.getByRole('radio', { name: 'Frozen' }));
  unmount();
  render(<App />);
  expect(screen.getByRole('radio', { name: 'All changes', checked: true })).toBeTruthy();
});

test('combines card and change filters for historical activity', async () => {
  const user = userEvent.setup();
  render(<App />);

  for (const name of ['Everyday debit', 'Travel debit']) {
    await user.click(screen.getByRole('button', { name: 'Freeze card: ' + name }));
    await screen.findByRole('button', { name: 'Unfreeze card: ' + name });
  }
  await user.click(screen.getByRole('button', { name: 'Unfreeze card: Everyday debit' }));
  await screen.findByRole('button', { name: 'Freeze card: Everyday debit' });
  await user.click(screen.getByRole('link', { name: 'Activity' }));

  const activity = within(await screen.findByRole('region', { name: 'Session activity' }));
  const card = activity.getByRole('combobox', { name: 'Filter by card' });
  await user.selectOptions(card, 'Travel debit');
  await user.click(activity.getByRole('radio', { name: 'Frozen' }));
  const freeze = within(activity.getByRole('listitem'));
  expect(freeze.getByText('Travel debit')).toBeTruthy();
  expect(freeze.getByText('Card frozen')).toBeTruthy();

  await user.click(activity.getByRole('radio', { name: 'Unfrozen' }));
  expect(activity.queryByRole('listitem')).toBeNull();
  expect(activity.getByText('No activity matches these filters')).toBeTruthy();

  await user.selectOptions(card, 'All cards');
  const unfreeze = within(activity.getByRole('listitem'));
  expect(unfreeze.getByText('Everyday debit')).toBeTruthy();
  expect(unfreeze.getByText('Card unfrozen')).toBeTruthy();

  await user.selectOptions(card, 'Travel debit');
  await user.click(screen.getByRole('link', { name: 'Cards' }));
  await screen.findByRole('heading', { name: 'Cards', level: 1 });
  await user.click(screen.getByRole('link', { name: 'Activity' }));
  const reopened = within(await screen.findByRole('region', { name: 'Session activity' }));
  expect(reopened.getByRole('option', { name: 'All cards', selected: true })).toBeTruthy();
  expect(reopened.getByRole('radio', { name: 'All changes', checked: true })).toBeTruthy();
  expect(reopened.getAllByRole('listitem')).toHaveLength(3);
});
