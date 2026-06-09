"use client";

import dynamic from "next/dynamic";
import { StatusBadge } from "@/components/StatusBadge";
import { demoCalculation, demoRounds, trendData } from "@/lib/demo-data";
import { calculateScoreDifferential } from "@/lib/handicap";

const IndexTrendChart = dynamic(() => import("@/components/IndexTrendChart").then((mod) => mod.IndexTrendChart), { ssr: false });

export default function DashboardPage() {
  const bestRoundIds = new Set(demoCalculation.bestRounds.map((round) => round.id));

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-semibold uppercase tracking-widest text-fairway">Player dashboard</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Open golf index</h1>
        </div>
        <div className="rounded-3xl bg-fairway p-6 text-white shadow-xl shadow-emerald-950/20">
          <p className="text-sm uppercase tracking-widest text-emerald-100">Current index</p>
          <p className="text-6xl font-black">{demoCalculation.indexValue?.toFixed(1) ?? "--"}</p>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="card md:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Index trend</h2>
              <p className="text-sm text-slate-500">Revision history preview</p>
            </div>
            <StatusBadge status="Anchored" />
          </div>
          <IndexTrendChart data={trendData} />
        </div>
        <div className="card">
          <h2 className="text-xl font-bold">Calculation</h2>
          <p className="mt-4 text-sm leading-6 text-slate-600">{demoCalculation.calculationNote}</p>
          <dl className="mt-6 space-y-4">
            <div className="flex justify-between">
              <dt className="text-slate-500">Rounds considered</dt>
              <dd className="font-bold">{demoCalculation.roundsConsidered.length}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Best rounds used</dt>
              <dd className="font-bold">{demoCalculation.bestRounds.length}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Ledger status</dt>
              <dd className="font-bold text-fairway">Hash chain active</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="card mt-6 overflow-hidden p-0">
        <div className="border-b border-emerald-100 p-6">
          <h2 className="text-xl font-bold">Last 20 rounds</h2>
          <p className="text-sm text-slate-500">Best 8 rounds used in the index are highlighted.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-mint text-fairway">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Course</th>
                <th className="px-6 py-3">Score</th>
                <th className="px-6 py-3">Differential</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {demoRounds.map((round) => {
                const differential = calculateScoreDifferential(round);
                const isBest = bestRoundIds.has(round.id);

                return (
                  <tr key={round.id} className={isBest ? "bg-emerald-50" : "bg-white"}>
                    <td className="px-6 py-4 font-medium">{round.datePlayed}</td>
                    <td className="px-6 py-4">{round.courseName} · {round.teeName}</td>
                    <td className="px-6 py-4">{round.adjustedGrossScore}</td>
                    <td className="px-6 py-4 font-bold">{differential.toFixed(1)} {isBest && <span className="ml-2 text-xs text-fairway">Best 8</span>}</td>
                    <td className="px-6 py-4"><StatusBadge status={round.verificationStatus} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
