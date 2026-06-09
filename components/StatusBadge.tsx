const styles: Record<string, string> = {
  "Self-posted": "bg-slate-100 text-slate-700",
  "Peer verified": "bg-blue-100 text-blue-700",
  "League verified": "bg-purple-100 text-purple-700",
  Anchored: "bg-emerald-100 text-emerald-700",
  Disputed: "bg-red-100 text-red-700",
};

export function StatusBadge({ status }: { status: keyof typeof styles | string }) {
  return <span className={`badge ${styles[status] ?? styles["Self-posted"]}`}>{status}</span>;
}
