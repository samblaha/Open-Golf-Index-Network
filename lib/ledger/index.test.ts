import { describe, expect, it } from "vitest";
import { canonicalizeScorePayload, hashScorePayload, validateHashChain } from "./index";

const payload = {
  userId: "user_1",
  roundId: "round_1",
  datePlayed: "2026-06-01",
  courseId: "course_1",
  teeSetId: "tee_1",
  adjustedGrossScore: 78,
  courseRating: 71.2,
  slopeRating: 132,
  differential: 5.8,
  previousScoreHash: null,
  createdAt: "2026-06-01T12:00:00.000Z",
};

describe("ledger hashing", () => {
  it("canonicalizes score payload keys before hashing", () => {
    expect(canonicalizeScorePayload(payload)).toBe(
      '{"adjustedGrossScore":78,"courseId":"course_1","courseRating":71.2,"createdAt":"2026-06-01T12:00:00.000Z","datePlayed":"2026-06-01","differential":5.8,"previousScoreHash":null,"roundId":"round_1","slopeRating":132,"teeSetId":"tee_1","userId":"user_1"}',
    );
  });

  it("creates a deterministic SHA-256 score hash", () => {
    expect(hashScorePayload(payload).scoreHash).toHaveLength(64);
    expect(hashScorePayload(payload).scoreHash).toBe(hashScorePayload(payload).scoreHash);
  });

  it("validates a per-player previousScoreHash chain", () => {
    const first = hashScorePayload(payload);
    const second = hashScorePayload({ ...payload, roundId: "round_2", previousScoreHash: first.scoreHash });

    expect(validateHashChain([first, second])).toBe(true);
    expect(validateHashChain([second, first])).toBe(false);
  });
});
