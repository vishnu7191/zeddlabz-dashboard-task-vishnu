import { twoSum } from "../utils/twoSum.js";

describe("twoSum()", () => {
  test("returns correct indices for valid pair", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });

  test("returns correct indices for different pair", () => {
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
  });

  test("returns empty array if no pair adds up to target", () => {
    expect(twoSum([1, 2, 3], 7)).toEqual([]);
  });

  test("handles edge case: empty array", () => {
    expect(twoSum([], 5)).toEqual([]);
  });

  test("handles edge case: single element", () => {
    expect(twoSum([10], 10)).toEqual([]);
  });
});
