import { useState } from 'react';
import { Shield, Trophy, Users } from 'lucide-react';
import { championsInfo, championsTeams } from '@/data/tournamentData';
import { useLeagueTeams } from '@/lib/football.queries';
import { getCompetition } from '@/data/types';

export function ChampionsPage() {
  const [tab, setTab] = useState<'status' | 'teams'>('status');
  // Enriquecer con badges en vivo solo cuando se ve la pestaña de equipos
  const premier = getCompetition('premier-league');
  const { data: liveTeams } = useLeagueTeams(tab === 'teams' ? premier?.leagueId ?? null : null);

  const badgeByName = new Map((liveTeams ?? []).map((t) => [t.name.toLowerCase(), t.badge]));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft">
          <Shield size={24} className="text-accent" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">{championsInfo.edition}</h1>
          <p className="text-sm text-slate-400">{championsInfo.stage}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setTab('status')}
          className={`chip shrink-0 ${tab === 'status' ? 'bg-accent text-surface' : 'bg-surface-card text-slate-300 hover:bg-surface-hover'}`}
        >
          Estado del torneo
        </button>
        <button
          onClick={() => setTab('teams')}
          className={`chip shrink-0 ${tab === 'teams' ? 'bg-accent text-surface' : 'bg-surface-card text-slate-300 hover:bg-surface-hover'}`}
        >
          Equipos participantes
        </button>
      </div>

      {tab === 'status' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="card p-5">
            <Trophy size={20} className="mb-2 text-accent" />
            <p className="text-xs uppercase tracking-wide text-slate-500">Estado actual</p>
            <p className="mt-1 font-bold">{championsInfo.status}</p>
          </div>
          <div className="card p-5">
            <Shield size={20} className="mb-2 text-accent" />
            <p className="text-xs uppercase tracking-wide text-slate-500">Defensor del título</p>
            <p className="mt-1 font-bold">{championsInfo.defendingChampion}</p>
          </div>
          <div className="card p-5">
            <Users size={20} className="mb-2 text-accent" />
            <p className="text-xs uppercase tracking-wide text-slate-500">Equipos / Sede de final</p>
            <p className="mt-1 font-bold">
              {championsInfo.teamsCount} equipos · {championsInfo.finalsVenue}
            </p>
          </div>
        </div>
      )}

      {tab === 'teams' && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {championsTeams.map((team) => {
            const badge = badgeByName.get(team.name.toLowerCase()) ?? team.badge;
            return (
              <div key={team.id} className="card flex items-center gap-3 p-4 hover:border-accent/40">
                {badge ? (
                  <img src={badge} alt="" className="h-10 w-10 shrink-0 object-contain" loading="lazy" />
                ) : (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-hover text-xs font-extrabold">
                    {team.name.slice(0, 3).toUpperCase()}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate font-bold">{team.name}</p>
                  <p className="truncate text-xs text-slate-400">
                    {[team.country, team.stadium, team.founded ? `Fundado en ${team.founded}` : null]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
