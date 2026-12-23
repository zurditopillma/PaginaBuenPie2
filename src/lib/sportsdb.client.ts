import {
  proxyResponseSchema,
  tableResponseSchema,
  teamsResponseSchema,
  nextEventsResponseSchema,
  pastEventsResponseSchema,
  standingSchema,
  teamSchema,
  eventSchema,
} from '@/lib/schemas';
import type { LeagueStandingRow, TopScorer, LeagueMatch, CompetitionTeam, LeagueDataBundle } from '@/data/types';

// Capa de acceso a datos: habla con la Edge Function `sportsdb` (proxy de TheSportsDB
// con caché de 20 min). Toda consulta se hace bajo demanda desde los hooks de
// football.queries.ts, nunca al iniciar la app.

const PROXY_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/sportsdb`;
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

type Resource = 'table' | 'events_next' | 'events_past' | 'teams';

interface ProxyResult<T> {
  data: T;
  source: 'live' | 'cache' | 'fallback';
}

async function fetchFromProxy(resource: Resource, leagueId: string, season: string): Promise<ProxyResult<unknown>> {
  const response = await fetch(
    `${PROXY_URL}?resource=${resource}&leagueId=${encodeURIComponent(leagueId)}&season=${encodeURIComponent(season)}`,
    { headers: { Authorization: `Bearer ${ANON_KEY}`, 'Content-Type': 'application/json' } },
  );
  if (!response.ok) {
    throw new Error(`El servidor respondió ${response.status}`);
  }
  const json: unknown = await response.json();
  const parsed = proxyResponseSchema.parse(json);
  return {
    data: parsed.data,
    source: parsed.source === 'live' ? 'live' : 'cache',
  };
}

function formToArray(form: string | null | undefined): ('W' | 'D' | 'L')[] {
  if (!form) return [];
  return form
    .split('')
    .slice(0, 5)
    .map((c) => (c === 'W' || c === 'D' || c === 'L' ? c : 'D'));
}

function eventToMatch(e: z.infer<typeof eventSchema>): LeagueMatch {
  const hasScore = e.intHomeScore !== null && e.intAwayScore !== null;
  const statusRaw = (e.strStatus ?? '').toLowerCase();
  const status: LeagueMatch['status'] = !hasScore
    ? 'scheduled'
    : statusRaw === 'ft' || statusRaw === 'match finished' || statusRaw === 'finished'
      ? 'finished'
      : 'live';
  return {
    id: e.idEvent,
    dateUtc: e.strTimestamp ?? e.dateEvent,
    round: e.intRound,
    homeName: e.strHomeTeam,
    awayName: e.strAwayTeam,
    homeBadge: e.strHomeTeamBadge,
    awayBadge: e.strAwayTeamBadge,
    homeScore: e.intHomeScore,
    awayScore: e.intAwayScore,
    status,
  };
}

export async function fetchLeagueBundle(leagueId: string, season: string): Promise<LeagueDataBundle> {
  const [tableRes, nextRes, pastRes, teamsRes] = await Promise.allSettled([
    fetchFromProxy('table', leagueId, season),
    fetchFromProxy('events_next', leagueId, season),
    fetchFromProxy('events_past', leagueId, season),
    fetchFromProxy('teams', leagueId, season),
  ]);

  let source: LeagueDataBundle['source'] = 'live';
  let message: string | null = null;
  for (const r of [tableRes, nextRes, pastRes, teamsRes]) {
    if (r.status === 'fulfilled' && r.value.source === 'cache') {
      source = 'cache';
      message = 'Mostrando datos guardados (límite de consultas alcanzado o API no disponible).';
      break;
    }
    if (r.status === 'rejected') {
      message = 'No se pudieron actualizar algunos datos en este momento.';
    }
  }

  const standings: LeagueStandingRow[] =
    tableRes.status === 'fulfilled'
      ? tableResponseSchema.parse(tableRes.value.data).table.map((row) => ({
          teamId: row.teamid ?? row.name,
          teamName: row.name,
          badge: row.strBadge,
          played: row.intPlayed,
          won: row.intWin,
          drawn: row.intDraw,
          lost: row.intLoss,
          goalsFor: row.intGoalsFor,
          goalsAgainst: row.intGoalsAgainst,
          points: row.intPoints,
          form: formToArray(row.strForm),
        }))
      : [];

  const teams: CompetitionTeam[] =
    teamsRes.status === 'fulfilled'
      ? teamsResponseSchema.parse(teamsRes.value.data).teams.map((t) => ({
          id: t.idTeam,
          name: t.strTeam,
          badge: t.strBadge,
          stadium: t.strStadium,
          country: t.strCountry,
          founded: t.intFormedYear,
        }))
      : [];

  const matches: LeagueMatch[] = [];
  if (pastRes.status === 'fulfilled') {
    for (const e of pastEventsResponseSchema.parse(pastRes.value.data).results) matches.push(eventToMatch(e));
  }
  if (nextRes.status === 'fulfilled') {
    for (const e of nextEventsResponseSchema.parse(nextRes.value.data).events) matches.push(eventToMatch(e));
  }

  // Goleadores: TheSportsDB no expone tabla de goleadores por liga gratuita;
  // se dejan vacíos y la UI muestra fallback.
  const scorers: TopScorer[] = [];

  return { standings, scorers, matches, teams, source, message };
}

export async function fetchLeagueTeams(leagueId: string, season: string): Promise<CompetitionTeam[]> {
  const { data } = await fetchFromProxy('teams', leagueId, season);
  return teamsResponseSchema.parse(data).teams.map((t) => ({
    id: t.idTeam,
    name: t.strTeam,
    badge: t.strBadge,
    stadium: t.strStadium,
    country: t.strCountry,
    founded: t.intFormedYear,
  }));
}
