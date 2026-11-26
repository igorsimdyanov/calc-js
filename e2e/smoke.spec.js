import { test, expect } from '@playwright/test';

test('TC-UI-01: исходное состояние после загрузки', async ({ page }) => {
  await page.goto('/');                                                 // шаг 1

  await expect(page.getByRole('heading', { name: 'Стандартный' })).toBeVisible();
  await expect(page.getByTestId('display')).toHaveText('0');
  await expect(page.getByTestId('expression')).toBeEmpty();
  await expect(page.getByTestId('memory-indicator')).toBeHidden();
  await expect(page.getByTestId('btn-mc')).toBeDisabled();             // шаг 2
  await expect(page.getByTestId('btn-mr')).toBeDisabled();
  await expect(page.getByTestId('history')).toContainText('Журнал пока пуст');   // 3
  await expect(page.getByTestId('app-version'))
    .toHaveText('Учебный проект · версия 1.0.0');                      // шаг 4
});

test('12 + 30 = 42', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: '1', exact: true }).click();
  await page.getByRole('button', { name: '2', exact: true }).click();
  await page.getByRole('button', { name: 'Плюс' }).click();
  await page.getByRole('button', { name: '3', exact: true }).click();
  await page.getByRole('button', { name: '0', exact: true }).click();
  await page.getByRole('button', { name: 'Равно' }).click();

  await expect(page.getByTestId('display')).toHaveText('42');
  await expect(page.getByTestId('expression')).toHaveText('12 + 30 =');
});
