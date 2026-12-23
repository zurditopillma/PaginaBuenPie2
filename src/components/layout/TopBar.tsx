import { Menu } from 'lucide-react';

interface TopBarProps {
  onOpenSidebar: () => void;
}

export function TopBar({ onOpenSidebar }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-surface/90 backdrop-blur md:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          onClick={onOpenSidebar}
          className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-surface-hover hover:text-white"
          aria-label="Abrir menú"
        >
          <Menu size={22} />
        </button>
        <span className="text-lg font-bold tracking-tight">
          Futbol<span className="text-accent">Datos</span>
        </span>
        <div className="w-10" />
      </div>
    </header>
  );
}
