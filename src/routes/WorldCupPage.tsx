import { Trophy, Goal, Users, CalendarDays } from 'lucide-react';
import { worldCupInfo, worldCupMatches } from '@/data/tournamentData';
import { Link } from 'react-router-dom';

export function WorldCupPage() {
  const stages = ['Final', 'Tercer puesto', 'Semifinal', 'Cuartos de final', 'Octavos de final'] as const;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft">
          <Trophy size={24} className="text-accent" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">{worldCupInfo.edition}</h1>
          <p className="text-sm text-slate-400">Sede: {worldCupInfo.host}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-5">
          <Trophy size={20} className="mb-2 text-accent" />
          <p className="text-xs uppercase tracking-wide text-slate-500">Campeón</p>
          <p className="mt-1 font-bold">
            {worldCupInfo.championFlag} {worldCupInfo.champion}
          </p>
        </div>
        <div className="card p-5">
          <Goal size={20} className="mb-2 text-accent" />
          <p className="text-xs uppercase tracking-wide text-slate-500">Goleador</p>
          <p className="mt-1 font-bold">{worldCupInfo.topScorer}</p>
        </div>
        <div className="card p-5">
          <Users size={20} className="mb-2 text-accent" />
          <p className="text-xs uppercase tracking-wide text-slate-500">Mejor jugador</p>
          <p className="mt-1 font-bold">{worldCupInfo.bestPlayer}</p>
        </div>
        <div className="card p-5">
          <CalendarDays size={20} className="mb-2 text-accent" />
          <p className="text-xs uppercase tracking-wide text-slate-500">Totales</p>
          <p className="mt-1 font-bold">
            {worldCupInfo.totalGoals} goles · {worldCupInfo.totalMatches} partidos
          </p>
        </div>
      </div>

      <div className="card flex flex-col gap-1 p-5">
        <p className="text-xs uppercase tracking-wide text-slate-500">Final</p>
        <p className="text-lg font-bold">
          {worldCupInfo.championFlag} {worldCupInfo.champion} {worldCupInfo.finalScore} {worldCupInfo.runnerUpFlag}{' '}
          {worldCupInfo.runnerUp}
        </p>
        <p className="text-xs text-slate-400">{worldCupInfo.finalDetail}</p>
      </div>

      {stages.map((stage) => {
        const stageMatches = worldCupMatches.filter((m) => m.stage === stage);
        if (stageMatches.length === 0) return null;
        return (
          <div key={stage}>
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-400">{stage}</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {stageMatches.map((m, i) => (
                <div key={`${stage}-${i}`} className="card p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold">
                      {m.home} <span className="mx-1 rounded bg-surface px-2 py-0.5 font-extrabold tabular-nums">{m.homeScore} - {m.awayScore}</span> {m.away}
                    </span>
                  </div>
                  {m.detail && <p className="mt-1.5 text-xs text-slate-500">{m.detail}</p>}
                </div>
              ))}
            </div>
          </div>
        );
      })}

      <div className="card flex flex-col items-start gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-300">¿Querés ver el detalle de una selección que participó?</p>
        <Link
          to="/selecciones"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-bold text-surface transition-opacity hover:opacity-90"
        >
          Ver selecciones
        </Link>
      </div>
    </div>
  );
}
