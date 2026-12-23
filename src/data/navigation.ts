import type { NavItem } from '@/data/types';

export const navigation: NavItem[] = [
  { label: 'Inicio', path: '/' },
  {
    label: 'Fútbol Argentino',
    path: '/liga/liga-profesional',
    children: [
      { label: 'Liga Profesional', path: '/liga/liga-profesional' },
      { label: 'Primera Nacional', path: '/liga/primera-nacional' },
      { label: 'Federal A', path: '/liga/federal-a' },
    ],
  },
  {
    label: 'Inglaterra',
    path: '/liga/premier-league',
    children: [
      { label: 'Premier League', path: '/liga/premier-league' },
      { label: 'EFL Championship', path: '/liga/efl-championship' },
    ],
  },
  {
    label: '5 Grandes Ligas',
    path: '/liga/premier-league',
    children: [
      { label: 'Premier League', path: '/liga/premier-league' },
      { label: 'LaLiga', path: '/liga/laliga' },
      { label: 'Serie A', path: '/liga/serie-a' },
      { label: 'Bundesliga', path: '/liga/bundesliga' },
      { label: 'Ligue 1', path: '/liga/ligue-1' },
    ],
  },
  { label: 'Champions League', path: '/champions' },
  { label: 'Mundial', path: '/mundial' },
  { label: 'Selecciones', path: '/selecciones' },
];
