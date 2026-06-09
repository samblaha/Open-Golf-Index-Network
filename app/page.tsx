import Link from "next/link";
const features = [
  {
    icon: "↘",
    title: "Open index calculations",
    text: "Calculate score differentials, track the most recent 20 rounds, and highlight the best 8 rounds used for an open golf index.",
  },
  {
    icon: "✓",
    title: "Tamper-evident scores",
    text: "Each score has a canonical payload, SHA-256 hash, and previous-score link so history can be checked without silent overwrites.",
  },
  {
    icon: "🏆",
    title: "League ready",
    text: "Simple trust labels support self-posted, peer verified, league verified, anchored, and disputed round workflows.",
  },
  {
    icon: "⛓",
    title: "Open-source foundation",
    text: "Designed for self-hosting, community course data, public APIs, and future federated OGIN nodes.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 md:py-16">
      <section className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-mint px-4 py-2 text-sm font-semibold text-fairway">
            Open Golf Index Network
          </p>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
            Track every round. Trust every index.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            OGIN is an independent, open-source golf index network for players, leagues, and communities that want transparent calculations and verifiable score history.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/dashboard" className="rounded-full bg-fairway px-6 py-3 text-center font-semibold text-white shadow-lg shadow-emerald-950/20">
              View demo dashboard
            </Link>
            <Link href="/rounds/new" className="rounded-full border border-emerald-200 bg-white px-6 py-3 text-center font-semibold text-fairway">
              Add a round
            </Link>
          </div>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-500">
            Legal note: OGIN is not GHIN, USGA, R&amp;A, or an official World Handicap System provider. Results are described as an independent open golf index unless official authorization is obtained.
          </p>
        </div>
        <div className="card bg-gradient-to-br from-white to-mint">
          <p className="text-sm font-semibold uppercase tracking-widest text-fairway">Current open index</p>
          <div className="mt-4 text-7xl font-black text-slate-950">7.4</div>
          <p className="mt-3 text-slate-600">Best 8 of last 20 score differentials.</p>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-white p-4">
              <p className="text-slate-500">Rounds</p>
              <p className="text-2xl font-bold">20</p>
            </div>
            <div className="rounded-2xl bg-white p-4">
              <p className="text-slate-500">Status</p>
              <p className="text-2xl font-bold">Anchored</p>
            </div>
          </div>
        </div>
      </section>
      <section className="mt-14 grid gap-4 md:grid-cols-4">
        {features.map((feature) => (
          <article key={feature.title} className="card">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-mint text-xl font-black text-fairway">{feature.icon}</div>
            <h2 className="mt-4 text-lg font-bold">{feature.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{feature.text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
