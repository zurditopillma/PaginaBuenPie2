import { z } from 'zod';

// Esquemas Zod para validar las respuestas del proxy de TheSportsDB.
// Campos opcionales + defaults = fallback seguro si el endpoint no devuelve todo.

export const standingSchema = z.object({
  teamid: z.coerce.string().optional(),
  name: z.string().default('—'),
  strBadge: z.string().nullish().transform((v) => (v && v.trim() !== '' ? v : null)),
  intPlayed: z.coerce.number().default(0),
  intWin: z.coerce.number().default(0),
  intDraw: z.coerce.number().default(0),
  intLoss: z.coerce.number().default(0),
  intGoalsFor: z.coerce.number().default(0),
  intGoalsAgainst: z.coerce.number().default(0),
  intGoalDifference: z.coerce.number().default(0),
  intPoints: z.coerce.number().default(0),
  strForm: z.string().nullish().default(''),
});

export const tableResponseSchema = z.object({
  table: z.array(standingSchema).nullish().default([]),
});

export const teamSchema = z.object({
  idTeam: z.coerce.string(),
  strTeam: z.string().default('—'),
  strBadge: z.string().nullish().transform((v) => (v && v.trim() !== '' ? v : null)),
  strStadium: z.string().nullish().default(null),
  strCountry: z.string().nullish().default(null),
  intFormedYear: z.coerce.number().nullish().transform((v) => (typeof v === 'number' && !Number.isNaN(v) ? v : null)),
});

export const teamsResponseSchema = z.object({
  teams: z.array(teamSchema).nullish().default([]),
});

export const eventSchema = z.object({
  idEvent: z.coerce.string(),
  dateEvent: z.string().nullish().default(null),
  strTimestamp: z.string().nullish().default(null),
  intRound: z.string().nullish().default(null),
  strHomeTeam: z.string().default('—'),
  strAwayTeam: z.string().default('—'),
  strHomeTeamBadge: z.string().nullish().transform((v) => (v && v.trim() !== '' ? v : null)),
  strAwayTeamBadge: z.string().nullish().transform((v) => (v && v.trim() !== '' ? v : null)),
  intHomeScore: z.coerce.number().nullish().transform((v) => (typeof v === 'number' ? v : null)),
  intAwayScore: z.coerce.number().nullish().transform((v) => (typeof v === 'number' ? v : null)),
  strStatus: z.string().nullish().default(''),
});

export const nextEventsResponseSchema = z.object({
  events: z.array(eventSchema).nullish().default([]),
});

export const pastEventsResponseSchema = z.object({
  results: z.array(eventSchema).nullish().default([]),
});

export const proxyResponseSchema = z.object({
  data: z.unknown(),
  source: z.string(),
});
