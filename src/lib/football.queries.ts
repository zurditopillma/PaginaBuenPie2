import { useQuery, useQueryClient, type UseQueryResult } from '@tanstack/react-query';
import { fetchLeagueBundle, fetchLeagueTeams } from '@/lib/sportsdb.client';
import type { LeagueDataBundle, CompetitionTeam } from '@/data/types';

// Configuración anti-429: datos bajo demanda, refresco poco frecuente y sin reintentos.
export const queryDefaults = {
  staleTime: 20 * 60 * 1000, // 20 min
  gcTime: 60 * 60 * 1000, // 60 min
  refetchOnWindowFocus: false,
  retry: false,
} as const;

export function leagueBundleKey(leagueId: string, season: string) {
  return ['league-bundle', leagueId, season] as const;
}

export function leagueTeamsKey(leagueId: string, season: string) {
  return ['league-teams', leagueId, season] as const;
}

export function useLeagueBundle(leagueId: string | null, season = '2026'): UseQueryResult<LeagueDataBundle> {
  return useQuery({
    queryKey: leagueBundleKey(leagueId ?? 'none', season),
    queryFn: () => fetchLeagueBundle(leagueId!, season),
    enabled: leagueId !== null,
    ...queryDefaults,
  });
}

export function useLeagueTeams(leagueId: string | null, season = '2026'): UseQueryResult<CompetitionTeam[]> {
  return useQuery({
    queryKey: leagueTeamsKey(leagueId ?? 'none', season),
    queryFn: () => fetchLeagueTeams(leagueId!, season),
    enabled: leagueId !== null,
    ...queryDefaults,
  });
}

export function useInvalidateLeagueData() {
  const queryClient = useQueryClient();
  return (leagueId: string, season = '2026') => {
    void queryClient.invalidateQueries({ queryKey: leagueBundleKey(leagueId, season) });
    void queryClient.invalidateQueries({ queryKey: leagueTeamsKey(leagueId, season) });
  };
}
