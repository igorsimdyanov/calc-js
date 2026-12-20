import { describe, expect, it } from 'vitest';
import {
  CalculatorError,
  OPERATORS,
  accumulate,
  calculate,
  negate,
  percent,
  reciprocal,
  square,
  squareRoot,
} from './arithmetic.js';
import { formatDisplay } from './format.js';

// Примеры модульных тестов. Дополните их своими сценариями.

describe('calculate', () => {
  it('складывает целые числа', () => {
    expect(calculate('2', '+', '3')).toBe(5);
  });

  it('умножает целые числа', () => {
    expect(calculate('7', '*', '8')).toBe(56);
  });

  it('складывает дробные числа без двоичной погрешности', () => {
    expect(calculate('0.1', '+', '0.2')).toBe(0.3);
  });

  it.each([
    ['10', '-', '15', -5],
    ['1', '/', '4', 0.25],
  ])('вычисляет %s %s %s = %d', (a, operator, b, expected) => {
    expect(calculate(a, operator, b)).toBe(expected);
  });

  it('отклоняет неизвестную операцию', () => {
    expect(() => calculate('1', '^', '2')).toThrow('Неизвестная операция');
  });
});

describe('squareRoot', () => {
  it('извлекает квадратный корень', () => {
    expect(squareRoot('9')).toBe(3);
  });

  it('не принимает отрицательные числа', () => {
    expect(() => squareRoot('-4')).toThrow(CalculatorError);
  });

  it('принимает ноль', () => {
    expect(squareRoot('0')).toBe(0);
  });

  it('показывает понятное сообщение для отрицательного числа', () => {
    expect(() => squareRoot('-4')).toThrow('Недопустимый ввод');
  });
});

describe('унарные операции', () => {
  it.each([
    ['3', 9],
    ['-3', 9],
    ['0', 0],
  ])('возводит %s в квадрат', (value, expected) => {
    expect(square(value)).toBe(expected);
  });

  it('вычисляет обратное значение', () => {
    expect(reciprocal('4')).toBe(0.25);
  });

  it('не принимает ноль для обратного значения', () => {
    expect(() => reciprocal('0')).toThrow(CalculatorError);
  });

  it('меняет знак числа', () => {
    expect(negate('5')).toBe(-5);
  });
});

describe('проценты', () => {
  it.each([
    ['200', '+', '5', 10],
    ['200', '-', '5', 10],
    ['200', '*', '5', 0.05],
    ['200', '/', '5', 0.05],
  ])('процент: %s %s %s → %s', (base, operator, value, expected) => {
    expect(percent(base, operator, value)).toBe(expected);
  });
});

describe('память', () => {
  it.each([
    [null, '5', 1, 5],
    [null, '5', -1, -5],
    ['10', '5', 1, 15],
    ['10', '5', -1, 5],
  ])('изменяет память: %s, %s, знак %d', (memory, value, sign, expected) => {
    expect(accumulate(memory, value, sign)).toBe(expected);
  });
});

describe('описание операций', () => {
  it.each([
    ['+', '+', 'Плюс'],
    ['-', '−', 'Минус'],
    ['*', '×', 'Умножить на'],
    ['/', '÷', 'Разделить на'],
  ])('содержит символ и название %s', (operator, symbol, name) => {
    expect(OPERATORS[operator]).toEqual({ symbol, name });
  });
});

describe('CalculatorError', () => {
  it('сохраняет имя и сообщение ошибки', () => {
    expect(new CalculatorError('Ошибка')).toMatchObject({
      name: 'CalculatorError',
      message: 'Ошибка',
    });
  });
});

describe('formatDisplay', () => {
  it('разбивает число на разряды и ставит десятичную запятую', () => {
    expect(formatDisplay('1234567.5')).toBe('1 234 567,5');
  });
});
