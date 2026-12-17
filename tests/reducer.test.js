import { jest } from '@jest/globals';
import { calculatorReducer, initialState, displayValue } from '../src/logic/reducer.js';

// Нажимаем кнопки по очереди — так же, как пользователь
const press = (...actions) => actions.reduce(calculatorReducer, initialState);
const digit = (d) => ({ type: 'digit', digit: d });
const op = (o) => ({ type: 'operator', operator: o });
const equals = { type: 'equals' };
const decimal = { type: 'decimal' };

describe('сценарии нажатий', () => {
  test('12 + 30 = 42', () => {
    const state = press(digit('1'), digit('2'), op('+'), digit('3'), digit('0'), equals);
    expect(displayValue(state)).toBe('42');
    expect(state.expression).toBe('12 + 30 =');
  });

  test('1 + 0.5 = 1.5', () => {
    const state = press(digit('1'), op('+'), digit('0'), decimal, digit('5'), equals);
    expect(displayValue(state)).toBe('1,5');
    expect(state.expression).toBe('1 + 0,5 =');
  });

  test('цепочка слева направо: 2 + 3 × 4 = 20', () => {
    const state = press(digit('2'), op('+'), digit('3'), op('*'), digit('4'), equals);
    expect(displayValue(state)).toBe('20');
  });

  // Дефект: требование «Деление на ноль невозможно» не выполняется (TC-ERR-02)
  test.failing('деление на ноль', () => {
    const state = press(digit('5'), op('/'), digit('0'), equals);
    expect(displayValue(state)).toBe('Деление на ноль невозможно');
  });

  test('вычисление попадает в журнал', () => {
    const state = press(digit('2'), op('+'), digit('2'), equals);
    expect(state.history).toHaveLength(1);
    expect(state.history[0]).toEqual({ id: 1, expression: '2 + 2 =', result: '4' });
  });

  test('TC-ERR-02: деление на ноль', () => {
    const state = press(digit('5'), op('/'), digit('0'), equals);
    expect(displayValue(state)).toBe('Недопустимый ввод');
  });

  test('TC-ERR-02: деление на ноль при выборе следующей операции', () => {
    const state = press(digit('5'), op('/'), digit('0'), op('+'));
    expect(displayValue(state)).toBe('Недопустимый ввод');
  });

  test('TC-ERR-04: обратное значение от нуля', () => {
    const state = press(digit('0'), { type: 'unary', name: 'reciprocal' });
    expect(displayValue(state)).toBe('Недопустимый ввод');
  });  
});

describe('шпион', () => {
  afterEach(() => jest.restoreAllMocks());

  test('корень считается через Math.sqrt', () => {
    const spy = jest.spyOn(Math, 'sqrt');
    press(digit('9'), { type: 'unary', name: 'sqrt' });
    expect(spy).toHaveBeenCalledWith(9);
  });
});
