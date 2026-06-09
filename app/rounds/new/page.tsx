export default function NewRoundPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-8">
        <p className="font-semibold uppercase tracking-widest text-fairway">Round entry</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Add a golf round</h1>
        <p className="mt-3 text-slate-600">This MVP form captures the fields needed for open index calculation and score hashing.</p>
      </div>

      <form className="card grid gap-5">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Course name
            <input className="rounded-2xl border border-emerald-100 px-4 py-3 font-normal" placeholder="Pine Valley Municipal" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Tee set
            <input className="rounded-2xl border border-emerald-100 px-4 py-3 font-normal" placeholder="Blue" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Date played
            <input type="date" className="rounded-2xl border border-emerald-100 px-4 py-3 font-normal" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Holes played
            <select className="rounded-2xl border border-emerald-100 px-4 py-3 font-normal" defaultValue="18">
              <option value="18">18</option>
              <option value="9">9</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Gross score
            <input type="number" className="rounded-2xl border border-emerald-100 px-4 py-3 font-normal" placeholder="80" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Adjusted gross score
            <input type="number" className="rounded-2xl border border-emerald-100 px-4 py-3 font-normal" placeholder="78" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Course rating
            <input type="number" step="0.1" className="rounded-2xl border border-emerald-100 px-4 py-3 font-normal" placeholder="71.2" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Slope rating
            <input type="number" className="rounded-2xl border border-emerald-100 px-4 py-3 font-normal" placeholder="132" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Par
            <input type="number" className="rounded-2xl border border-emerald-100 px-4 py-3 font-normal" placeholder="72" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            PCC
            <input type="number" step="0.1" className="rounded-2xl border border-emerald-100 px-4 py-3 font-normal" placeholder="0" />
          </label>
        </div>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Notes
          <textarea className="min-h-28 rounded-2xl border border-emerald-100 px-4 py-3 font-normal" placeholder="Weather, playing partners, tournament, or attestation notes" />
        </label>
        <div className="rounded-2xl bg-sand p-4 text-sm leading-6 text-slate-700">
          Saving a round will create a RoundVersion snapshot, calculate a differential, hash the canonical score payload, and link it to the player&apos;s previous score hash.
        </div>
        <button type="button" className="rounded-full bg-fairway px-6 py-3 font-semibold text-white">
          Save round (demo)
        </button>
      </form>
    </main>
  );
}
