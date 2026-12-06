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

test('unfreeze Everyday debit by keyboard and show newest activity first', async ({ page }) => {
  await page.goto('/#cards');

  const everyday = page.getByRole('article', { name: 'Everyday debit' });
  const travel = page.getByRole('article', { name: 'Travel debit' });
  const freeze = everyday.getByRole('button', { name: 'Freeze card: Everyday debit', exact: true });
  const unfreeze = everyday.getByRole('button', { name: 'Unfreeze card: Everyday debit', exact: true });

  await freeze.press('Enter');
  await expect(everyday.getByText('Frozen', { exact: true })).toBeVisible();
  await expect(travel.getByText('Active', { exact: true })).toBeVisible();
  await expect(unfreeze).toBeFocused();
  await page.keyboard.press('Space');

  await expect(everyday.getByText('Active', { exact: true })).toBeVisible();
  await expect(travel.getByText('Active', { exact: true })).toBeVisible();
  await expect(freeze).toBeFocused();

  await page.getByRole('link', { name: 'Activity', exact: true }).click();
  const entries = page.getByRole('region', { name: 'Session activity' }).getByRole('listitem');
  await expect(entries).toHaveCount(2);
  await expect(entries.nth(0).getByText('Card unfrozen', { exact: true })).toBeVisible();
  await expect(entries.nth(1).getByText('Card frozen', { exact: true })).toBeVisible();
  await expect(entries.getByText('Everyday debit', { exact: true })).toHaveCount(2);
});

test('reload clears activity and resets both cards to Active', async ({ page }) => {
  await page.goto('/#cards');

  const everyday = page.getByRole('article', { name: 'Everyday debit' });
  const travel = page.getByRole('article', { name: 'Travel debit' });
  await everyday.getByRole('button', { name: 'Freeze card: Everyday debit', exact: true }).click();
  await expect(everyday.getByText('Frozen', { exact: true })).toBeVisible();

  await page.getByRole('link', { name: 'Activity', exact: true }).click();
  const activity = page.getByRole('region', { name: 'Session activity' });
  const entries = activity.getByRole('listitem');
  await expect(entries.getByText('Card frozen', { exact: true })).toBeVisible();

  await page.reload();
  await expect(activity.getByRole('link', { name: 'Manage cards' })).toBeVisible();
  await expect(entries).toHaveCount(0);

  await activity.getByRole('link', { name: 'Manage cards' }).click();
  await expect(everyday.getByText('Active', { exact: true })).toBeVisible();
  await expect(travel.getByText('Active', { exact: true })).toBeVisible();
});

for (const width of [1280, 390]) {
  test(`operate both Activity filters by keyboard at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/#cards');
    await page.getByRole('button', { name: 'Freeze card: Travel debit', exact: true }).press('Enter');
    await expect(page.getByRole('button', { name: 'Unfreeze card: Travel debit' })).toBeVisible();
    await page.getByRole('link', { name: 'Activity' }).press('Enter');
    await expect(page.getByRole('heading', { name: 'Activity', level: 1 })).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(page.getByRole('radio', { name: 'All changes' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('radio', { name: 'Frozen', exact: true })).toBeChecked();
    await page.keyboard.press('Tab');
    const card = page.getByRole('combobox', { name: 'Filter by card' });
    await expect(card).toBeFocused();
    const entries = page.getByRole('region', { name: 'Session activity' }).getByRole('listitem');
    await expect(entries).toContainText('Travel debit');
    await page.keyboard.press('e');
    await expect(page.getByText('No activity matches these filters')).toBeVisible();
    await expect(entries).toHaveCount(0);
    await expect(card).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
