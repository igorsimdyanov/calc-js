import { test, expect } from './fixtures.js';

// Узкий экран, как у iPhone: журнал прячется за кнопкой
test.use({ viewport: { width: 375, height: 667 } });

test('TC-HIS-09: журнал на узком экране', async ({ calc, page }) => {
  await calc.press('2', '+', '3', '=');

  await test.step('1. Журнал скрыт, в заголовке — кнопка', async () => {
    await expect(calc.history).toBeHidden();
    await expect(calc.historyButton).toBeVisible();
  });

  await test.step('2. Кнопка открывает журнал', async () => {
    await calc.historyButton.click();
    await expect(calc.historyExpressions).toHaveText(['2 + 3 =']);
  });

  await test.step('3. Кнопка × закрывает журнал', async () => {
    await page.getByRole('button', { name: 'Закрыть журнал' }).click();
    await expect(calc.history).toBeHidden();
  });
});

test('TC-HIS-10: выбор записи на узком экране', async ({ calc }) => {
  await calc.press('2', '+', '3', '=', 'C');

  await calc.historyButton.click();
  await calc.historyItems.first().click();

  await expect(calc.history).toBeHidden();
  await expect(calc.display).toHaveText('5');
  await expect(calc.expression).toHaveText('2 + 3 =');
});
