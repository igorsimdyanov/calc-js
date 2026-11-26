import { test as base, expect } from '@playwright/test';
import { CalculatorPage } from './pages/calculator-page.js';

// Фикстура calc: страница калькулятора в исходном состоянии (ОП-1)
export const test = base.extend({
  calc: async ({ page }, use) => {
    const calc = new CalculatorPage(page);
    await calc.open();
    await use(calc);
  },
});

export { expect };
