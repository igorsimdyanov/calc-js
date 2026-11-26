import { test, expect } from '@playwright/test';

// TC-KBD-02: один шаблон теста — четыре набора данных
const cases = [
  { keys: '12+30', enter: 'Enter', display: '42', expression: '12 + 30 =' },
  { keys: '9-4',   enter: '=',     display: '5',  expression: '9 − 4 =' },
  { keys: '6*7',   enter: 'Enter', display: '42', expression: '6 × 7 =' },
  { keys: '8/2',   enter: 'Enter', display: '4',  expression: '8 ÷ 2 =' },
];

for (const c of cases) {
  test(`TC-KBD-02: ${c.keys} и ${c.enter} → ${c.display}`, async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('display').click();   // фокус на странице калькулятора
    await page.keyboard.type(c.keys);
    await page.keyboard.press(c.enter);
    await expect(page.getByTestId('display')).toHaveText(c.display);
    await expect(page.getByTestId('expression')).toHaveText(c.expression);
  });
}

test('TC-KBD-05: клавиши очистки', async ({ page }) => {
  const display = page.getByTestId('display');
  const expression = page.getByTestId('expression');
  await page.goto('/');
  await display.click();

  await page.keyboard.type('123');
  await page.keyboard.press('Backspace');
  await expect(display).toHaveText('12');

  await page.keyboard.type('+34');
  await page.keyboard.press('Delete');
  await expect(display).toHaveText('0');
  await expect(expression).toHaveText('12 +');

  await page.keyboard.press('Escape');
  await expect(display).toHaveText('0');
  await expect(expression).toBeEmpty();
});
