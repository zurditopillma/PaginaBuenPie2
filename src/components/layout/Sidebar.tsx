import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, X, Home, Trophy, Globe, Star, Shield, Flag, Users } from 'lucide-react';
import { navigation } from '@/data/navigation';

const iconByLabel: Record<string, typeof Home> = {
  'Inicio': Home,
  'Fútbol Argentino': Trophy,
  'Inglaterra': Globe,
  '5 Grandes Ligas': Star,
  'Champions League': Shield,
  'Mundial': Flag,
  'Selecciones': Users,
};

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onMobileClose }: SidebarProps) {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState<string[]>([]);

  // Abrir automáticamente el menú cuya ruta está activa
  useEffect(() => {
    const active = navigation.find((item) =>
      item.children?.some((child) => child.path === location.pathname) || item.path === location.pathname
    );
    if (active?.children) {
      setOpenMenus((prev) => (prev.includes(active.label) ? prev : [...prev, active.label]));
    }
  }, [location.pathname]);

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) => (prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]));
  };

  const content = (
    <nav className="flex h-full flex-col gap-1 p-3">
      {navigation.map((item) => {
        const Icon = iconByLabel[item.label] ?? Home;
        const isOpen = openMenus.includes(item.label);
        const hasChildren = item.children && item.children.length > 0;

        if (!hasChildren) {
          return (
            <NavLink
              key={item.label}
              to={item.path}
              onClick={onMobileClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                  isActive ? 'bg-accent-soft text-accent' : 'text-slate-300 hover:bg-surface-hover hover:text-white'
                }`
              }
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        }

        return (
          <div key={item.label}>
            <button
              onClick={() => toggleMenu(item.label)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                isOpen ? 'bg-surface-hover text-white' : 'text-slate-300 hover:bg-surface-hover hover:text-white'
              }`}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1 truncate text-left">{item.label}</span>
                  {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </>
              )}
            </button>
            {!collapsed && isOpen && (
              <div className="mt-1 space-y-1 pl-4">
                {item.children!.map((child) => (
                  <NavLink
                    key={child.path + child.label}
                    to={child.path}
                    onClick={onMobileClose}
                    className={({ isActive }) =>
                      `block rounded-md border-l-2 px-3 py-2 text-[13px] transition-colors ${
                        isActive
                          ? 'border-accent bg-accent-soft text-accent font-semibold'
                          : 'border-surface-border text-slate-400 hover:border-accent/50 hover:text-white'
                      }`
                    }
                  >
                    {child.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Sidebar escritorio: fija y colapsable */}
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 border-r border-surface-border bg-surface-card/40 transition-[width] duration-200 md:block ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        <div className="flex h-full flex-col">
          <div className={`flex items-center gap-2 border-b border-surface-border px-3 py-4 ${collapsed ? 'justify-center' : ''}`}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent font-extrabold text-surface">
              FD
            </div>
            {!collapsed && (
              <span className="text-base font-bold tracking-tight">
                Futbol<span className="text-accent">Datos</span>
              </span>
            )}
          </div>
          <div className="flex-1 overflow-y-auto">{content}</div>
          <button
            onClick={onToggleCollapse}
            className="flex items-center justify-center gap-2 border-t border-surface-border px-3 py-3 text-xs font-semibold text-slate-400 transition-colors hover:text-accent"
          >
            {collapsed ? <ChevronRight size={16} /> : <><ChevronDown size={16} className="rotate-90" /> <span>Contraer</span></>}
          </button>
        </div>
      </aside>

      {/* Drawer mobile */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${mobileOpen ? '' : 'pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-black/70 transition-opacity ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={onMobileClose}
        />
        <aside
          className={`absolute left-0 top-0 h-full w-72 border-r border-surface-border bg-surface-card transition-transform duration-200 ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-surface-border px-3 py-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent font-extrabold text-surface">FD</div>
              <span className="text-base font-bold tracking-tight">
                Futbol<span className="text-accent">Datos</span>
              </span>
            </div>
            <button onClick={onMobileClose} className="rounded-lg p-2 text-slate-400 hover:bg-surface-hover hover:text-white">
              <X size={18} />
            </button>
          </div>
          <div className="h-[calc(100%-61px)] overflow-y-auto" onClick={onMobileClose}>
            {content}
          </div>
        </aside>
      </div>
    </>
  );
}
