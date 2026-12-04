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
  expect(within(screen.getByRole('region', { name: 'Session activity' })).queryByRole('listitem')).toBeNull();
  expect(within(screen.getByRole('main')).getByRole('link', { name: 'Manage cards' })).toBeTruthy();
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
