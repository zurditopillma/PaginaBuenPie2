# Project memory

## Product intent & audience

- "FutbolDatos": web de estadísticas y datos de fútbol estilo minimalista/rápida, comparable a Sofascore/FotMob.
- Audiencia: usuarios de fútbol argentino (equipos y torneos locales); prioridad mobile.
- Arquitectura pensada para escalar: capa de datos separada (`src/data/mockData.ts`) con interfaces tipadas (`League`, `Team`, `Match`, `Player`, `StandingRow`) que simulan una API real; migración futura contemplada a un backend (p. ej. Supabase) sin cambiar interfaces.
- Componentes modulares: `Navbar`, `MatchCard`, `StandingsTable`, `PlayerCard`, `PlayerModal`.

## Brand personality & voice

- Tono deportivo, directo, moderno y técnico (español rioplatense: "Creá", "Incluí").
- Produto percibido como rápido, enfocado en datos, sin recarga visual.

## Visual design & UX direction

- Dark mode por defecto: fondo pizarra `#0f172a`, tarjetas `#1e293b`, acento verde esmeralda `#10b981` para estados en vivo/positivos; texto de alto contraste.
- Escudos como badges/iniciales con colores por club (sin imágenes externas).
- Partidos en vivo: punto verde pulsante + minuto actual.
- Racha últimos 5 partidos con puntos de color (verde/gris/rojo = G/E/P).
- Navegación SPA por estado en `App.tsx` (una pantalla visible a la vez, sin recargar).
- Tablas de posiciones con scroll horizontal en mobile.
- Modal de detalle de jugador con gráfico de barras (Recharts) comparando rendimiento vs promedio de liga.
- Footer simple con espacio reservado para redes y futuros enlaces.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind CSS + lucide-react; Recharts único extra instalado (requerido para el gráfico).
- Datos de prueba en memoria (sin DB) por pedido explícito del usuario; la interfaz tipada permite cambiar la fuente de datos luego.
- Secciones implementadas: Inicio/Partidos del día con filtros de estado (Todos, En Vivo, Finalizados, Próximos); Tablas de Posiciones con selector entre "Liga Profesional" y "Torneo Regional / Ascenso"; Buscador de Jugadores con filtrado en tiempo real por nombre o club (8 jugadores con goles, asistencias, PJ, edad, valoración).

## Open questions & assumptions

- Supuesto: los datos mock representan fielmente la futura API; falta definir el backend real.
- Pendiente: contenido del footer (enlaces, redes) y marcas/logos reales de equipos si se pasa de iniciales a imágenes.
- Sin requisitos de autenticación por ahora.