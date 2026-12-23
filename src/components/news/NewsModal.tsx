import { useEffect } from 'react';
import { X, Clock } from 'lucide-react';
import type { NewsItem } from '@/data/types';

interface NewsModalProps {
  item: NewsItem | null;
  onClose: () => void;
}

export function NewsModal({ item, onClose }: NewsModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  const date = new Date(item.publishedAt).toLocaleString('es-AR', {
    day: '2-digit',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 sm:items-center sm:p-4" onClick={onClose}>
      <div
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-surface-border bg-surface-card sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={item.image} alt={item.title} className="h-52 w-full object-cover sm:h-64" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-transparent to-transparent" />
          <button
            onClick={onClose}
            className="absolute right-3 top-3 rounded-lg bg-surface/80 p-2 text-slate-200 backdrop-blur transition-colors hover:bg-surface-hover hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-5">
          <span className="chip mb-3 inline-block bg-accent-soft text-xs text-accent">{item.leagueTag}</span>
          <h2 className="text-xl font-bold leading-snug sm:text-2xl">{item.title}</h2>
          <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
            <Clock size={12} /> {date} · {item.source} · {item.readMinutes} min de lectura
          </p>
          <div className="mt-4 space-y-4">
            {item.body.map((paragraph, i) => (
              <p key={i} className="text-sm leading-relaxed text-slate-300">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
