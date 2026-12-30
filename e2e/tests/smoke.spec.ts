import { expect, test } from '@playwright/test';

test('the page loads and reaches the database through the API', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Expense Approval' })).toBeVisible();
  await expect(page.getByText('Database: up')).toBeVisible();
});
