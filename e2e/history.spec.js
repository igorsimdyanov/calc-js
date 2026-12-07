import { test, expect } from './fixtures.js';

test('TC-HIS-02: вычисление попадает в журнал', async ({ calc }) => {
  await calc.press('1', '2', '+', '3', '0');
  await expect(calc.historyItems).toHaveCount(0);

  await calc.press('=');
  await expect(calc.historyExpressions).toHaveText(['12 + 30 =']);
  await expect(calc.historyResults).toHaveText(['42']);
  await expect(calc.clearHistoryButton).toBeEnabled();
});

test('TC-HIS-03: новые записи сверху', async ({ calc }) => {
  await calc.press('1', '+', '1', '=');
  await calc.press('2', '+', '2', '=');

  await expect(calc.historyExpressions).toHaveText(['2 + 2 =', '1 + 1 =']);
  await expect(calc.historyResults).toHaveText(['4', '2']);
});

test('TC-HIS-05: не более 30 записей', async ({ calc }) => {
  await calc.press('1', '+', '1', '=');
  for (let i = 0; i < 29; i++) await calc.press('=');
  await expect(calc.display).toHaveText('31');
  await expect(calc.historyItems).toHaveCount(30);

  await calc.press('=');
  await expect(calc.display).toHaveText('32');
  await expect(calc.historyItems).toHaveCount(30);
  await expect(calc.historyExpressions.first()).toHaveText('31 + 1 =');
  await expect(calc.historyExpressions.last()).toHaveText('2 + 1 =');
});

test('TC-HIS-06: возврат результата из журнала', async ({ calc }) => {
  await calc.press('1', '+', '1', '=');      // предусловия
  await calc.press('2', '+', '2', '=');
  await calc.press('C');

  await test.step('1. Щёлкнуть по записи «1 + 1 =»', async () => {
    await calc.historyItems.filter({ hasText: '1 + 1 =' }).click();
    await expect(calc.display).toHaveText('2');
    await expect(calc.expression).toHaveText('1 + 1 =');
  });

  await test.step('2. Нажать ×, набрать 3, нажать =', async () => {
    await calc.press('×', '3', '=');
    await expect(calc.display).toHaveText('6');
    await expect(calc.expression).toHaveText('2 × 3 =');
  });

  await expect(calc.historyExpressions)       // постусловия
    .toHaveText(['2 × 3 =', '2 + 2 =', '1 + 1 =']);
});

test('TC-HIS-07: очистка журнала', async ({ calc }) => {
  await calc.press('2', '+', '3', '=');
  await calc.press('7', 'MS');
  await expect(calc.memoryIndicator).toBeVisible();

  await test.step('1. Нажать кнопку с корзиной', async () => {
    await calc.clearHistoryButton.click();
    await expect(calc.history).toContainText('Журнал пока пуст');
    await expect(calc.clearHistoryButton).toBeDisabled();
    await expect(calc.display).toHaveText('7');
    await expect(calc.memoryIndicator).toBeVisible();
  });

  await test.step('2. Нажать C, затем MR', async () => {
    await calc.press('C', 'MR');
    await expect(calc.display).toHaveText('7');
  });
});
