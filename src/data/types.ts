// Tipos compartidos de toda la app (simulan la estructura de una API real)

export type NewsCategory =
  | 'futbol-argentino'
  | 'premier-league'
  | 'cinco-grandes'
  | 'champions-league'
  | 'mundial-selecciones';

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  body: string[];
  image: string;
  category: NewsCategory;
  categoryLabel: string;
  leagueTag: string;
  publishedAt: string;
  readMinutes: number;
  source: string;
  featured: boolean;
}

export interface NavChild {
  label: string;
  path: string;
}

export interface NavItem {
  label: string;
  path: string;
  children?: NavChild[];
}

// Datos que puede devolver el proxy de TheSportsDB (normalizados con Zod)
export interface LeagueStandingRow {
  teamId: string;
  teamName: string;
  badge: string | null;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
}

export interface TopScorer {
  playerName: string;
  teamName: string;
  goals: number;
  assists: number;
}

export interface LeagueMatch {
  id: string;
  dateUtc: string | null;
  round: string | null;
  homeName: string;
  awayName: string;
  homeBadge: string | null;
  awayBadge: string | null;
  homeScore: number | null;
  awayScore: number | null;
  status: 'finished' | 'scheduled' | 'live';
}

export interface CompetitionTeam {
  id: string;
  name: string;
  badge: string | null;
  stadium: string | null;
  country: string | null;
  founded: number | null;
}

export interface LeagueDataBundle {
  standings: LeagueStandingRow[];
  scorers: TopScorer[];
  matches: LeagueMatch[];
  teams: CompetitionTeam[];
  source: 'live' | 'cache' | 'fallback';
  message: string | null;
}

export interface CompetitionInfo {
  slug: string;
  name: string;
  shortName: string;
  leagueId: string | null;
  season: string;
  country: string;
  color: string;
  tier: string;
}

// Mundial / Selecciones (última edición, datos curados)
export interface WorldCupMatch {
  stage: 'Final' | 'Semifinal' | 'Cuartos de final' | 'Octavos de final' | 'Tercer puesto';
  home: string;
  away: string;
  homeScore: number;
  awayScore: number;
  detail: string | null;
}

export interface NationalTeam {
  country: string;
  flagEmoji: string;
  confederation: string;
  worldCupTitles: number;
  participations: number;
  lastEdition: string;
  coach: string;
  captain: string;
  starPlayer: string;
  bestResult: string;
}

export const competitions: CompetitionInfo[] = [
  { slug: 'liga-profesional', name: 'Liga Profesional de Fútbol', shortName: 'Liga Profesional', leagueId: '4406', season: '2026', country: 'Argentina', color: '#38bdf8', tier: 'Primera División' },
  { slug: 'primera-nacional', name: 'Primera Nacional', shortName: 'Primera Nacional', leagueId: '4506', season: '2026', country: 'Argentina', color: '#a3e635', tier: 'Segunda División' },
  { slug: 'federal-a', name: 'Torneo Federal A', shortName: 'Federal A', leagueId: null, season: '2026', country: 'Argentina', color: '#f59e0b', tier: 'Tercera División' },
  { slug: 'premier-league', name: 'Premier League', shortName: 'Premier League', leagueId: '4328', season: '2026', country: 'Inglaterra', color: '#8b5cf6', tier: 'Primera División' },
  { slug: 'efl-championship', name: 'EFL Championship', shortName: 'Championship', leagueId: '4329', season: '2026', country: 'Inglaterra', color: '#22d3ee', tier: 'Segunda División' },
  { slug: 'laliga', name: 'LaLiga', shortName: 'LaLiga', leagueId: '4335', season: '2026', country: 'España', color: '#ef4444', tier: 'Primera División' },
  { slug: 'serie-a', name: 'Serie A', shortName: 'Serie A', leagueId: '4332', season: '2026', country: 'Italia', color: '#3b82f6', tier: 'Primera División' },
  { slug: 'bundesliga', name: 'Bundesliga', shortName: 'Bundesliga', leagueId: '4331', season: '2026', country: 'Alemania', color: '#f97316', tier: 'Primera División' },
  { slug: 'ligue-1', name: 'Ligue 1', shortName: 'Ligue 1', leagueId: '4334', season: '2026', country: 'Francia', color: '#14b8a6', tier: 'Primera División' },
];

export const getCompetition = (slug: string): CompetitionInfo | undefined =>
  competitions.find((c) => c.slug === slug);
