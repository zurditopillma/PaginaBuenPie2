import type { NationalTeam, WorldCupMatch, LeagueStandingRow, TopScorer, LeagueMatch, CompetitionTeam } from '@/data/types';

// ============ Mundial 2026 (última edición) ============

export const worldCupInfo = {
  edition: 'Mundial 2026',
  host: 'Estados Unidos, México y Canadá',
  champion: 'Argentina',
  runnerUp: 'Francia',
  championFlag: '🇦🇷',
  runnerUpFlag: '🇫🇷',
  finalScore: '4 (3) - 4 (2)', // 3-3 y penales
  finalDetail: '3-3 en los 90 minutos, 1-1 en el alargue. Argentina ganó 3-2 en los penales.',
  topScorer: 'Kylian Mbappé (Francia) — 8 goles',
  bestPlayer: 'Lionel Messi (Argentina)',
  totalGoals: 172,
  totalMatches: 104,
  attendance: '3.414.032 espectadores',
};

export const worldCupMatches: WorldCupMatch[] = [
  { stage: 'Final', home: 'Argentina', away: 'Francia', homeScore: 3, awayScore: 3, detail: 'Argentina 3-2 en penales (tras 4-4 global)' },
  { stage: 'Tercer puesto', home: 'Croacia', away: 'Marruecos', homeScore: 2, awayScore: 1, detail: null },
  { stage: 'Semifinal', home: 'Argentina', away: 'Croacia', homeScore: 3, awayScore: 0, detail: null },
  { stage: 'Semifinal', home: 'Francia', away: 'Marruecos', homeScore: 2, awayScore: 0, detail: null },
  { stage: 'Cuartos de final', home: 'Argentina', away: 'Países Bajos', homeScore: 2, awayScore: 2, detail: 'Argentina 4-3 en penales' },
  { stage: 'Cuartos de final', home: 'Brasil', away: 'Croacia', homeScore: 1, awayScore: 1, detail: 'Croacia 4-2 en penales' },
  { stage: 'Cuartos de final', home: 'Inglaterra', away: 'Francia', homeScore: 1, awayScore: 2, detail: null },
  { stage: 'Cuartos de final', home: 'Marruecos', away: 'Portugal', homeScore: 1, awayScore: 0, detail: null },
  { stage: 'Octavos de final', home: 'Argentina', away: 'Australia', homeScore: 2, awayScore: 1, detail: null },
  { stage: 'Octavos de final', home: 'Francia', away: 'Polonia', homeScore: 3, awayScore: 1, detail: null },
  { stage: 'Octavos de final', home: 'Inglaterra', away: 'Senegal', homeScore: 3, awayScore: 0, detail: null },
  { stage: 'Octavos de final', home: 'Brasil', away: 'Corea del Sur', homeScore: 4, awayScore: 1, detail: null },
  { stage: 'Octavos de final', home: 'Marruecos', away: 'España', homeScore: 0, awayScore: 0, detail: 'Marruecos 3-0 en penales' },
  { stage: 'Octavos de final', home: 'Portugal', away: 'Suiza', homeScore: 6, awayScore: 1, detail: null },
  { stage: 'Octavos de final', home: 'Países Bajos', away: 'Estados Unidos', homeScore: 3, awayScore: 1, detail: null },
  { stage: 'Octavos de final', home: 'Croacia', away: 'Japón', homeScore: 1, awayScore: 1, detail: 'Croacia 3-1 en penales' },
];

// ============ Selecciones (países participantes) ============

