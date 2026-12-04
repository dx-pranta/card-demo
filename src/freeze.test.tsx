// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test } from 'vitest';
import { App } from './App';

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
  await user.tab();
  const action = screen.getByRole('button', { name: 'Freeze card: Everyday debit' });
  expect(document.activeElement).toBe(action);
  await user.keyboard('{Enter}');
  await screen.findByText('Everyday debit is now frozen.');
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Unfreeze card: Everyday debit' }));
  await user.keyboard('[Space]');
  await screen.findByText('Everyday debit is now active.');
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
  await user.tab();
  await user.keyboard('{Enter}{Enter}');
  expect(calls).toBe(1);
  expect(everyday.getByRole('button').getAttribute('aria-disabled')).toBe('true');
  rejectUpdate(new Error('Simulated failure'));
  expect((await everyday.findByRole('alert')).textContent).toContain('Try again');
  expect(everyday.getByText('Active')).toBeTruthy();
  await user.keyboard('{Enter}');
  expect(await everyday.findByText('Frozen')).toBeTruthy();
  expect(everyday.queryByRole('alert')).toBeNull();
});
