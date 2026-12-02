# El modelo de los reels diarios

El cierre del martes 1 de diciembre de 2026, vuelto a contar el 2 de diciembre como pide el usuario
desde ese día: **una historia con gráficas de datos reales, no una recopilación** (skill
`daily-reel`, pasos 2b a 4). El reel que se publicó ese día está en `reels/2026-12-01-close/`, con
nueve escenas y una tarjeta por noticia; este tiene ocho, un solo hilo (los chips rebotan el día en
que Huang declara en Washington, con el bono por encima del 5 %) y lo demás en el pie.

No se publica: es el ejemplo que se copia. `make reel REEL=examples/2026-12-01-close` lo monta
(con voz, si la tiene en `voice/`, que no está en git); `make reeldata` leyó sus series el 2 de
diciembre, así que `data/series.js` lleva también esa sesión y las gráficas se paran en el día 1
(`day:` y `to:`).

| Escena | Qué dibuja |
|---|---|
| `01-hook` | `reelStreak`: las diez últimas sesiones del S&P 500, con los tres días seguidos marcados |
| `02-path` | `reelLine` diario: Nvidia de su máximo del 6 de octubre a su mínimo del 20 de noviembre y hasta hoy |
| `03-indices` | `reelLine` de la sesión con tres series: el Nasdaq 100, el S&P 500 y el Dow Jones, y `.duo` |
| `04-chips` | `reelBars`: cada fila entra con su palabra |
| `05-sectors` | `reelTiles`: los once sectores |
| `06-washington` | `reelLine` de la sesión de Nvidia, con su máximo marcado, y una tarjeta de calendario |
| `07-counterweight` | dos `.chain`: Ormuz y el petróleo; las ofertas de empleo y el bono |
| `08-question` | la tarjeta de lo que viene y la pregunta |
