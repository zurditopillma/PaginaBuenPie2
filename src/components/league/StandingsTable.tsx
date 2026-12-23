import type { LeagueStandingRow } from '@/data/types';

interface StandingsTableProps {
  rows: LeagueStandingRow[];
}

export function StandingsTable({ rows }: StandingsTableProps) {
  if (rows.length === 0) {
    return <p className="card p-6 text-center text-sm text-slate-400">No hay posiciones disponibles para esta liga.</p>;
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-surface-border text-xs uppercase tracking-wide text-slate-400">
              <th className="px-3 py-3 text-left font-semibold">Pos</th>
              <th className="px-3 py-3 text-left font-semibold">Equipo</th>
              <th className="px-2 py-3 text-center font-semibold">PJ</th>
              <th className="px-2 py-3 text-center font-semibold">G</th>
              <th className="px-2 py-3 text-center font-semibold">E</th>
              <th className="px-2 py-3 text-center font-semibold">P</th>
              <th className="px-2 py-3 text-center font-semibold">GF</th>
              <th className="px-2 py-3 text-center font-semibold">GC</th>
              <th className="px-2 py-3 text-center font-semibold">DG</th>
              <th className="px-2 py-3 text-center font-semibold">PTS</th>
              <th className="px-3 py-3 text-center font-semibold">Forma</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => {
              const dg = row.goalsFor - row.goalsAgainst;
              return (
                <tr key={row.teamId} className="border-b border-surface-border/50 last:border-0 hover:bg-surface-hover/40">
                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold ${
                        index < 4 ? 'bg-accent-soft text-accent' : 'bg-surface text-slate-300'
                      }`}
                    >
                      {index + 1}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2.5">
                      {row.badge ? (
                        <img src={row.badge} alt="" className="h-6 w-6 shrink-0 object-contain" loading="lazy" />
                      ) : (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-surface-hover text-[10px] font-bold">
                          {row.teamName.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                      <span className="font-semibold">{row.teamName}</span>
                    </div>
                  </td>
                  <td className="px-2 py-3 text-center tabular-nums text-slate-300">{row.played}</td>
                  <td className="px-2 py-3 text-center tabular-nums text-slate-300">{row.won}</td>
                  <td className="px-2 py-3 text-center tabular-nums text-slate-300">{row.drawn}</td>
                  <td className="px-2 py-3 text-center tabular-nums text-slate-300">{row.lost}</td>
                  <td className="px-2 py-3 text-center tabular-nums text-slate-300">{row.goalsFor}</td>
                  <td className="px-2 py-3 text-center tabular-nums text-slate-300">{row.goalsAgainst}</td>
                  <td className={`px-2 py-3 text-center tabular-nums ${dg > 0 ? 'text-accent' : dg < 0 ? 'text-red-400' : 'text-slate-300'}`}>
                    {dg > 0 ? `+${dg}` : dg}
                  </td>
                  <td className="px-2 py-3 text-center font-extrabold tabular-nums">{row.points}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center justify-center gap-1">
                      {row.form.map((r, i) => (
                        <span
                          key={i}
                          className={`h-2 w-2 rounded-full ${r === 'W' ? 'bg-accent' : r === 'D' ? 'bg-slate-400' : 'bg-red-500'}`}
                        />
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
