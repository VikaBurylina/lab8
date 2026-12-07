import { test, expect } from '@playwright/test';

test('create and complete a project', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Назва проєкту').fill('E2E Портал');
  await page.getByRole('button', { name: 'Додати', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Проєкт додано');
  await page.getByRole('button', { name: 'Завершити E2E Портал' }).click();
  await expect(page.getByText('E2E Портал — виконано', { exact: true }))
    .toBeVisible();
});

test('rejects short title', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Назва проєкту').fill('abcd');
  await page.getByRole('button', { name: 'Додати', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Некоректна назва');
});

test('rejects title consisting of spaces only', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Назва проєкту').fill('        ');
  await page.getByRole('button', { name: 'Додати', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Некоректна назва');
});
