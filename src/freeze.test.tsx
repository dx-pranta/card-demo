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
  const everyday = within(screen.getByRole('article', { name: 'Everyday debit' }));
  const status = within(everyday.getByRole('status'));
  await status.findByText('Everyday debit is now frozen.');
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Unfreeze card: Everyday debit' }));
  await user.keyboard('[Space]');
  await status.findByText('Everyday debit is now active.');
  expect(document.activeElement).toBe(action);
});

test('records a pending card update after navigating away', async () => {
  const user = userEvent.setup();
  let finishUpdate = () => {};
  render(<App updateCard={(id, status) => new Promise(resolve => {
    finishUpdate = () => resolve({ id, status, nickname: 'Everyday debit', lastFour: '2048', tone: 'ocean' });
  })} />);

  await user.click(screen.getByRole('button', { name: 'Freeze card: Everyday debit' }));
  const navigation = within(screen.getByRole('navigation'));
  await user.click(navigation.getByRole('link', { name: 'Activity' }));
  const activity = within(await screen.findByRole('region', { name: 'Session activity' }));
  expect(activity.queryByRole('listitem')).toBeNull();
  finishUpdate();
  expect(await activity.findByText('Card frozen')).toBeTruthy();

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
  expect(everyday.getByRole('button').getAttribute('aria-disabled')).toBe('true');
  rejectUpdate(new Error('Simulated failure'));
  expect((await everyday.findByRole('alert')).textContent).toContain('Try again');
  expect(everyday.getByText('Active')).toBeTruthy();
  const navigation = within(screen.getByRole('navigation'));
  await user.click(navigation.getByRole('link', { name: 'Activity' }));
  const activity = within(await screen.findByRole('region', { name: 'Session activity' }));
  expect(activity.queryByRole('listitem')).toBeNull();
  await user.click(navigation.getByRole('link', { name: 'Cards' }));
  await user.click(await screen.findByRole('button', { name: 'Freeze card: Everyday debit' }));
  expect(await everyday.findByText('Frozen')).toBeTruthy();
  expect(everyday.queryByRole('alert')).toBeNull();
  await user.click(navigation.getByRole('link', { name: 'Activity' }));
  const successfulActivity = within(await screen.findByRole('region', { name: 'Session activity' }));
  expect(successfulActivity.getAllByRole('listitem')).toHaveLength(1);
});
