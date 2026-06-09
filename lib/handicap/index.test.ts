import { describe, expect, it } from "vitest";
import { calculateOpenGolfIndex, calculateScoreDifferential } from "./index";

describe("calculateScoreDifferential", () => {
  it("calculates and rounds a score differential to one decimal place", () => {
    expect(calculateScoreDifferential({ adjustedGrossScore: 78, courseRating: 71.2, slopeRating: 132 })).toBe(5.8);
  });

  it("applies PCC when provided", () => {
    expect(calculateScoreDifferential({ adjustedGrossScore: 82, courseRating: 70, slopeRating: 120, pcc: 1 })).toBe(10.4);
  });

  it("rejects invalid slope ratings", () => {
    expect(() => calculateScoreDifferential({ adjustedGrossScore: 80, courseRating: 70, slopeRating: 0 })).toThrow("Slope rating");
  });
});

describe("calculateOpenGolfIndex", () => {
  it("uses the best 8 differentials from the most recent 20 rounds", () => {
    const rounds = Array.from({ length: 22 }, (_, index) => ({
      id: `round-${index + 1}`,
      datePlayed: `2026-05-${String(index + 1).padStart(2, "0")}`,
      adjustedGrossScore: 80 + index,
      courseRating: 70,
      slopeRating: 113,
      differential: index + 1,
    }));

    const result = calculateOpenGolfIndex(rounds);

    expect(result.roundsConsidered).toHaveLength(20);
    expect(result.bestRounds).toHaveLength(8);
    expect(result.bestRounds.map((round) => round.differential)).toEqual([3, 4, 5, 6, 7, 8, 9, 10]);
    expect(result.indexValue).toBe(6.5);
  });

  it("returns null when no rounds exist", () => {
    expect(calculateOpenGolfIndex([]).indexValue).toBeNull();
  });
});
