export type RoundDifferentialInput = {
  adjustedGrossScore: number;
  courseRating: number;
  slopeRating: number;
  pcc?: number;
};

export type RoundForIndex = RoundDifferentialInput & {
  id: string;
  datePlayed: string;
  differential?: number;
};

export type IndexCalculation = {
  indexValue: number | null;
  roundsConsidered: RoundForIndex[];
  bestRounds: Array<RoundForIndex & { differential: number }>;
  calculationNote: string;
};

export function calculateScoreDifferential({ adjustedGrossScore, courseRating, slopeRating, pcc = 0 }: RoundDifferentialInput): number {
  if (slopeRating <= 0) {
    throw new Error("Slope rating must be greater than zero.");
  }

  const differential = ((adjustedGrossScore - courseRating - pcc) * 113) / slopeRating;
  return roundToTenth(differential);
}

export function calculateOpenGolfIndex(rounds: RoundForIndex[]): IndexCalculation {
  const roundsConsidered = [...rounds]
    .sort((a, b) => new Date(b.datePlayed).getTime() - new Date(a.datePlayed).getTime())
    .slice(0, 20)
    .map((round) => ({
      ...round,
      differential: round.differential ?? calculateScoreDifferential(round),
    }));

  if (roundsConsidered.length === 0) {
    return {
      indexValue: null,
      roundsConsidered,
      bestRounds: [],
      calculationNote: "Add at least one round to calculate an open golf index.",
    };
  }

  const count = bestDifferentialCount(roundsConsidered.length);
  const bestRounds = [...roundsConsidered]
    .sort((a, b) => (a.differential as number) - (b.differential as number))
    .slice(0, count) as Array<RoundForIndex & { differential: number }>;

  const average = bestRounds.reduce((sum, round) => sum + round.differential, 0) / bestRounds.length;

  return {
    indexValue: roundToTenth(average),
    roundsConsidered,
    bestRounds,
    calculationNote: `Using best ${bestRounds.length} of the most recent ${roundsConsidered.length} rounds. OGIN uses best 8 of 20 once enough rounds exist.`,
  };
}

export function bestDifferentialCount(roundCount: number): number {
  if (roundCount >= 20) return 8;
  if (roundCount >= 15) return 6;
  if (roundCount >= 10) return 4;
  if (roundCount >= 5) return 2;
  return 1;
}

function roundToTenth(value: number): number {
  return Math.round(value * 10) / 10;
}
