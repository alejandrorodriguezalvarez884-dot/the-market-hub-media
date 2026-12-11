# Instrucciones para agentes

Este repo lleva el canal de YouTube de Market Hub (https://themarkethub.app): vídeos que explican
la bolsa y sus empresas, a partir de los temas o ideas que da el usuario. Lee primero
[docs/HANDOFF.md](docs/HANDOFF.md). Un vídeo se hace con tres skills, una por cada decisión que
toma el usuario, y cada una manda sobre su paso:

- [`analyze-idea`](.claude/skills/analyze-idea/SKILL.md): estudia una idea y escribe su brief.
- [`make-video`](.claude/skills/make-video/SKILL.md): del brief aprobado al vídeo y su Short,
  montados y con voz; y subidos a YouTube y a Instagram si el usuario lo pidió en esa misma
  petición.
- [`publish-video`](.claude/skills/publish-video/SKILL.md): publica un vídeo ya montado: lo sube
  por la API o deja todo listo para subirlo a mano en YouTube Studio, apunta dónde quedó y
  publica su Short como reel en Instagram.

Y aparte de los vídeos, [`post-x`](.claude/skills/post-x/SKILL.md): escribe un post para la cuenta
de X de Market Hub (en inglés; el día del mercado, un vídeo, un artículo de opinión, la app) en
`x/`, lo comprueba (`make xcheck`) y lo pone en X **por la API de X** (`make xpost`), que lo apunta
y deja los últimos en la página Media del portal. La API se paga por post: $0,015, o **$0,20 con
enlace**; los que pide el usuario pueden llevar enlace (decisión suya, 2026-10-21; hasta entonces
se ponían a mano en el navegador de Claude, que queda para cuando la API no se pueda usar).
**Cada post que pide el usuario se publica solo tras un sí a su texto exacto**, en el chat; pedir
"haz un post" no es ese sí. **Después de cada post que pide en X se le pregunta si quiere un
post relacionado en Instagram** (decisión suya, 2026-10-18): si dice que sí, se dibuja (carrusel
o story), se le enseña con su pie y se publica solo tras su sí a eso (paso 6 de `post-x`).

Y [`autopost`](.claude/skills/autopost/SKILL.md): **los posts que el canal hace solo** (decisión
del usuario, 2026-10-21). Dos tareas programadas de la app de Claude, de lunes a viernes, buscan
lo nuevo del mercado y publican sin preguntar: **cinco posts al día en X, sin enlace** (`auto: yes`
en su cabecera; `make xcheck` para el que lleva un enlace o un dominio, y el código no hace más de
cinco al día) y **dos carruseles al día en Instagram** (estos, sustituidos por los reels diarios desde el 2026-11-02: abajo). Es lo único que se publica sin un sí al
texto exacto; las demás reglas valen igual (describir, no aconsejar; toda cifra con su fuente).
Nunca usan el navegador para X.

**Todo lo de los reels, para seguir en otro ordenador: [docs/reels.md](docs/reels.md).**

**Desde el 2026-12-11 no hay reel de apertura: su hueco es de la serie «Nico y la caída»**, con su
skill, [`nico-reel`](.claude/skills/nico-reel/SKILL.md) (el usuario: «una serie que no tenga fecha
límite y que sea una persona que no sabe nada pero que se ha enterado de que la bolsa ha caído
mucho y que la IA en concreto y quiere aprovechar eso. Cada día una decisión con una encuesta en
los comentarios. Quiero que ocupe el rol del reel de la apertura. Y que a partir de ahora solo haya
reel de cierre y que sea de todo el día»). Nico es un personaje dibujado aquí, que gana 2.000 euros al mes y ahorra unos 1.000, que varían (`series/nico/state.json`: un archivo, nunca una orden ni un bróker; en pantalla no se dice que el dinero es de mentira, y el tono es cotidiano y con humor: «No pongas lo del dinero de papel. Quiero que sea más mundano. Hazlo más gracioso… dale más realismo», el usuario, 2026-12-11); **la rutina hace el capítulo y lo publica con una encuesta bajo el pie** (el usuario, 2026-12-11: «Ahora quiero que lo automatices ya desde el lunes, ya que se puede hacer por API»; `poll.json` en la carpeta, por la API con Facebook Login: `docs/reels.md`, «Polls»); cada día que abre Wall Street se hace un capítulo hacia las 16:00, con lo que se votó ayer en la encuesta y en los comentarios (`make reelvotes`), lo que hizo Nico, lo que aún no sabe y la operación de hoy (es trader diario: lo más votado se hace al precio de la apertura del día en que se preguntó; el usuario, 2026-12-11: «Nico es un trader diario y cada día hace movimientos»). El narrador
describe y explica y quien opina es Nico: ninguna respuesta se da por buena y lo que pierde se
cuenta. Se dibuja con Remotion en un aspecto propio (`remotion/src/series/nico/`), con la voz de
Dani. **El cierre es el único diario del mercado y cuenta el día entero.** Lo que abajo se dice de
la apertura queda como historia.

Y [`daily-reel`](.claude/skills/daily-reel/SKILL.md): **los dos reels diarios de Instagram**
(decisión del usuario, 2026-11-02, que reenfoca la cuenta): de lunes a viernes, uno con la
**apertura de Wall Street** y otro con su **cierre**, **en español**, hechos y publicados sin
preguntar por dos **rutinas en la nube de Claude** (apertura a las 15:45 y cierre a las 22:05, hora
de Madrid; horas del usuario, 2026-11-02), más el repaso de la semana los sábados a las 18:00 y los
futuros y la semana que viene la noche del domingo al lunes a la 01:05, que corren con el ordenador apagado (`docs/reels.md`; las
tareas del Mac que lo hacían antes están en pausa). Sustituyen a los dos carruseles diarios de
`autopost`. El formato se parece al de los reels de `@h.analistasoficial`, que el usuario dio de
referencia, pero todo se dibuja aquí: vertical, 60 a 100 segundos los diarios y **90 como mucho los que pide el usuario** (el usuario, 2026-11-06, al ver que los de casi 3 minutos llegaban a mucha menos gente; antes, 180 como mucho), voz en off en español, voz de ElevenLabs (abajo, "La voz"), fondo
oscuro dibujado en movimiento (`theme/reel.js`: cinta de cifras, velas, cuadrícula, ciudad), una
etiqueta arriba, un titular grande con una o dos palabras en color, tarjetas y pegatinas que
entran cuando la voz las nombra, y una pregunta al final para los comentarios. **No lleva
presentador** ni intro ni cierre del canal: es un formato propio, como la demo. Cada reel es una
carpeta `reels/<fecha>-<open|close>/` (guion `kind: reel`, diapositivas, `caption.txt`, los datos
leídos en `data/`), se monta con `make reel` y se publica con `make reelpost`, que no publica dos
veces la misma carpeta. Las reglas de siempre valen igual: describir, no aconsejar; toda cifra con
su fuente y su hora; nada de material ajeno salvo los logotipos de las empresas que se nombran.
Sin emojis, también en el pie.

**Además, reels sueltos de reflexión** (decisión del usuario, 2026-11-02): aparte de los dos
diarios, a demanda (el usuario da el tema y lo pide) y, **desde el 2026-11-12, también programados** (abajo), el usuario pide reels puntuales "más reflexivos" sobre un tema (por ejemplo, si los
resultados de las grandes dicen que esto es o no una burbuja). Mismo formato y mismas reglas, con
tres diferencias: la carpeta es `reels/<fecha>-<unas-palabras>/`; el guion dice `voice: reflexion`,
que es **Julián** con "un poco más de entusiasmo, no te pases" (`[reel.voices.reflexion]`); y el
aspecto es **claro**, no tan oscuro, y de ensayo (`<body class="light essay">`, abajo). Pueden defender una tesis (opinar sí),
nunca aconsejar ni predecir precios, y se publican cuando el usuario lo pide en la misma petición:
el reel en el feed (`make reelpost`). **Todos los reels a demanda** (reflexión, didácticos y Lee
el gráfico) salen **a las 19:30 de Madrid, de lunes a viernes, uno al día como mucho y a dos horas
o más de cualquier otro reel**, y empiezan con algo del mercado de hoy que se entiende sin sonido
(el usuario, 2026-11-06; skill `daily-reel`, paso 6, y `docs/instagram-strategy.md`; desde el
2026-11-12 las 19:30 son de los programados, y uno pedido ocupa el hueco de su línea o las 13:00 del
lunes o el viernes). Si se piden
antes, se dejan montados y se suben a esa hora; una hora que diga el usuario manda. **La historia la hace el usuario desde la app**, compartiendo
el reel ("Añadir a tu historia"), para que al tocarla se vaya al reel ("quiero que en la historia
se pueda hacer click e ir al reel. Es como resubirlo", 2026-11-02), y la guarda en la destacada
"A fondo". La API no puede: no se publican historias por la API para estos reels (ni el reel
troceado ni un anuncio; las dos cosas se probaron el 2026-11-02 y se descartaron).
Su aspecto es **de ensayo** (`<body class="light essay">`: titulares con serifa, tinta y papel,
filetes finos, nada inclinado), distinto del de los didácticos, que es claro y colorido.

**Y reels didácticos** (decisión del usuario, 2026-11-02): reels sueltos, que el usuario pide uno
a uno, que **explican un concepto de bolsa** (el primero, `reels/2026-11-02-bond-yields-vs-stocks/`:
el rendimiento de los bonos frente a la bolsa). Mismo formato y aspecto claro que los de
reflexión, con estas diferencias: el guion dice `voice: didactico`, que es **Rafa**
(`[reel.voices.didactico]`); se enseña primero con algo que cualquiera se imagina (un préstamo,
un balancín) y después llegan las cifras; **siempre hacen un guiño al mercado de hoy**, con
cifras leídas en la sesión y su hora (el portal: `/api/public/overview`); explican, no opinan ni
aconsejan; y su historia es **el reel compartido en historias, que se toca y lleva al reel**
(el usuario, 2026-11-02: "quiero que en la historia se pueda hacer click e ir al reel. Es como
resubirlo"). Eso solo se hace desde la app ("Añadir a tu historia" en el reel): la API de
Instagram sube imágenes y vídeos sueltos como historias, sin compartir una publicación ni poner
stickers de enlace. Así que aquí se publica el reel (`make reelpost`) y se le dice al usuario que
lo comparta él en historias y lo guarde en su destacada, "Aprende" (nombre propuesto; la API
tampoco crea destacadas). No se sube el reel troceado en historias ni una copia de él como
historia (con el primero se probaron las dos cosas, `story.html` y `story_video.py` en su
carpeta, antes de que el usuario lo precisara).

**Y reels de "Lee el gráfico"** (decisión del usuario, 2026-11-03), con su propia skill,
[`chart-reel`](.claude/skills/chart-reel/SKILL.md): a demanda, un gráfico real de velas (Yahoo
Finance, `make candles`) con el valor y las fechas tapados, la pregunta "¿qué crees que pasó
después?", cinco segundos de cuenta atrás con un tic hecho por el código, y la respuesta: el patrón
(doble suelo, hombro-cabeza-hombro, banderas, rupturas…), qué pasó en ese caso y que un patrón no
es una promesa. Voz **Rafalupi** (`voice: grafico`), elegida por él de oído; aspecto claro de papel
(`<body class="light chart-reel" data-bg="plain">`, `theme/chart.js` y `theme/chart.css`). La
pregunta es de lectura, nunca "¿compras o vendes?", y nada de señales, objetivos ni porcentajes de
acierto. A demanda, se publica solo cuando él lo pide ("súbelo"); los programados, abajo.

**Y, desde el 2026-11-12, Aprende, Lee el gráfico y A fondo también salen solos** (el usuario:
«Quiero automatizar un reel de aprende los lunes, miércoles y viernes. Ve buscando temas sin
repetir… análisis técnico martes, miércoles y jueves. Y uno de reflexión martes y jueves. Elige tú
los horarios y todo. El estilo quiero que sea innovador, como el reel de CoreWeave… Para los reels
de análisis técnico hazlos como hasta ahora»), con la skill
[`scheduled-reel`](.claude/skills/scheduled-reel/SKILL.md) y tres rutinas en la nube: **Aprende**
los lunes, miércoles y viernes a las 19:30; **Lee el gráfico** de martes a jueves a las 13:00; y
**A fondo** los martes y jueves a las 19:30 (hora de Madrid; cada uno a dos horas o más de los
diarios). Eligen el tema sin repetir de [docs/temas.md](docs/temas.md), donde apuntan cada uno; se
publican sin preguntar; no traen vídeo largo (no hay nadie a quien preguntar; el usuario lo puede
pedir). Aprende y A fondo se dibujan con Remotion, **cada uno en un mundo propio en CSS 3D con una
cámara que se mueve**, como «La nave» del reel de CoreWeave, sin perder el color de su línea; Lee el
gráfico, como hasta ahora (HTML, `chart-reel`). Un reel que pide el usuario ocupa el hueco de su
línea ese día (y la rutina ya no hace el suyo) o las 13:00 del lunes o el viernes.

**Y cada reel que pide el usuario puede traer su vídeo largo en YouTube, si él lo quiere**
(decisión del usuario, 2026-11-09: "automatizar la creación de videos largos de 10/12 mins a
youtube cada vez que te pida un reel que no sea de los automatizados", y ese mismo día: "Quiero
que me preguntes para generar el video de youtube después del reel"), con su propia skill,
[`long-video`](.claude/skills/long-video/SKILL.md). Vale para todo reel a demanda (reflexión,
didáctico, Lee el gráfico o uno especial suelto) y **nunca para los diarios** (apertura, cierre,
semana y futuros), que siguen como están y sin pregunta. **Al terminar el reel se le pregunta en una
línea si se hace su vídeo largo, y solo con su sí se hace**, en la misma sesión: más investigación
a partir de las fuentes y los datos del reel,
un guion de **10 a 12 minutos** en capítulos, una diapositiva por escena, miniatura y título y
descripción de YouTube. Lo que eligió el usuario (2026-11-09): **en español, con la voz del reel**
(la misma `voice:`, ElevenLabs v4: unos 10.000 a 13.000 caracteres por vídeo) y **el aspecto del
reel en horizontal** (`theme/reel.css` más `theme/long.css`), sin presentador, sin la intro ni el
cierre del canal y sin Short (el reel es su pieza corta). Es una carpeta `videos/<la del reel>/`
con `kind: long` y `reel: <la carpeta del reel>` en el guion; `make longnew REEL=...` la empieza y
`make check` exige que dure de 10 a 12 minutos, que tenga cinco capítulos o más y que su reel sea
uno a demanda. **Subirlo es decisión del usuario, vídeo a vídeo**: se le enseña hecho y se le
pregunta; solo se sube tras un sí explícito a ese vídeo (el "súbelo" del reel es del reel).
**Y nada que suene o parezca hecho por una IA** (el usuario, 2026-11-09: "quiero que le quites todo
el AI slop posible"): ni muletillas ("en un mundo donde", "no es solo X, es Y", "¿El resultado?
Subió", "cabe destacar", "revolucionario", "la respuesta te sorprenderá"), ni relleno para llegar
a los diez minutos, ni diapositivas todas iguales o con adornos que no dicen nada. `make check`
rechaza las más claras en un vídeo largo (`SLOP` en `script.py`); el resto, la skill (paso 3b).
**Los reels diarios, también sin fórmula** (el usuario, 2026-11-09: «quiero que le quites algo de AI
slop, sin cambiar mucho el estilo»): mismo formato, pero sin el «¿Qué está pasando?» del gancho, sin
preguntas de una o dos palabras que se contestan solas, sin muletillas y sin la misma pregunta final
cada día; `make reelcheck` rechaza las más claras (`DAILY_SLOP` en `reels.py`) antes de pagar la voz.

**Y los diarios cuentan una historia, con gráficas de datos reales** (el usuario, 2026-12-02:
«Quiero que cuenten una historia y que mejoren mucho las gráficas y cómo muestran las cosas. Que
sean interesantes y no solo una recopilación de noticias y datos»): un solo hilo por reel en seis a
ocho escenas (de dónde viene, qué ha pasado, por qué, qué pesa en contra, qué queda abierto), lo
demás al pie; las series se leen con `make reeldata` (Yahoo Finance: barras de 5 minutos y un año
de cierres, en `data/series.js`, con los hechos que dan sentido a la cifra) y se dibujan con
`theme/reel-charts.js` (la línea de la sesión que avanza con la voz, la racha, las barras, el mapa
de sectores, la cadena de causa y efecto). `make reelcheck` rechaza más de ocho escenas o menos de
tres gráficas. El modelo: `examples/2026-12-01-close/`. Siguen en HTML.

**Los reels a demanda y sus vídeos largos se dibujan con Remotion** (el usuario, 2026-11-09:
«usar remotion para los videos»; todo en [docs/remotion.md](docs/remotion.md)): cada escena es
un componente de React (`slides/<escena>.tsx`) con el kit de Market Hub (`remotion/src/kit/`: los
tres aspectos, los fondos, las piezas que entran con la voz y las tres marcas de confirmado, prensa
e hipótesis), y Remotion dibuja y monta la película en este ordenador. El guion, la voz, los
tiempos de cada palabra y las comprobaciones siguen en Python, y `make reel` y `make render` eligen
solos el motor. Gratis por su licencia (hasta tres personas); nada de Remotion Lambda ni otro
servicio de pago sin preguntar. **Los reels diarios del mercado (apertura, cierre, semana y futuros) se quedan siempre en HTML**
(el usuario, 2026-11-09: «para los vídeos programados no quiero usar remotion»), y Lee el gráfico
también, hasta que su gráfico de velas esté en el kit. Los Aprende y A fondo programados desde el
2026-11-12 sí van con Remotion, porque el usuario pidió para ellos el estilo del de CoreWeave.

Cada tema del canal en inglés (las series como Money 101) da **dos piezas**: un vídeo horizontal de 4 a 6 minutos y un Short vertical de 30
segundos a 1 minuto, que es un recorte del vídeo (algunas de sus escenas, con las mismas palabras
y la misma voz, dibujadas de nuevo en vertical). El canal es **en inglés**.

Reglas que no se negocian:
- **Todo lo que piensa se hace en la sesión de Claude Code**, con la cuota del usuario: estudiar
  la idea, escribir el guion, dibujar las diapositivas. El código del repo no llama a ningún
  modelo de lenguaje; solo hace lo que debe salir igual cada vez (comprobar, dibujar los
  fotogramas, poner la voz, montar).
- **Explicar y opinar sí, aconsejar no.** Un vídeo puede defender una tesis o criticar una
  decisión de una empresa. No le dice a quien lo ve qué hacer con su dinero: nada de comprar,
  vender o mantener, precios objetivo, predicciones de precio ni carteras recomendadas.
  `make check` para los casos más claros; el resto es criterio de quien escribe.
- **Los hechos son de las fuentes.** Toda cifra, fecha y cita sale de una fuente que está en el
  brief con su dirección y que el vídeo lista en su descripción. No se inventan datos, citas ni
  fuentes, y no se escribe de memoria sobre lo que pasó: se comprueba.
- **Nada de material ajeno.** Ni textos copiados, ni imágenes, música o vídeo de terceros, ni
  caras de personas reales. **Los logotipos de empresas sí, cuando hace falta** (decisión del
  usuario, 2026-11-02, para todos los vídeos y reels): cuando una escena nombra a una empresa, su
  logotipo, siempre desde `theme/logos/` (Simple Icons, CC0, o dibujado aquí; ver
  `theme/logos/SOURCES.md`), nunca cargado de la red. Cada diapositiva y cada miniatura se dibujan aquí, como
  código (HTML o SVG, o React con Remotion), y se convierten en imagen con el Chrome de esta máquina. No se usa ningún
  servicio ni modelo de generación de imágenes.
- **El presentador es un dibujo hecho aquí** (`theme/presenter.js`): medio cuerpo, con manos, que
  mueve la boca con la voz y gesticula (saluda, explica, señala, cuenta con los dedos). No es la
  cara de nadie. Sale en todas las escenas: grande en las suyas (abrir, cerrar y las que
  presenta él) y como una cara en un círculo, en la esquina, en las demás. El usuario quería un avatar hiperrealista y lo descartó por el coste
  (2026-10-06): no se sustituye por un avatar realista, por un servicio de avatares ni por vídeo
  de una persona real sin que él lo decida.
- **Publicar es decisión del usuario, vídeo a vídeo, y la da al pedirlo.** Desde el 2026-10-07
  quiere que un vídeo se suba a YouTube al terminar de hacerlo *cuando él lo pida*: "haz el
  vídeo de X y súbelo" vale para ese vídeo y para nada más. Sin esas palabras no se sube nada:
  aprobar un brief o un guion, o pedir solo el vídeo, no es pedir la publicación. Se sube con
  `make upload` (la API de YouTube; `make auth` la deja lista, una vez, y lo lanza él), con la
  visibilidad que él diga y, si no dice ninguna, en público (`[youtube] privacy` en
  `channel.toml`; decisión suya, 2026-10-07). Desde el 2026-11-09 la API sube en público (Google
  cerró la auditoría el 2026-10-30 diciendo que no hacía falta; el primer vídeo largo salió así);
  `make upload` dice la visibilidad que dio YouTube. El permiso de `make auth` caduca a los 7 días
  mientras la app de Google esté en «Prueba» (`docs/youtube-audit.md`). A mano
  sigue pudiéndose: `make kit` deja el texto que pegar en YouTube Studio y `make published`
  apunta la dirección. **Instagram** (cuenta `the_market_hub_app`, desde el 2026-10-08) va igual:
  el Short se publica como reel con `make instagram`, solo cuando él lo pida para ese vídeo.
  **"Súbelo" vale para los dos** (decisión suya, 2026-10-13): pedir que un vídeo se suba es pedir
  YouTube y, después, el reel en Instagram; si nombra solo uno ("súbelo a YouTube"), va solo ese.
  El reel sale cuando el vídeo ya está en público en YouTube, porque su pie lleva esa dirección:
  si YouTube lo dejó en privado, el reel espera y se le dice. Un
  story (`make story`, una imagen dibujada aquí en `stories/`) se publica igual: solo el que él pida. El
  token de Instagram lo genera y lo guarda él en `.secrets/`; no se le pide en el chat.
- **No se gasta sin preguntar.** Los servicios de pago decididos son la voz (abajo), ElevenLabs para
  la voz de los reels diarios (decisión del usuario, 2026-11-02) y de los vídeos largos de los
  reels a demanda (2026-11-09) y la API de
  X para publicar (arriba: los posts que pide el usuario y los cinco diarios sin enlace). Cualquier
  otro (imágenes, música, otra voz) no se usa sin que el usuario lo decida antes.
- **Nada de trading** ni conectores de broker, como en el resto del workspace.
- **Nada programado y nada en GitHub Actions.** Todo se lanza a mano, con una skill o desde el
  `Makefile`. Tampoco se programa la publicación en YouTube. Las únicas excepciones son `autopost`
  (arriba), que el usuario pidió el 2026-10-21, `daily-reel`, el 2026-11-02, y `scheduled-reel`
  (Aprende, Lee el gráfico y A fondo), el 2026-11-12: tareas programadas y rutinas de Claude, no un
  servicio propio ni un cron.
- **Claves solo en `.secrets/`, en `.env`, en el entorno o en Secret Manager.** Nunca en el repo,
  en logs ni en commits. Las de la API de X están también en Secret Manager
  (`market-hub-x-api-keys`, proyecto `arctic-robot-474306-g3`): en otro equipo, `make xkeys` las
  deja en `.secrets/x-api.json` (README, "X"). Nunca se le pide al usuario una contraseña, un token o un código: `make auth` lo
  lanza él y se identifica en su navegador.
- **Un vídeo publicado no cambia de carpeta.** El slug (el nombre de la carpeta sin la fecha) no
  se toca. Una corrección se dice en la descripción del vídeo.

## El formato y las series

El canal se dirige a **gente joven, no a niños**, y a un **público general**, no solo de EE. UU.
(decisiones del usuario, 2026-10-06): titulares
grandes y cortos, escenas breves, cada cosa en pantalla cuando la voz la nombra, y un tono
directo que no trata al espectador de tonto. Nada de emojis, de jerga forzada ni de prisa sin
motivo.

**Colorido y didáctico, y sin poner el foco en el dinero como tal** (el usuario, al ver el
primer episodio en negro, con un solo color y contado todo en dólares, 2026-10-06):

- *Colorido*: fondos de color saturado que cambian con cada parte del vídeo (los tonos de
  `theme/slide.css`: `tone-ocean`, `tone-plum`, `tone-forest`, `tone-ember`, y el índigo si no se
  dice nada) y una paleta viva para lo que se dibuja. No se vuelve al negro con un solo color.
- *Didáctico*: la idea se enseña primero con algo que se ve y que cualquiera conoce (un
  nenúfar que se duplica en un estanque, una pila de bloques, una bola de nieve), dibujado y
  en movimiento; una pregunta que el espectador intenta contestar antes de oír la respuesta;
  una cosa por escena; y un repaso al final.
- *El dinero es la aplicación, no el hilo*: las cifras en dólares llegan cuando la idea ya se ha
  entendido, y ocupan una parte del vídeo, no todo. Un vídeo que es una ristra de cantidades
  no es el formato.

El contenido va **por temáticas**: cada serie (`[series.*]` en `channel.toml`) es un tema, una
lista de reproducción de YouTube y un color en todas las diapositivas de sus vídeos. Un guion
dice su serie con `series:` y su número con `episode:`. La primera es **Money 101**, de enseñar
finanzas personales. En una serie de enseñar la regla de no aconsejar pesa todavía más: se
explica cómo funciona algo (el interés compuesto, la inflación, una deuda) y qué cambia según
lo que se haga, no qué debe hacer quien lo ve.

**Todos los vídeos abren y cierran igual** (decisión del usuario, 2026-10-06): una intro y un
cierre comunes al canal, dibujados una vez en `channel/intro.html` y `channel/outro.html` y
dichos una vez (`[intro]` y `[outro]` en `channel.toml`; su voz, en `channel/voice/`, sí está en
git para que suene igual en todos). El montaje los pone solo, al principio y al final de cada
vídeo; el Short y los tráileres no los llevan. Toman el color y el nombre de la serie del
vídeo. El cierre dura lo que pide la pantalla final de YouTube y deja sitio para el vídeo
siguiente y el botón de suscribirse. Un guion no escribe su propia intro ni su despedida, y un
cambio en la intro o el cierre cambia todos los vídeos que se monten después.

`kind: trailer` es un vídeo que presenta el canal o una serie: dura lo que dice `[trailer]` y,
al no llevar cifras, no necesita fuentes.

## Una demo de la app no es un vídeo del canal

Una demo de Market Hub (para enseñar el producto o guiar a quien lo va a probar) **no usa este
formato**: ni presentador, ni diapositivas, ni inglés. Es una **grabación de pantalla de la propia
app, narrada en español**, como alguien que comparte su pantalla, sin cortes: primero lo público
y después My Hub. Lo decidió el usuario el 2026-10-08, al rechazar una primera demo hecha con
diapositivas y el presentador ("no quiero que salga el monigote… que solo se vea la app").

La que hay está en `videos/2026-10-08-my-hub-demo/` y es el ejemplo a seguir: `guion.md` (lo que
dice la voz, tramo a tramo), `record.py` (lo que hace la pantalla en cada tramo: un Chrome de
verdad con su puntero, grabado por tomas que se unen donde cambia la página) y `capture/seed.py`
(las cuentas de demostración). Lo público se graba de la web desplegada; lo que pide sesión, de un
portal en este equipo con el mismo código, **una cuenta de demostración (nunca la de una persona)
y sin claves de modelos**, para no gastar. No pasa por `make check` ni por `make render`, y no se
sube al canal: la comparte el usuario a mano.

## La voz

**Los reels diarios hablan con ElevenLabs** (`[reel]` en `channel.toml`; decisión del usuario el
2026-11-02, tras oír la voz de Google en el primer reel: "no me gusta nada la voz… la entonación y
todo es horrible"). La voz es **Dani** ("Energetic Spanish YouTuber"), que eligió de oído entre
ocho muestras. **Todos los reels hablan con el modelo `eleven_v4`** (el usuario, 2026-11-03: "en el
futuro para estos reels y para todos uses el modelo de v4 de elevenlabs"): el `model` de `[reel]` y
de cada `[reel.voices.*]`; una voz nueva de reels también va en v4. Antes eran
`eleven_multilingual_v2` (y `eleven_v3` la de reflexión). v4 acepta lo que usa el código: el texto
de alrededor (`previous_text`/`next_text`), la velocidad y la llamada con los tiempos de cada letra
(probado el 2026-11-03). La clave es la de su cuenta de ElevenLabs
(`ELEVENLABS_API_KEY` en Secret Manager de `llamazo-prod`), en `.secrets/elevenlabs-key.txt`. Un
reel son unos 1.600 caracteres. Lo de abajo vale para los vídeos de YouTube.

La narración de los vídeos la dice **Google Cloud Text-to-Speech** (decisión del usuario, 2026-10-06), con una
voz Chirp 3 HD (`[voice]` en `channel.toml`), la sesión de `gcloud` del usuario y su proyecto.
`make voice` genera un archivo por escena en `videos/<vídeo>/voice/` y solo vuelve a decir las
escenas cuyas palabras, o la voz, han cambiado. Se genera dentro de `make-video`, sin preguntar
cada vez (decisión del usuario). Se cobra por carácter pasado un tramo gratuito
mensual (1 millón de caracteres al mes en estas voces, según la página de precios de Google el
2026-10-06; un vídeo son unos 5.000): por eso la voz se genera con el guion ya cerrado, y
`make voice DRY=1` dice antes cuántos caracteres mandaría. No se cambia a una voz o a un servicio
más caro sin preguntar. Un archivo que el usuario deje a mano en `voice/` se respeta. Sin voz, el
montaje deja la escena en silencio el tiempo que tardarían en decirse sus palabras.

## Convenciones

- Hablar con el usuario en español. Guiones y textos en pantalla, en el idioma del canal
  (`channel.toml`; hoy, inglés), salvo los reels y los vídeos largos de los reels, que van en
  español (`[reel]`, `[long]`). Código y comentarios, en inglés.
- Python 3.12 con `uv`. `make test` para los tests; `make check` antes de publicar, siempre.
- Cada cambio en una regla de `make check` o en el montaje lleva su test en `tests/`.
- Al terminar una tarea relevante, actualizar "Dónde estamos" en `docs/HANDOFF.md`.
