/*
# Cache table for TheSportsDB proxy

1. New Tables
- `sportsdb_cache`
- `cache_key` (text, primary key): unique resource key, e.g. "table:4406:2026".
- `payload` (jsonb, not null): raw JSON response from TheSportsDB.
- `fetched_at` (timestamptz, not null, default now()): when the payload was last refreshed.

2. Purpose
- Server-side durable cache for the `sportsdb` Edge Function. When TheSportsDB returns HTTP 429
  (rate limit) or any error, the function serves the cached payload (up to 20 minutes old) instead
  of failing, so the app keeps working under the free-tier rate limit.

3. Security
- Enable RLS with no policies: neither anon nor authenticated may read or write the cache; only
  the Edge Function using the service role key touches it (service_role bypasses RLS but still
  needs explicit grants, which are added below).
- No public exposure through the Data API.

4. Notes
- Table is intentionally small: one row per resource key, upserted on every refresh.
*/
CREATE TABLE IF NOT EXISTS sportsdb_cache (
  cache_key text PRIMARY KEY,
  payload jsonb NOT NULL,
  fetched_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE sportsdb_cache ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON sportsdb_cache TO service_role;
