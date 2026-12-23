import type { LeagueMatch } from '@/data/types';

interface LeagueMatchesProps {
  matches: LeagueMatch[];
}

function formatDate(iso: string | null): string {
  if (!iso) return 'Por definir';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('es-AR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
}

export function LeagueMatches({ matches }: LeagueMatchesProps) {
  if (matches.length === 0) {
    return <p className="card p-6 text-center text-sm text-slate-400">No hay partidos disponibles para esta liga.</p>;
  }

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {matches.slice(0, 20).map((m) => (
        <div key={m.id} className="card p-4">
          <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
            <span>{m.round ?? 'Partido'}</span>
            {m.status === 'live' ? (
              <span className="font-bold text-accent">EN VIVO</span>
            ) : (
              <span>{formatDate(m.dateUtc)}</span>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-1 items-center gap-2">
              {m.homeBadge ? (
                <img src={m.homeBadge} alt="" className="h-6 w-6 object-contain" loading="lazy" />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-hover text-[9px] font-bold">
                  {m.homeName.slice(0, 2).toUpperCase()}
                </span>
              )}
              <span className="truncate text-sm font-semibold">{m.homeName}</span>
            </div>
            <span className="shrink-0 rounded-lg bg-surface px-2.5 py-1 text-sm font-extrabold tabular-nums">
              {m.homeScore !== null && m.awayScore !== null ? `${m.homeScore} - ${m.awayScore}` : 'vs'}
            </span>
            <div className="flex flex-1 items-center justify-end gap-2 text-right">
              <span className="truncate text-sm font-semibold">{m.awayName}</span>
              {m.awayBadge ? (
                <img src={m.awayBadge} alt="" className="h-6 w-6 object-contain" loading="lazy" />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-hover text-[9px] font-bold">
                  {m.awayName.slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
