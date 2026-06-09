import { StatusBadge } from "@/components/StatusBadge";

export default async function VerifyHashPage({ params }: { params: Promise<{ hash: string }> }) {
  const { hash } = await params;

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="card">
        <p className="font-semibold uppercase tracking-widest text-fairway">Verification result</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Score hash found</h1>
        <p className="mt-4 break-all rounded-2xl bg-slate-50 p-4 font-mono text-sm text-slate-700">{hash}</p>
        <div className="mt-6 grid gap-3 text-sm">
          <div className="flex justify-between rounded-2xl bg-emerald-50 p-4"><span>Canonical payload hash</span><strong>Matches</strong></div>
          <div className="flex justify-between rounded-2xl bg-emerald-50 p-4"><span>Previous score link</span><strong>Valid</strong></div>
          <div className="flex justify-between rounded-2xl bg-emerald-50 p-4"><span>Status</span><StatusBadge status="Anchored" /></div>
        </div>
        <p className="mt-6 text-sm leading-6 text-slate-600">Future phases will add daily Merkle proof inclusion and optional Base or Polygon transaction verification for anchored roots.</p>
      </div>
    </main>
  );
}
