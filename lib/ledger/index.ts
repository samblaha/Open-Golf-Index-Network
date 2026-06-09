import { createHash } from "node:crypto";

export type CanonicalScorePayload = {
  userId: string;
  roundId: string;
  datePlayed: string;
  courseId: string;
  teeSetId: string;
  adjustedGrossScore: number;
  courseRating: number;
  slopeRating: number;
  differential: number;
  previousScoreHash: string | null;
  createdAt: string;
};

export type ScoreHashRecord = {
  canonicalPayloadJson: string;
  scoreHash: string;
  previousScoreHash: string | null;
};

export function canonicalizeScorePayload(payload: CanonicalScorePayload): string {
  const ordered = Object.keys(payload)
    .sort()
    .reduce<Record<string, unknown>>((acc, key) => {
      acc[key] = payload[key as keyof CanonicalScorePayload];
      return acc;
    }, {});

  return JSON.stringify(ordered);
}

export function hashScorePayload(payload: CanonicalScorePayload): ScoreHashRecord {
  const canonicalPayloadJson = canonicalizeScorePayload(payload);
  const scoreHash = createHash("sha256").update(canonicalPayloadJson).digest("hex");

  return {
    canonicalPayloadJson,
    scoreHash,
    previousScoreHash: payload.previousScoreHash,
  };
}

export function validateHashChain(records: ScoreHashRecord[]): boolean {
  return records.every((record, index) => {
    if (index === 0) return record.previousScoreHash === null;
    return record.previousScoreHash === records[index - 1].scoreHash;
  });
}
