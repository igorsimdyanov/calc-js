import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');                      // ОП-1: исходное состояние
});

test('TC-INP-02: ведущие нули не допускаются', async ({ page }) => {
  const display = page.getByTestId('display');
  const zero = page.getByTestId('btn-digit-0');

  await zero.click();
  await zero.click();
  await zero.click();
  await expect(display).toHaveText('0');

  await page.getByTestId('btn-digit-5').click();
  await expect(display).toHaveText('5');
});

test('TC-INP-05: второй разделитель игнорируется', async ({ page }) => {
  const display = page.getByTestId('display');

  await page.getByTestId('btn-digit-1').click();
  await page.getByTestId('btn-decimal').click();
  await page.getByTestId('btn-digit-2').click();
  await expect(display).toHaveText('1,2');

  await page.getByTestId('btn-decimal').click();
  await expect(display).toHaveText('1,2');

  await page.getByTestId('btn-digit-3').click();
  await expect(display).toHaveText('1,23');
});

test('TC-INP-08: разбиение на разряды при вводе', async ({ page }) => {
  const display = page.getByTestId('display');

  for (const d of '1234') await page.getByTestId(`btn-digit-${d}`).click();
  await expect(display).toHaveText('1 234');

  for (const d of '567') await page.getByTestId(`btn-digit-${d}`).click();
  await expect(display).toHaveText('1 234 567');

  await page.getByTestId('btn-decimal').click();
  await page.getByTestId('btn-digit-5').click();
  await expect(display).toHaveText('1 234 567,5');
});

test('TC-INP-12: CE очищает только текущий ввод', async ({ page }) => {
  const display = page.getByTestId('display');
  const expression = page.getByTestId('expression');

  await page.getByRole('button', { name: '1', exact: true }).click();
  await page.getByRole('button', { name: '2', exact: true }).click();
  await page.getByRole('button', { name: 'Плюс' }).click();
  await page.getByRole('button', { name: '3', exact: true }).click();
  await page.getByRole('button', { name: '4', exact: true }).click();
  await expect(display).toHaveText('34');
  await expect(expression).toHaveText('12 +');

  await page.getByRole('button', { name: 'Очистить ввод' }).click();
  await expect(display).toHaveText('0');
  await expect(expression).toHaveText('12 +');

  await page.getByRole('button', { name: '5', exact: true }).click();
  await page.getByRole('button', { name: 'Равно' }).click();
  await expect(display).toHaveText('17');
  await expect(expression).toHaveText('12 + 5 =');
});
