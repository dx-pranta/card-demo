import { expect, test } from '@playwright/test';

test('freeze Everyday debit by keyboard and review its activity', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Overview', level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'Manage cards' }).click();
  await expect(page.getByRole('heading', { name: 'Cards', level: 1 })).toBeFocused();

  const everyday = page.getByRole('article', { name: 'Everyday debit' });
  const travel = page.getByRole('article', { name: 'Travel debit' });
  await page.keyboard.press('Tab');
  await expect(everyday.getByRole('button', { name: 'Freeze card: Everyday debit', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');

  await expect(everyday.getByText('Frozen', { exact: true })).toBeVisible();
  await expect(travel.getByText('Active', { exact: true })).toBeVisible();
  await expect(everyday.getByRole('button', { name: 'Unfreeze card: Everyday debit', exact: true })).toBeFocused();

  await page.getByRole('link', { name: 'Activity', exact: true }).click();
  const entries = page.getByRole('region', { name: 'Session activity' }).getByRole('listitem');
  await expect(entries).toHaveCount(1);
  await expect(entries.getByText('Everyday debit', { exact: true })).toBeVisible();
  await expect(entries.getByText('Card frozen', { exact: true })).toBeVisible();
});
