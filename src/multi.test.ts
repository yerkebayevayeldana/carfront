import { describe, test, expect } from 'vitest';
import { calcMulti } from './multi';

describe("calcMulti", () => {
  test("2 * 3 equals 6", () => {
    expect(calcMulti(2, 3)).toBe(6);
  });
});
