import { calculateOpenGolfIndex } from "./handicap";

const courses = [
  { courseName: "Pine Valley Municipal", teeName: "Blue", courseRating: 71.2, slopeRating: 132, par: 72 },
  { courseName: "Cedar Lakes", teeName: "White", courseRating: 70.1, slopeRating: 124, par: 71 },
  { courseName: "Harbor Links", teeName: "Green", courseRating: 72.5, slopeRating: 136, par: 72 },
  { courseName: "Ridge Nine", teeName: "Gold", courseRating: 35.2, slopeRating: 118, par: 36 },
];

const statuses = ["Anchored", "Peer verified", "Self-posted", "League verified"] as const;
const scores = [78, 82, 84, 40, 77, 81, 83, 39, 79, 80, 85, 41, 76, 82, 84, 40, 78, 81, 83, 39];

export const demoRounds = scores.map((score, index) => {
  const course = courses[index % courses.length];
  const date = new Date(Date.UTC(2026, 5, 5 - index * 7));

  return {
    id: `r${20 - index}`,
    datePlayed: date.toISOString().slice(0, 10),
    ...course,
    adjustedGrossScore: score,
    grossScore: score + (index % 3 === 0 ? 2 : 1),
    verificationStatus: statuses[index % statuses.length],
  };
});

export const demoCalculation = calculateOpenGolfIndex(demoRounds);

export const trendData = [
  { date: "Mar", index: 9.1 },
  { date: "Apr", index: 8.4 },
  { date: "May", index: 7.9 },
  { date: "Jun", index: demoCalculation.indexValue ?? 0 },
];
