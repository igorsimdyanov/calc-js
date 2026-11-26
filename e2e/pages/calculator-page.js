// Page Object: тесты говорят на языке тест-кейсов, а локаторы живут в одном месте
const BUTTONS = {
  '+': 'add', '−': 'subtract', '×': 'multiply', '÷': 'divide', '=': 'equals',
  ',': 'decimal', '%': 'percent', '+/−': 'negate',
  'CE': 'clear-entry', 'C': 'clear', '⌫': 'backspace',
  'x²': 'square', '²√x': 'sqrt', '¹⁄ₓ': 'reciprocal',
  'MC': 'mc', 'MR': 'mr', 'M+': 'm-plus', 'M−': 'm-minus', 'MS': 'ms',
};

export class CalculatorPage {
  constructor(page) {
    this.page = page;
    this.display = page.getByTestId('display');
    this.expression = page.getByTestId('expression');
    this.memoryIndicator = page.getByTestId('memory-indicator');
    this.history = page.getByTestId('history');
    this.historyItems = page.getByTestId('history-item');
    this.historyExpressions = this.historyItems.locator('.history__expression');
    this.historyResults = this.historyItems.locator('.history__result');
    this.historyButton = page.getByTestId('btn-history');
    this.clearHistoryButton = page.getByTestId('btn-history-clear');
  }

  async open() {
    await this.page.goto('/');
  }

  // press('1', '2', '+', '3', '0', '=') — кнопки так, как они подписаны
  async press(...keys) {
    for (const key of keys) {
      const id = /^\d$/.test(key) ? `digit-${key}` : BUTTONS[key];
      if (!id) throw new Error(`Нет такой кнопки: ${key}`);
      await this.page.getByTestId(`btn-${id}`).click();
    }
  }
}
