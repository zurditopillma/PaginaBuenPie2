import { useMemo, useState } from 'react';
import { Clock, Newspaper } from 'lucide-react';
import { newsItems } from '@/data/newsData';
import type { NewsItem, NewsCategory } from '@/data/types';
import { NewsModal } from '@/components/news/NewsModal';

const filterChips: { id: NewsCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'futbol-argentino', label: 'Fútbol Argentino' },
  { id: 'premier-league', label: 'Premier League' },
  { id: 'cinco-grandes', label: '5 Grandes Ligas' },
  { id: 'champions-league', label: 'Champions League' },
  { id: 'mundial-selecciones', label: 'Mundial / Selecciones' },
];

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('es-AR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function HomePage() {
  const [filter, setFilter] = useState<NewsCategory | 'all'>('all');
  const [selected, setSelected] = useState<NewsItem | null>(null);

  const { featured, rest } = useMemo(() => {
    const filtered = filter === 'all' ? newsItems : newsItems.filter((n) => n.category === filter);
    const feat = filtered.find((n) => n.featured) ?? filtered[0] ?? null;
    return { featured: feat, rest: filtered.filter((n) => n.id !== feat?.id) };
  }, [filter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <Newspaper size={24} className="text-accent" />
          Noticias del fútbol
        </h1>
        <p className="mt-1 text-sm text-slate-400">Todas las ligas y torneos, en un solo lugar.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {filterChips.map((chip) => (
          <button
            key={chip.id}
            onClick={() => setFilter(chip.id)}
            className={`chip shrink-0 ${filter === chip.id ? 'bg-accent text-surface' : 'bg-surface-card text-slate-300 hover:bg-surface-hover'}`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {featured && (
        <button
          onClick={() => setSelected(featured)}
          className="group relative block w-full overflow-hidden rounded-2xl border border-surface-border text-left"
        >
          <img
            src={featured.image}
            alt={featured.title}
            className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] sm:h-80"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <span className="chip mb-2 inline-block bg-accent text-surface">{featured.categoryLabel}</span>
            <h2 className="text-xl font-bold leading-snug sm:text-2xl">{featured.title}</h2>
            <p className="mt-1 hidden text-sm text-slate-300 sm:line-clamp-2">{featured.summary}</p>
            <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
              <Clock size={12} /> {formatDate(featured.publishedAt)} · {featured.readMinutes} min de lectura
            </p>
          </div>
        </button>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelected(item)}
            className="card overflow-hidden text-left hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
          >
            <img src={item.image} alt={item.title} className="h-40 w-full object-cover" loading="lazy" />
            <div className="p-4">
              <span className="chip mb-2 inline-block bg-accent-soft px-2 py-0.5 text-[10px] text-accent">{item.leagueTag}</span>
              <h3 className="line-clamp-2 font-bold leading-snug">{item.title}</h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-slate-400">{item.summary}</p>
              <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
                <Clock size={11} /> {formatDate(item.publishedAt)} · {item.readMinutes} min
              </p>
            </div>
          </button>
        ))}
      </div>

      {featured && rest.length === 0 && (
        <p className="card p-6 text-center text-sm text-slate-400">No hay más noticias en esta categoría.</p>
      )}
      {!featured && (
        <p className="card p-6 text-center text-sm text-slate-400">No hay noticias para esta categoría.</p>
      )}

      <NewsModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
