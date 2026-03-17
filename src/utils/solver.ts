/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Operator = '+' | '-' | '*';

export interface Solution {
  [key: string]: number;
}

export interface SolverResult {
  success: boolean;
  solution: Solution | null;
  iterations: number;
  time: number;
}

export const getNumber = (word: string, mapping: Solution): number => {
  let num = 0;
  for (const char of word.toUpperCase()) {
    num = num * 10 + mapping[char];
  }
  return num;
};

export const checkEquation = (
  word1: string,
  word2: string,
  result: string,
  operator: Operator,
  mapping: Solution
): boolean => {
  const n1 = getNumber(word1, mapping);
  const n2 = getNumber(word2, mapping);
  const res = getNumber(result, mapping);

  switch (operator) {
    case '+': return n1 + n2 === res;
    case '-': return n1 - n2 === res;
    case '*': return n1 * n2 === res;
    default: return false;
  }
};

export const solveAlphametic = (
  word1: string,
  word2: string,
  result: string,
  operator: Operator
): SolverResult => {
  const startTime = performance.now();
  let iterations = 0;

  const allChars = (word1 + word2 + result).toUpperCase().split('');
  const uniqueLetters = Array.from(new Set(allChars.filter(char => /[A-Z]/.test(char))));
  
  const leading = new Set<string>();
  if (word1.length > 1) leading.add(word1[0].toUpperCase());
  if (word2.length > 1) leading.add(word2[0].toUpperCase());
  if (result.length > 1) leading.add(result[0].toUpperCase());

  const mapping: Solution = {};
  const usedDigits = new Array(10).fill(false);
  let foundSolution: Solution | null = null;

  const backtrack = (index: number): boolean => {
    iterations++;
    if (index === uniqueLetters.length) {
      if (checkEquation(word1, word2, result, operator, mapping)) {
        foundSolution = { ...mapping };
        return true;
      }
      return false;
    }

    const char = uniqueLetters[index];
    for (let digit = 0; digit <= 9; digit++) {
      if (usedDigits[digit]) continue;
      if (digit === 0 && leading.has(char)) continue;

      mapping[char] = digit;
      usedDigits[digit] = true;
      if (backtrack(index + 1)) return true;
      usedDigits[digit] = false;
    }
    return false;
  };

  const success = backtrack(0);
  const endTime = performance.now();

  return {
    success,
    solution: foundSolution,
    iterations,
    time: Math.round(endTime - startTime)
  };
};
