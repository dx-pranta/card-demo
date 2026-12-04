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
