import { solveAlphametic, getNumber, checkEquation } from './solver';

describe('Alphametic Solver Utils', () => {
  test('getNumber converts word to number based on mapping', () => {
    const mapping = { 'A': 1, 'B': 2, 'C': 3 };
    expect(getNumber('ABC', mapping)).toBe(123);
    expect(getNumber('CBA', mapping)).toBe(321);
  });

  test('checkEquation validates correctly', () => {
    const mapping = { 'S': 9, 'E': 5, 'N': 6, 'D': 7, 'M': 1, 'O': 0, 'R': 8, 'Y': 2 };
    expect(checkEquation('SEND', 'MORE', 'MONEY', '+', mapping)).toBe(true);
    expect(checkEquation('SEND', 'MORE', 'MONEY', '-', mapping)).toBe(false);
  });
});

describe('solveAlphametic', () => {
  test('solves SEND + MORE = MONEY', () => {
    const result = solveAlphametic('SEND', 'MORE', 'MONEY', '+');
    expect(result.success).toBe(true);
    expect(result.solution).toBeDefined();
    if (result.solution) {
      expect(result.solution['S']).toBe(9);
      expect(result.solution['M']).toBe(1);
      expect(result.solution['Y']).toBe(2);
    }
  });

  test('solves USSR + USA = PEACE', () => {
    const result = solveAlphametic('USSR', 'USA', 'PEACE', '+');
    expect(result.success).toBe(true);
    expect(result.solution).toBeDefined();
  });

  test('returns failure for impossible equations', () => {
    const result = solveAlphametic('A', 'B', 'C', '*');
    // A * B = C has many solutions, but if we pick something impossible...
    // Actually A*B=C is easy. Let's try something with too many letters.
    const result2 = solveAlphametic('ABCDEFGHIJK', 'L', 'M', '+');
    expect(result2.success).toBe(false);
  });
});
