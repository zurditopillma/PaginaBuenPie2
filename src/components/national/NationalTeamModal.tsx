import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { NationalTeam } from '@/data/types';

interface NationalTeamModalProps {
  team: NationalTeam | null;
  onClose: () => void;
}

export function NationalTeamModal({ team, onClose }: NationalTeamModalProps) {
  useEffect(() => {
    if (!team) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [team, onClose]);

  if (!team) return null;

  const stats: { label: string; value: string | number }[] = [
    { label: 'Confederación', value: team.confederation },
    { label: 'Títulos mundiales', value: team.worldCupTitles },
    { label: 'Participaciones', value: team.participations },
    { label: 'Última edición', value: team.lastEdition },
    { label: 'Director técnico', value: team.coach },
    { label: 'Capitán', value: team.captain },
    { label: 'Figura', value: team.starPlayer },
    { label: 'Mejor resultado histórico', value: team.bestResult },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 sm:items-center sm:p-4" onClick={onClose}>
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-surface-border bg-surface-card sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-surface-border bg-surface-card px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl" role="img" aria-label={team.country}>
              {team.flagEmoji}
            </span>
            <div>
              <p className="font-bold">{team.country}</p>
              <p className="text-xs text-slate-400">{team.confederation}</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-surface-hover hover:text-white">
            <X size={18} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2 p-5">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg bg-surface px-3 py-2 text-center">
              <p className="truncate text-sm font-bold">{s.value}</p>
              <p className="text-[10px] uppercase tracking-wide text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
