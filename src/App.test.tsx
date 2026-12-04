// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { App } from './App';

afterEach(cleanup);

test('shows two active debit cards', () => {
  render(<App />);
  expect(screen.getAllByRole('article')).toHaveLength(2);
  expect(screen.getAllByText('Active')).toHaveLength(2);
});
