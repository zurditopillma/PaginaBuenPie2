import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { nationalTeams } from '@/data/tournamentData';
import type { NationalTeam } from '@/data/types';
import { NationalTeamModal } from '@/components/national/NationalTeamModal';

export function NationalTeamsPage() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<NationalTeam | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return nationalTeams;
    return nationalTeams.filter((t) => t.country.toLowerCase().includes(q) || t.confederation.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Selecciones</h1>
          <p className="mt-1 text-sm text-slate-400">Todos los países que participaron del Mundial {new Date().getFullYear() - 4}.</p>
        </div>
        <div className="relative sm:w-72">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar país o confederación..."
            className="w-full rounded-lg border border-surface-border bg-surface-card py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((team) => (
          <button
            key={team.country}
            onClick={() => setSelected(team)}
            className="card flex items-center gap-3 p-4 text-left hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            <span className="text-3xl" role="img" aria-label={team.country}>
              {team.flagEmoji}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">{team.country}</p>
              <p className="truncate text-xs text-slate-400">
                {team.confederation} · {team.worldCupTitles > 0 ? `${team.worldCupTitles} título${team.worldCupTitles > 1 ? 's' : ''} del mundo` : 'Sin títulos mundiales'}
              </p>
            </div>
            <span className={`chip shrink-0 px-2 py-0.5 text-[10px] ${team.lastEdition === 'Campeón' ? 'bg-accent text-surface' : 'bg-surface-hover text-slate-300'}`}>
              {team.lastEdition}
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="card p-6 text-center text-sm text-slate-400">No se encontraron selecciones para "{query}".</p>
      )}

      <NationalTeamModal team={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
