import { Twitter, Instagram, Rss } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-surface-border bg-surface-card/50">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-xs font-extrabold text-surface">
            EG
          </div>
          <span className="text-sm font-semibold text-slate-300">
            El<span className="text-accent">Goat</span> © 2026
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" aria-label="Twitter" className="text-slate-400 transition-colors hover:text-accent">
            <Twitter size={18} />
          </a>
          <a href="#" aria-label="Instagram" className="text-slate-400 transition-colors hover:text-accent">
            <Instagram size={18} />
          </a>
          <a href="#" aria-label="RSS" className="text-slate-400 transition-colors hover:text-accent">
            <Rss size={18} />
          </a>
        </div>
        <p className="text-xs text-slate-500">Datos de demostración — enlaces y redes próximamente</p>
      </div>
    </footer>
  );
}