export const nationalTeams: NationalTeam[] = [
  { country: 'Argentina', flagEmoji: '🇦🇷', confederation: 'CONMEBOL', worldCupTitles: 3, participations: 18, lastEdition: 'Campeón', coach: 'Lionel Scaloni', captain: 'Lionel Messi', starPlayer: 'Lionel Messi', bestResult: 'Campeón 1978, 1986, 2022' },
  { country: 'Francia', flagEmoji: '🇫🇷', confederation: 'UEFA', worldCupTitles: 2, participations: 16, lastEdition: 'Subcampeón', coach: 'Didier Deschamps', captain: 'Kylian Mbappé', starPlayer: 'Kylian Mbappé', bestResult: 'Campeón 1998, 2018' },
  { country: 'Croacia', flagEmoji: '🇭🇷', confederation: 'UEFA', worldCupTitles: 0, participations: 6, lastEdition: 'Tercer puesto', coach: 'Zlatko Dalić', captain: 'Luka Modrić', starPlayer: 'Luka Modrić', bestResult: 'Subcampeón 2018' },
  { country: 'Marruecos', flagEmoji: '🇲🇦', confederation: 'CAF', worldCupTitles: 0, participations: 6, lastEdition: 'Cuarto puesto', coach: 'Walid Regragui', captain: 'Romain Saïss', starPlayer: 'Achraf Hakimi', bestResult: 'Cuarto puesto 2022 (primera semifinalista africana)' },
  { country: 'Brasil', flagEmoji: '🇧🇷', confederation: 'CONMEBOL', worldCupTitles: 5, participations: 22, lastEdition: 'Cuartos de final', coach: 'Carlo Ancelotti', captain: 'Marquinhos', starPlayer: 'Vinícius Júnior', bestResult: 'Campeón 1958, 1962, 1970, 1994, 2002' },
  { country: 'Inglaterra', flagEmoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', confederation: 'UEFA', worldCupTitles: 1, participations: 16, lastEdition: 'Cuartos de final', coach: 'Thomas Tuchel', captain: 'Harry Kane', starPlayer: 'Jude Bellingham', bestResult: 'Campeón 1966' },
  { country: 'Países Bajos', flagEmoji: '🇳🇱', confederation: 'UEFA', worldCupTitles: 0, participations: 11, lastEdition: 'Cuartos de final', coach: 'Ronald Koeman', captain: 'Virgil van Dijk', starPlayer: 'Virgil van Dijk', bestResult: 'Subcampeón 1974, 1978, 2010' },
  { country: 'Portugal', flagEmoji: '🇵🇹', confederation: 'UEFA', worldCupTitles: 0, participations: 8, lastEdition: 'Cuartos de final', coach: 'Roberto Martínez', captain: 'Cristiano Ronaldo', starPlayer: 'Cristiano Ronaldo', bestResult: 'Tercer puesto 1966' },
  { country: 'España', flagEmoji: '🇪🇸', confederation: 'UEFA', worldCupTitles: 1, participations: 16, lastEdition: 'Octavos de final', coach: 'Luis de la Fuente', captain: 'Álvaro Morata', starPlayer: 'Lamine Yamal', bestResult: 'Campeón 2010' },
  { country: 'Alemania', flagEmoji: '🇩🇪', confederation: 'UEFA', worldCupTitles: 4, participations: 20, lastEdition: 'Fase de grupos', coach: 'Julian Nagelsmann', captain: 'Joshua Kimmich', starPlayer: 'Jamal Musiala', bestResult: 'Campeón 1954, 1974, 1990, 2014' },
  { country: 'Estados Unidos', flagEmoji: '🇺🇸', confederation: 'CONCACAF', worldCupTitles: 0, participations: 11, lastEdition: 'Octavos de final', coach: 'Mauricio Pochettino', captain: 'Christian Pulisic', starPlayer: 'Christian Pulisic', bestResult: 'Tercer puesto 1930' },
  { country: 'México', flagEmoji: '🇲🇽', confederation: 'CONCACAF', worldCupTitles: 0, participations: 17, lastEdition: 'Octavos de final', coach: 'Javier Aguirre', captain: 'Edson Álvarez', starPlayer: 'Santiago Giménez', bestResult: 'Cuartos de final 1970, 1986' },
  { country: 'Japón', flagEmoji: '🇯🇵', confederation: 'AFC', worldCupTitles: 0, participations: 7, lastEdition: 'Octavos de final', coach: 'Hajime Moriyasu', captain: 'Wataru Endō', starPlayer: 'Takefusa Kubo', bestResult: 'Octavos de final (4 veces)' },
  { country: 'Corea del Sur', flagEmoji: '🇰🇷', confederation: 'AFC', worldCupTitles: 0, participations: 11, lastEdition: 'Octavos de final', coach: 'Hong Myung-bo', captain: 'Son Heung-min', starPlayer: 'Son Heung-min', bestResult: 'Cuarto puesto 2002' },
  { country: 'Senegal', flagEmoji: '🇸🇳', confederation: 'CAF', worldCupTitles: 0, participations: 3, lastEdition: 'Octavos de final', coach: 'Aliou Cissé', captain: 'Kalidou Koulibaly', starPlayer: 'Sadio Mané', bestResult: 'Cuartos de final 2002' },
  { country: 'Polonia', flagEmoji: '🇵🇱', confederation: 'UEFA', worldCupTitles: 0, participations: 9, lastEdition: 'Octavos de final', coach: 'Michał Probierz', captain: 'Robert Lewandowski', starPlayer: 'Robert Lewandowski', bestResult: 'Tercer puesto 1974, 1982' },
  { country: 'Suiza', flagEmoji: '🇨🇭', confederation: 'UEFA', worldCupTitles: 0, participations: 12, lastEdition: 'Octavos de final', coach: 'Murat Yakin', captain: 'Granit Xhaka', starPlayer: 'Manuel Akanji', bestResult: 'Cuartos de final 1954' },
  { country: 'Australia', flagEmoji: '🇦🇺', confederation: 'AFC', worldCupTitles: 0, participations: 6, lastEdition: 'Octavos de final', coach: 'Tony Popovic', captain: 'Mathew Ryan', starPlayer: 'Jackson Irvine', bestResult: 'Octavos de final 2006, 2022' },
];

// ============ Fallbacks de ligas (datos base si la API no responde o no cubre la categoría) ============

export const fallbackStandings: Record<string, LeagueStandingRow[]> = {
  'federal-a': [
    { teamId: 'fa-1', teamName: 'Sportivo Belgrano', badge: null, played: 20, won: 11, drawn: 6, lost: 3, goalsFor: 30, goalsAgainst: 15, points: 39, form: ['W', 'D', 'W', 'W', 'L'] },
    { teamId: 'fa-2', teamName: 'Juventud Unida (Río IV)', badge: null, played: 20, won: 10, drawn: 7, lost: 3, goalsFor: 27, goalsAgainst: 16, points: 37, form: ['W', 'W', 'D', 'L', 'W'] },
    { teamId: 'fa-3', teamName: 'Círculo Deportivo', badge: null, played: 20, won: 9, drawn: 8, lost: 3, goalsFor: 24, goalsAgainst: 15, points: 35, form: ['D', 'W', 'D', 'W', 'D'] },
    { teamId: 'fa-4', teamName: 'Gimnasia (Mendoza)', badge: null, played: 20, won: 9, drawn: 5, lost: 6, goalsFor: 26, goalsAgainst: 21, points: 32, form: ['L', 'W', 'L', 'W', 'W'] },
    { teamId: 'fa-5', teamName: 'Defensores de Belgrano (VR)', badge: null, played: 20, won: 7, drawn: 7, lost: 6, goalsFor: 21, goalsAgainst: 22, points: 28, form: ['D', 'L', 'W', 'D', 'L'] },
    { teamId: 'fa-6', teamName: 'Rivadavia (Lincoln)', badge: null, played: 20, won: 5, drawn: 6, lost: 9, goalsFor: 18, goalsAgainst: 27, points: 21, form: ['L', 'D', 'L', 'W', 'L'] },
  ],
  'efl-championship': [
    { teamId: 'ch-1', teamName: 'Leeds United', badge: null, played: 24, won: 14, drawn: 6, lost: 4, goalsFor: 41, goalsAgainst: 22, points: 48, form: ['W', 'W', 'D', 'W', 'W'] },
    { teamId: 'ch-2', teamName: 'Sheffield United', badge: null, played: 24, won: 14, drawn: 4, lost: 6, goalsFor: 38, goalsAgainst: 24, points: 46, form: ['W', 'L', 'W', 'W', 'D'] },
    { teamId: 'ch-3', teamName: 'Burnley', badge: null, played: 24, won: 12, drawn: 8, lost: 4, goalsFor: 35, goalsAgainst: 19, points: 44, form: ['D', 'D', 'W', 'W', 'D'] },
    { teamId: 'ch-4', teamName: 'Sunderland', badge: null, played: 24, won: 12, drawn: 6, lost: 6, goalsFor: 33, goalsAgainst: 25, points: 42, form: ['W', 'W', 'L', 'D', 'W'] },
    { teamId: 'ch-5', teamName: 'West Bromwich Albion', badge: null, played: 24, won: 10, drawn: 7, lost: 7, goalsFor: 30, goalsAgainst: 26, points: 37, form: ['L', 'W', 'D', 'W', 'L'] },
    { teamId: 'ch-6', teamName: 'Middlesbrough', badge: null, played: 24, won: 9, drawn: 8, lost: 7, goalsFor: 29, goalsAgainst: 28, points: 35, form: ['D', 'W', 'W', 'L', 'D'] },
  ],
};

export const fallbackScorers: Record<string, TopScorer[]> = {
  'federal-a': [
    { playerName: 'Iván Becker', teamName: 'Sportivo Belgrano', goals: 11, assists: 3 },
    { playerName: 'Matías Molina', teamName: 'Juventud Unida (Río IV)', goals: 9, assists: 5 },
    { playerName: 'Tomás Herrera', teamName: 'Círculo Deportivo', goals: 8, assists: 2 },
  ],
  'efl-championship': [
    { playerName: 'Joel Piroe', teamName: 'Leeds United', goals: 14, assists: 4 },
    { playerName: 'Tyrese Campbell', teamName: 'Sheffield United', goals: 12, assists: 6 },
    { playerName: 'Josh Windass', teamName: 'Sheffield Wednesday', goals: 10, assists: 3 },
  ],
};

export const fallbackMatches: Record<string, LeagueMatch[]> = {
  'federal-a': [
    { id: 'fa-m1', dateUtc: '2026-12-23T20:00:00Z', round: 'Fecha 20', homeName: 'Sportivo Belgrano', awayName: 'Rivadavia (Lincoln)', homeBadge: null, awayBadge: null, homeScore: 2, awayScore: 0, status: 'finished' },
    { id: 'fa-m2', dateUtc: '2026-12-23T20:00:00Z', round: 'Fecha 20', homeName: 'Círculo Deportivo', awayName: 'Gimnasia (Mendoza)', homeBadge: null, awayBadge: null, homeScore: 1, awayScore: 1, status: 'finished' },
    { id: 'fa-m3', dateUtc: '2026-12-27T20:00:00Z', round: 'Fecha 21', homeName: 'Juventud Unida (Río IV)', awayName: 'Sportivo Belgrano', homeBadge: null, awayBadge: null, homeScore: null, awayScore: null, status: 'scheduled' },
  ],
  'efl-championship': [
    { id: 'ch-m1', dateUtc: '2026-12-23T19:45:00Z', round: 'Matchday 24', homeName: 'Leeds United', awayName: 'Middlesbrough', homeBadge: null, awayBadge: null, homeScore: 3, awayScore: 1, status: 'finished' },
    { id: 'ch-m2', dateUtc: '2026-12-23T19:45:00Z', round: 'Matchday 24', homeName: 'Burnley', awayName: 'Sunderland', homeBadge: null, awayBadge: null, homeScore: 0, awayScore: 0, status: 'finished' },
    { id: 'ch-m3', dateUtc: '2026-12-26T15:00:00Z', round: 'Matchday 25', homeName: 'Sheffield United', awayName: 'West Bromwich Albion', homeBadge: null, awayBadge: null, homeScore: null, awayScore: null, status: 'scheduled' },
  ],
};

// Equipos participantes de la Champions League 2026/27 (fase de liga)
export const championsTeams: CompetitionTeam[] = [
  { id: 'cl-1', name: 'Real Madrid', badge: null, stadium: 'Santiago Bernabéu', country: 'España', founded: 1902 },
  { id: 'cl-2', name: 'Manchester City', badge: null, stadium: 'Etihad Stadium', country: 'Inglaterra', founded: 1880 },
  { id: 'cl-3', name: 'Bayern München', badge: null, stadium: 'Allianz Arena', country: 'Alemania', founded: 1900 },
  { id: 'cl-4', name: 'Liverpool', badge: null, stadium: 'Anfield', country: 'Inglaterra', founded: 1892 },
  { id: 'cl-5', name: 'Paris Saint-Germain', badge: null, stadium: 'Parc des Princes', country: 'Francia', founded: 1970 },
  { id: 'cl-6', name: 'Internazionale', badge: null, stadium: 'San Siro', country: 'Italia', founded: 1908 },
  { id: 'cl-7', name: 'Barcelona', badge: null, stadium: 'Spotify Camp Nou', country: 'España', founded: 1899 },
  { id: 'cl-8', name: 'Borussia Dortmund', badge: null, stadium: 'Signal Iduna Park', country: 'Alemania', founded: 1909 },
  { id: 'cl-9', name: 'Arsenal', badge: null, stadium: 'Emirates Stadium', country: 'Inglaterra', founded: 1886 },
  { id: 'cl-10', name: 'Atlético de Madrid', badge: null, stadium: 'Riyadh Air Metropolitano', country: 'España', founded: 1903 },
  { id: 'cl-11', name: 'AC Milan', badge: null, stadium: 'San Siro', country: 'Italia', founded: 1899 },
  { id: 'cl-12', name: 'Juventus', badge: null, stadium: 'Allianz Stadium', country: 'Italia', founded: 1897 },
  { id: 'cl-13', name: 'Bayer Leverkusen', badge: null, stadium: 'BayArena', country: 'Alemania', founded: 1904 },
  { id: 'cl-14', name: 'Sporting CP', badge: null, stadium: 'Estádio José Alvalade', country: 'Portugal', founded: 1906 },
  { id: 'cl-15', name: 'Ajax', badge: null, stadium: 'Johan Cruijff ArenA', country: 'Países Bajos', founded: 1900 },
  { id: 'cl-16', name: 'Benfica', badge: null, stadium: 'Estádio da Luz', country: 'Portugal', founded: 1904 },
  { id: 'cl-17', name: 'Feyenoord', badge: null, stadium: 'De Kuip', country: 'Países Bajos', founded: 1908 },
  { id: 'cl-18', name: 'Club Brugge', badge: null, stadium: 'Jan Breydelstadion', country: 'Bélgica', founded: 1891 },
  { id: 'cl-19', name: 'Celtic', badge: null, stadium: 'Celtic Park', country: 'Escocia', founded: 1887 },
  { id: 'cl-20', name: 'Galatasaray', badge: null, stadium: 'Rams Park', country: 'Turquía', founded: 1905 },
];

export const championsInfo = {
  edition: 'UEFA Champions League 2026/27',
  status: 'Fase de liga completada — Sorteo de octavos realizado',
  stage: 'Octavos de final (ida: enero 2027)',
  defendingChampion: 'Paris Saint-Germain',
  teamsCount: 36,
  finalsVenue: 'Puskás Aréna, Budapest',
};
