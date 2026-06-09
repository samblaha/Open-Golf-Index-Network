export default function VerifyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-8">
        <p className="font-semibold uppercase tracking-widest text-fairway">Public verification</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Verify a score</h1>
        <p className="mt-3 text-slate-600">Paste a round ID or score hash to check whether the canonical payload still matches the ledger entry.</p>
      </div>
      <div className="card">
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Round ID or score hash
          <input className="rounded-2xl border border-emerald-100 px-4 py-3 font-normal" placeholder="39f0..." />
        </label>
        <button className="mt-5 rounded-full bg-fairway px-6 py-3 font-semibold text-white">Verify score (demo)</button>
      </div>
    </main>
  );
}
