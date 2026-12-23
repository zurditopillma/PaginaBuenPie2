import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const CACHE_TTL_MS = 20 * 60 * 1000; // 20 minutos
const API_KEY = Deno.env.get('SPORTSDB_API_KEY') ?? '3';
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SERVICE_ROLE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE);

type Resource = 'table' | 'events_next' | 'events_past' | 'teams';

function buildUrl(resource: Resource, leagueId: string, season: string): string {
  const base = `https://www.thesportsdb.com/api/v1/json/${API_KEY}`;
  switch (resource) {
    case 'table':
      return `${base}/lookuptable.php?l=${leagueId}&s=${season}`;
    case 'events_next':
      return `${base}/eventsnextleague.php?id=${leagueId}`;
    case 'events_past':
      return `${base}/eventspastleague.php?id=${leagueId}`;
    case 'teams':
      return `${base}/lookup_all_teams.php?id=${leagueId}`;
  }
}

async function readCache(cacheKey: string): Promise<{ data: unknown; fetchedAt: number } | null> {
  const { data, error } = await supabase
    .from('sportsdb_cache')
    .select('payload, fetched_at')
    .eq('cache_key', cacheKey)
    .maybeSingle();
  if (error || !data) return null;
  return { data: data.payload, fetchedAt: Date.parse(data.fetched_at) };
}

async function writeCache(cacheKey: string, payload: unknown): Promise<void> {
  await supabase
    .from('sportsdb_cache')
    .upsert({ cache_key: cacheKey, payload, fetched_at: new Date().toISOString() }, { onConflict: 'cache_key' });
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const resource = url.searchParams.get('resource') as Resource | null;
    const leagueId = url.searchParams.get('leagueId');
    const season = url.searchParams.get('season') ?? '2026';

    if (!resource || !leagueId) {
      return new Response(JSON.stringify({ error: 'Faltan parámetros: resource y leagueId' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const cacheKey = `${resource}:${leagueId}:${season}`;
    const cached = await readCache(cacheKey);
    const fresh = cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS;

    if (fresh) {
      return new Response(JSON.stringify({ data: cached!.data, source: 'cache' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    let response: Response;
    try {
      response = await fetch(buildUrl(resource, leagueId, season), {
        headers: { 'User-Agent': 'FutbolDatos/1.0' },
      });
    } catch {
      response = new Response(null, { status: 503 });
    }

    if (response.status === 429 || !response.ok) {
      // Límite alcanzado o error externo: servimos caché si existe
      if (cached) {
        return new Response(JSON.stringify({ data: cached.data, source: 'cache-fallback' }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      return new Response(
        JSON.stringify({ error: `TheSportsDB respondió ${response.status}` }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const json = await response.json();
    if (!json || typeof json !== 'object') {
      if (cached) {
        return new Response(JSON.stringify({ data: cached.data, source: 'cache-fallback' }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      return new Response(JSON.stringify({ error: 'Respuesta inválida de TheSportsDB' }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    await writeCache(cacheKey, json);
    return new Response(JSON.stringify({ data: json, source: 'live' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Error interno' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
