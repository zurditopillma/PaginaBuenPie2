import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { getCompetition } from '@/data/types';
import { fallbackStandings, fallbackScorers, fallbackMatches } from '@/data/tournamentData';
import { useLeagueBundle } from '@/lib/football.queries';
import { StandingsTable } from '@/components/league/StandingsTable';
import { ScorersTable } from '@/components/league/ScorersTable';
import { LeagueMatches } from '@/components/league/LeagueMatches';

type Tab = 'standings' | 'scorers' | 'matches';

const tabs: { id: Tab; label: string }[] = [
  { id: 'standings', label: 'Posiciones' },
  { id: 'scorers', label: 'Goleadores' },
  { id: 'matches', label: 'Partidos' },
];

export function LeaguePage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const competition = getCompetition(slug);
  const [tab, setTab] = useState<Tab>('standings');

  // Consulta bajo demanda: solo se dispara si hay liga y es visible en pantalla
  const { data, isLoading, isError, refetch, isFetching } = useLeagueBundle(competition?.leagueId ?? null, competition?.season ?? '2026');

  if (!competition) return <Navigate to="/" replace />;

  const hasLiveStandings = (data?.standings.length ?? 0) > 0;
  const standings = hasLiveStandings
    ? data!.standings
    : fallbackStandings[slug] ?? [];

  const scorers =
    (data?.scorers.length ?? 0) > 0
      ? data!.scorers
      : fallbackScorers[slug] ?? [];

  const matches =
    (data?.matches.length ?? 0) > 0
      ? data!.matches
      : fallbackMatches[slug] ?? [];

  const showFallbackNotice = (slug === 'federal-a' || slug === 'efl-championship') && !hasLiveStandings;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: competition.color }} />
            <h1 className="text-2xl font-bold">{competition.name}</h1>
          </div>
          <p className="mt-1 text-sm text-slate-400">
            {competition.country} · {competition.tier} · Temporada {competition.season}
          </p>
        </div>
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-surface-border px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-accent/50 hover:text-accent disabled:opacity-50"
        >
          <RefreshCw size={14} className={isFetching ? 'animate-spin' : ''} />
          Actualizar
        </button>
      </div>

      {isError && (
        <div className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <AlertTriangle size={16} />
          No se pudieron cargar los datos en vivo. Se muestran datos de respaldo.
        </div>
      )}
      {!isError && data?.message && (
        <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
          <AlertTriangle size={14} />
          {data.message}
        </div>
      )}
      {showFallbackNotice && (
        <div className="rounded-lg border border-surface-border bg-surface-card/60 px-4 py-3 text-xs text-slate-400">
          Esta categoría no tiene cobertura completa de la API en este momento; se muestran datos base de respaldo.
        </div>
      )}

      <div className="flex gap-2 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`chip shrink-0 ${tab === t.id ? 'bg-accent text-surface' : 'bg-surface-card text-slate-300 hover:bg-surface-hover'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid gap-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card h-12 animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          {tab === 'standings' && <StandingsTable rows={standings} />}
          {tab === 'scorers' && <ScorersTable scorers={scorers} />}
          {tab === 'matches' && <LeagueMatches matches={matches} />}
        </>
      )}
    </div>
  );
}
