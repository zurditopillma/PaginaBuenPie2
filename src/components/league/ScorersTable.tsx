import type { TopScorer } from '@/data/types';

interface ScorersTableProps {
  scorers: TopScorer[];
}

export function ScorersTable({ scorers }: ScorersTableProps) {
  if (scorers.length === 0) {
    return (
      <p className="card p-6 text-center text-sm text-slate-400">
        La tabla de goleadores no está disponible para esta liga todavía.
      </p>
    );
  }

  return (
    <div className="card overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-surface-border text-xs uppercase tracking-wide text-slate-400">
            <th className="px-3 py-3 text-left font-semibold">#</th>
            <th className="px-3 py-3 text-left font-semibold">Jugador</th>
            <th className="px-3 py-3 text-left font-semibold">Equipo</th>
            <th className="px-3 py-3 text-center font-semibold">Goles</th>
            <th className="px-3 py-3 text-center font-semibold">Asist.</th>
          </tr>
        </thead>
        <tbody>
          {scorers.map((s, i) => (
            <tr key={s.playerName} className="border-b border-surface-border/50 last:border-0 hover:bg-surface-hover/40">
              <td className="px-3 py-3">
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold ${
                    i === 0 ? 'bg-accent text-surface' : 'bg-surface text-slate-300'
                  }`}
                >
                  {i + 1}
                </span>
              </td>
              <td className="px-3 py-3 font-semibold">{s.playerName}</td>
              <td className="px-3 py-3 text-slate-400">{s.teamName}</td>
              <td className="px-3 py-3 text-center font-extrabold tabular-nums text-accent">{s.goals}</td>
              <td className="px-3 py-3 text-center tabular-nums text-slate-300">{s.assists}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
