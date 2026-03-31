import { describe, expect, it } from "vitest";
import { calculateRsi } from "../src/rsi";

describe("calculateRsi", () => {
  it("returns the expected sample RSI series length and bounded values", () => {
    const closes = [44, 44.15, 43.9, 44.35, 44.6, 45.1, 45.05, 44.8, 45.3, 45.55, 45.2, 45.7, 45.95, 46.1, 45.9, 46.35];
    const output = calculateRsi(closes, 14);

    expect(output).toHaveLength(2);
    expect(output[0]).toBeGreaterThan(0);
    expect(output[0]).toBeLessThan(100);
    expect(output[1]).toBeGreaterThan(0);
    expect(output[1]).toBeLessThan(100);
  });

  it("returns an empty series when not enough data is provided", () => {
    expect(calculateRsi([100, 101, 102], 14)).toEqual([]);
  });
});
