import { test, expect } from './fixtures.js';

const BLOCKED_ON_ERROR = ['percent', 'reciprocal', 'square', 'sqrt', 'divide', 'multiply',
  'subtract', 'add', 'negate', 'decimal', 'mc', 'mr', 'm-plus', 'm-minus', 'ms'];

test('TC-ERR-01: корень из отрицательного числа', async ({ calc }) => {
  await calc.press('9', '+/−');
  await expect(calc.display).toHaveText('-9');

  await calc.press('²√x');
  await expect(calc.display).toHaveText('Недопустимый ввод');
  await expect(calc.expression).toHaveText('√(-9)');
});

test('TC-ERR-05: при ошибке недоступны операции и память', async ({ calc, page }) => {
  await calc.press('9', '+/−', '²√x');

  for (const id of BLOCKED_ON_ERROR) {
    await expect(page.getByTestId(`btn-${id}`)).toBeDisabled();
  }
  for (const id of ['digit-0', 'digit-9', 'clear-entry', 'clear', 'backspace', 'equals']) {
    await expect(page.getByTestId(`btn-${id}`)).toBeEnabled();
  }
});

// Известный дефект (занятие 08): вместо сообщения на экране Infinity.
// test.fail — тест должен упасть; когда дефект исправят, он «покраснеет»
test.fail('TC-ERR-02: деление на ноль', async ({ calc }) => {
  await calc.press('5', '÷', '0', '=');
  await expect(calc.display).toHaveText('Деление на ноль невозможно', { timeout: 1000 });
});
