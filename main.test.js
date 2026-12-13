const { add, subtract, multiply } = require('./main');

describe('add function', () => {
  test('adds two numbers correctly', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds a negative and a positive number', () => {
    expect(add(-1, 1)).toBe(0);
  });
});

describe('subtract function', () => {
  test('subtracts two numbers correctly', () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test('returns a negative result when the second number is bigger', () => {
    expect(subtract(3, 5)).toBe(-2);
  });
});

describe('multiply function', () => {
  test('multiplies two numbers correctly', () => {
    expect(multiply(4, 3)).toBe(12);
  });

  test('returns 0 when multiplying by zero', () => {
    expect(multiply(5, 0)).toBe(0);
  });
});