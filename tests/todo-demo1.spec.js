import { test, expect } from '@playwright/test';

test('test to-do app @sanity', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('buy grocery');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('go for walk');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('rest');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('play');
  await page.getByTestId('text-input').press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'buy grocery' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'rest' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByText('play').click();
  await expect(page.getByText('play')).toBeVisible();
  await page.getByText('go for walk').click();
  await expect(page.getByTestId('todo-list')).toContainText('go for walk');
  await page.getByRole('link', { name: 'All' }).click();
//   await expect(page.locator('todo-list li')).toHaveCount(2);
  await page.getByRole('link', { name: 'All' }).click();
  await expect(page.getByTestId('todo-list').locator('li')).toHaveCount(4);
});