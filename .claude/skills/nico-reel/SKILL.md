---
name: nico-reel
description: An episode of "Nico y la caída", the daily series of Market Hub's Instagram account, in Spanish, that took the open reel's slot on 2026-12-11 - Nico knows nothing about the stock market, has heard it fell a lot, AI above all, and wants to make the most of it with his savings (he earns 2,000 euros a month and saves about 1,000); every weekday he takes one decision, voted A to D in the comments. Count yesterday's vote, write down what won, tell what happened and what he learns, ask today's decision, make the film and publish it with a poll under its caption (Instagram's API with Facebook Login). Use it for the scheduled run at the open of Wall Street, and when the user asks for an episode ("haz el capítulo de Nico de hoy").
---

# An episode of "Nico y la caída"

The owner, 2026-12-11, after seeing a serial animated reel ("Día 1 de 31", a character, a
scoreboard, the audience votes A or B for the next day): *"Quiero una serie que no tenga fecha
límite y que sea una persona que no sabe nada pero que se ha enterado de que la bolsa ha caído
mucho y que la IA en concreto y quiere aprovechar eso. Cada día una decisión con una encuesta en
los comentarios. Quiero que ocupe el rol del reel de la apertura. Y que a partir de ahora solo haya
reel de cierre y que sea de todo el día."*

So the open reel is gone and this series goes up in its place, every day Wall Street trades, at
about 16:00 in Madrid. Usually nobody is watching (a cloud routine started this session): decide,
do, and say what you decided. Everything in `CLAUDE.md` holds. Work from the root of
`the-market-hub-media`.

## What the series is

- **Nico** is a drawn character of ours (nobody's face): he knows nothing about the stock market,
  he heard that Wall Street fell and that AI stocks fell most, and he wants to make the most of it.
- **His money is an everyday person's** (the owner, 2026-12-11: "dale más realismo. Nico ahorra
  1000€ al mes y gana 2000€. Aunque lo que ahorra puede ir variando"): he earns **2,000 euros a
  month** and saves **about 1,000**. He started on 2026-12-11 with December's 1,000. What comes in after that is the 100 euros a day, below.
- **Nothing is said about the money not being real** (the owner, 2026-12-11: "No pongas lo del
  dinero de papel. Quiero que sea más mundano"): no "en papel", "de mentira", "ficticia" or
  "simulada" on screen or in the narration. Nico is a character, like any in a series, and the
  caption says so in one line. For us it stays what it is: a file, `series/nico/state.json`.
  Nothing is ever bought anywhere; no broker, no order, no connector.
- **Funny, and about ordinary life** (the owner, 2026-12-11: "Quiero que sea más mundano. Hazlo
  más gracioso"). The humour comes from Nico's life and his logic: his brother-in-law, who is sure
  of everything and told him Nvidia was at half price; the three air fryers he bought in the
  sales; the family chat, the rent, the office. One joke a scene at most, said dry, never at the
  viewer's expense and never instead of the fact: the figure that follows is exact. The cast and
  the running jokes are in `state.json` (`cast`); a new one is added there, so it can come back.
- **No end date.** The scoreboard says the day ("Día 7") and what the portfolio is worth; never
  "de 30".
- **Nico is a day trader, and trades every day** (the owner, 2026-12-11: "Para darle más emoción
  Nico es un trader diario y cada día hace movimientos. Hoy se decide lo que compra hoy en la
  apertura"). He decided it himself on day 1. Every episode asks for **one trade, voted in the
  comments**, with **three or four answers, A to D** (the owner, 2026-12-11: "que haya más opciones
  como la etf de semis u otras acciones"): single stocks and funds, the wild one and the calm one.
  **From day 2 on, the last answer is always to hold or to sell everything** ("una que siempre sea
  mantener o vender todo"): "no tocar nada" (today's 100 euros stay in cash) or "venderlo todo",
  whichever the day calls for; day 1 had neither, he owned nothing.
- **Every day Wall Street trades he has 100 euros more to buy with**, from 2026-12-14 (the owner:
  "cada día recibe 100€ para comprar, pueden ir a repartir entre lo que tiene o a otras"): the
  answers say where today's 100 go (more of what he holds, split among it, something new), and
  `put_in` and `cash` go up by 100 each day in `state.json`. The monthly saving of about 1,000 is
  what he started with; it is not added again on top of the daily 100.
- **Ask for comments, not only letters** ("pedir también en comentarios que comenten"): the vote
  scene invites an idea ("¿otra idea? escríbela"). A sensible idea read in the comments may be one
  of the next day's answers, said as "lo pedisteis en comentarios", never with a name. **The most voted is done at the price of the open of the day it was
  asked**: Wall Street opens at 15:30 in Madrid, the episode goes up half an hour later, and the
  next episode counts the vote, writes the trade at that open (the first 5-minute bar of that
  session in `make reeldata`, Yahoo Finance) and tells how it has gone since. So every episode has
  a result to show: what the last trade is worth now. That he trades daily is his way, told as it
  goes, costs included when a source gives them; the narrator neither praises nor mocks it.
- **The narrator describes and explains; Nico is the one with opinions.** What Nico believes is
  said as his ("Nico cree que es una oferta") and then put next to a fact. The narrator never says
  what anybody should do with their money, never predicts, never gives a target. Neither answer is
  presented as the right one, and what happens after is told as it is: when Nico loses, he loses.
- **He learns one thing an episode, and it comes from today's news or today's market** (the owner,
  2026-12-11: "que cuentes cosas de Nico que va aprendiendo en función de las noticias o del
  mercado"): the concept the day itself brings up, never one from a list. Results day teaches what
  guidance is; a Fed day, why rates move shares; a day his share falls with good news, what "ya
  estaba en el precio" means; a fund that falls less than its worst share, what a fund is; the euro
  moving, why his dollars are worth less. It is the "Lo que Nico aún no sabe" scene, told through
  what happened to him ("Nico creía que... hoy ha visto que..."). Write it in `state.json`
  (`learned`) so it is not taught twice, and let him use it later: a thing he learned on day 3 is a
  thing he says, half right, on day 9.
- **One story, not loose episodes** (the owner, 2026-12-11: "que los nuevos vídeos sigan el hilo
  conductor y que actualicen sobre cómo va la cartera... que mantengan un toque de humor"). Every
  episode picks up where the last one ended: what was voted, what he bought and at what price, and
  **how his savings are doing** - what they are worth now, against what he has put in, and what
  each thing he holds has done since he bought it and since yesterday. The scoreboard carries it
  in every scene and scene 2 tells it. `state.json` keeps the thread (`thread`): the open ends (what
  he is waiting for, what he said he would do), the running jokes and how far each has gone (the
  brother-in-law and his certainties, the air fryers, the diploma, the cans piling up), and one
  line of where the story stands. Read it before writing; write it again after. A joke comes back
  changed, not repeated: the brother-in-law has a new theory, or goes quiet on a red day.
- **Every figure from a source read in this run**, with its time; the made-up part is only Nico
  and his money, and the film and the caption say so.

## Who publishes, and the poll

**The routine makes the episode and publishes it, with a poll under its caption** (the owner,
2026-12-11, once the poll was seen working: "Ahora quiero que lo automatices ya desde el lunes, ya
que se puede hacer por API"). The poll is Instagram's "caption add-on" (docs/reels.md, "Polls"):
two to four answers, 25 characters each at most, attached when the reel is published and never
after. Only the API with Facebook Login takes it, and the code goes that way by itself when the
reel's folder has a `poll.json`:

```json
{"options": ["Nvidia", "Nebius", "Fondo de chips", "Mantener"]}
```

- Its answers are the episode's answers, in the order A to D, named short (a name, not a sentence).
- **The caption is the poll's question**: the line that asks ("Operación 4: ¿qué hace Nico hoy?
  Vota en la encuesta:") is followed by the answers, one a line, A to D, so the letters of the
  film and the names of the poll can be matched.
- `make reelcheck` refuses a poll that Instagram would refuse. `make reelpost` publishes the reel
  with it and says so if Instagram published the reel without its poll (then say it in the report;
  the vote is the letters in the comments).
- `make reelvotes` counts the poll's votes (Instagram gives each answer's share and the total) and
  adds the letters written in the comments. No names are kept.
- If publishing fails (the Facebook token, Instagram), do not try again: `make reelstage` leaves
  the film in the bucket, unpublished, and the report says what Instagram answered. The owner then
  publishes it in a local session (`make reelpost`) or by hand (`make reelpublished`).
- **Publishing a staged episode from another computer** (done so with day 2, 2026-12-14): its
  `build/` is not in git, so do not run `make reel` again (it pays the voice twice). Bring the film
  the routine left: `gcloud storage cp gs://<bucket>/<the name in staged.json's url>
  reels/<folder>/build/reel.mp4`. Take the cover from the film where the first scene ends (look
  at a few frames: the estimate `render.plan` gives without voice files is off) into
  `build/short-frames/<first scene>.png`. Without `.secrets/facebook-token.txt`, set
  `FACEBOOK_TOKEN_SECRET=projects/arctic-robot-474306-g3/secrets/market-hub-facebook-token`.
  Then `make reelcheck` and `make reelpost` (the reel, its poll, the portal and X). `reelpost`
  does not take the staged copy out of the bucket: `gcloud storage rm` it. Do not run
  `make reelvotes` right after: it writes a 0-vote count into `state.json` and `ledger.md`;
  the next day's routine counts the vote.

## 1. Before anything

```bash
git status --short
git pull --ff-only
uv sync
```

- **Does Wall Street trade today?** A weekday that is not a NYSE holiday
  (https://www.nyse.com/markets/hours-calendars). If not, make nothing and say so.
- **Is it done already?** Read `series/nico/state.json`: its last episode. If its folder has
  `staged.json` or `instagram.json` and its date is today, stop. If the folder exists with neither,
  a run stopped half way: take it up where it is. Today's episode is day `last + 1`.
- **Was the last episode published?** If its folder has `staged.json` and no `instagram.json`, it
  never went up: there was no vote. Publish it now if it is still today's story (`make reelpost`);
  if not, make nothing new and say so in the report.
- **Times**: work out the gap between Madrid and New York today; never assume it.

## 2. Yesterday's vote, and what Nico does

```bash
make reelvotes REEL=<the last episode's folder>
```

It reads that reel's poll and its comments (it only reads) and prints the count, A to D, the poll's votes and the letters written in the comments together: one vote an account, its latest comment that clearly says a letter, and the comments it did not count. Read those: a comment
that plainly votes in other words ("la primera", "todo a Nvidia") counts, by your judgement; say
in the report how many you added. Never reply, like or message anyone.

- **A winner**: it is done at the open of the day the question was asked (above). Read that price (step 3) and write the trade in
  `state.json`: what, how many units (fractions are fine, four decimals), at what price in
  dollars, at what euro-dollar rate (`EURUSD=X` on Yahoo Finance, read now), read at what time.
  No fees. `cash` and `positions` change; nothing else does.
- **A tie, or no votes**: Nico does not trade that day, and the episode says so plainly ("empate: Nico no toca nada"). The same question may be asked again once; never invent a result.
- **The record is the series' ground** (the owner, 2026-12-11: «es esencial eso para decir lo que
  compra… Se tiene que llevar un registro claro de eso»). `make reelvotes` writes the count itself
  in the last episode's `votes` in `state.json` (the poll, the comments and their sum, apart; the
  winner; when it was read; no names) and in `series/nico/ledger.md`, the same record for a person.
  Do not write those numbers by hand. If you add comments by judgement, add them to `comments` and
  `total`, say how many in `votes.added_by_judgement`, and set `winner` again.
- Then write what was done in the last episode's `done`: `{"answer": "<the winning letter>",
  "what": ..., "units": ..., "price_usd": ..., "eurusd": ..., "read_at": ...}`, or
  `"no trade: a tie"` / `"no trade: no votes"`. **Nico does what won and nothing else**: the
  episode never tells a trade the vote did not decide.
- `make reelcheck` refuses today's episode while an earlier one lacks its count or its `done`, or
  when `done.answer` is not the winner; and an episode without its `poll.json`.

What Nico may hold: shares and funds (ETFs) that trade in the US and that Yahoo Finance quotes, and
cash. No leverage, no shorts, no options, no crypto, nothing that cannot be told to a beginner in
one line.

## 3. What happened

```bash
make reelnew MOMENT=nico-dia-<n>
curl -s https://themarkethub.app/api/public/overview -o reels/<folder>/data/overview.json
make reeldata REEL=<folder> SYMBOLS="^GSPC ^NDX <what Nico holds> <what today's answers are about>"
```

The run starts a quarter of an hour after the open (15:45 in Madrid most of the year), so the last
5-minute bar is today's price: that is the price of Nico's trade and of the scoreboard, said with
its time. Ask `make reeldata` for `EURUSD=X` too. Work out what his savings are worth in euros: `cash` plus
units times price, at the rate read now, and how far that is from `put_in`.
Then find **why** the things he holds or looks at moved since the last episode, from sources read
now (the day's market coverage, the company's release or filing, the agency of a figure), as
`daily-reel` step 2 says. A rumour or somebody's price target is not a fact for the reel.

## 4. The script

`script.md`, `kind: reel`, no `voice:` (Dani, the voice of the market updates), every source.
**60 to 85 seconds** (90 at most; `make reelcheck`), six scenes, in this order:

1. **`01-hook`**: what you voted and what Nico bought, at what price. Something on screen from
   frame 0 that reads without sound: the result of the vote (the bars of A to D), or the scoreboard
   moving. With its joke.
2. **How his savings are doing**: what they are worth against what he has put in, each thing he
   holds with what it has done since he bought it and since yesterday, and today's 100 euros
   waiting. Then **what happened** to it and why, with the cause from its source (the news, the
   market).
3. **The chart**: real data, drawn as the voice says it.
4. **Lo que Nico aún no sabe**: what today's news or market teaches him, in one picture.
5. **The trade**: "Opción A: ... Opción B: ... Opción C: ..." (three or four, the last one to hold or sell everything). Things a real beginner would weigh today,
   each with the fact behind it, neither favoured. Say them so each can be done tomorrow
   in one trade (or none: "esperar" is an answer).
6. **The vote**: "Vota en la encuesta" (it is under the caption, not in the comments), an invitation to write another idea, that the most voted is what Nico does today, at the price of the open, and when the next episode tells it ("mañana", "el lunes").

Spanish from Spain, spoken, short sentences, numbers as they are said. No stock phrases, no
questions that answer themselves (`daily-reel`, step 3, "No AI slop"). Say "Opción A", "Opción B" and so on in full: the slides wait for those words.

## 5. The slides

Remotion, `slides/<scene>.tsx`, with the series' own look: `remotion/src/series/nico/nico.tsx` and
`nico.css` (read both first, and copy the scenes of `reels/2026-12-11-nico-dia-1/`):

- **The scene is always the same room** (the owner, 2026-12-11: "que Nico parezca más real. Tipo
  un personaje delante de un ordenador viendo gráficas en una habitación. Ponle detalles como
  bebidas energéticas en la mesa y cosas así raras"): Nico's bedroom at night seen from behind him,
  in his chair with his headphones, in front of **his monitor, where every scene is shown**; his
  face is in a webcam window beside the scoreboard. On the desk and the wall, the life of somebody
  who has decided to be a day trader: energy drinks, an old laptop with candles, cold noodles, a
  lava lamp, a waving cat, a rubber duck, a note that says "comprar pan", a diploma of a two-hour
  trading course, the three air fryers still in their boxes. **It is drawn to look like a real place** (the owner, 2026-12-11: "Quiero que sea mucho más
  realista el entorno"): light that comes from the monitor, the LED strip and the lava lamp, a
  shadow under every object, materials (wood, metal, glass, cloth), far things a little out of
  focus, grain and a dark edge. A new object is drawn the same way (`shade`, `nk-cyl`, `nk-ball` in
  `Frame`), never flat. **The room changes with the story**:
  an odd detail a day is welcome (one more can, a new thing bought in the sales, something his
  brother-in-law left), drawn in `Frame` so it stays in later episodes.
- `Frame day={n} purse={{ worth: "1.043 €", note: "+4,3 %", tone: "g" }} mood="wow" title={...}
  src="..."`: the room, the scoreboard, the webcam (`mood`: `flat`, `wow`, `happy`, `doubt`), the
  headline (two lines at most), and **the narration written word by word** over his chair. The
  scene's content is the children, placed inside the monitor: a box of **850 x 360 px** with its
  corner at the screen's (`left`, `top` from there); `src` is the source line, the monitor's status
  bar. Before he owns anything the note is "sin invertir".
- `In say=...` (things that come in on a word), `Falls` (lines in % from a date, real closes),
  `.chat` with `.who` and `.msg` (a chat window), `.card`, `.tag`, `.opt.xs` (four answers in a grid of 417 x 172, with `.b`, `.c`, `.d`), `.vote`,
  `Logo`, `Me`.
- Nothing of the scene outside the monitor except a sticker that pops over its edge; the captions own 1300 to 1440. A source line (`src`) on every scene with a figure. 
- Company logos only from `theme/logos/`; nothing from the network; no emojis.

## 6. Caption and X

`caption.txt`: `NICO Y LA CAÍDA · DÍA <n>`; two lines of what happened; the figures with `▲`, `▼`
or `·` and their time; the trade with its answers, one a line ("Vota en la encuesta:"), which is the poll's question; when the next episode
is; `Fuentes:`; then, each on its own line, `Nico y su cuñado son personajes de ficción.` (whoever is in the episode) and
the notice of `channel.toml` (`[reel] disclaimer`); `themarkethub.app`; three to five hashtags.
`x.txt`: two or three posts, as `daily-reel` step 5b says (no link, no domain).

## 7. Make it, look at it, publish it, keep it

```bash
make reelcheck REEL=<folder>
make film PIECE=reels/<folder> STILLS=1     # look at every still before paying for the voice
make reel REEL=<folder>                     # the voice (about 950 characters of ElevenLabs) and the film
make reelcheck REEL=<folder>
make reelpost REEL=<folder>                 # with poll.json in the folder: the reel and its poll
git add reels/<folder> reels/<the last episode's folder>/votes.json series/nico
git commit -m "Nico y la caída, day <n>: <what he did and what is asked>"
git push
```

In the cloud the film takes ten minutes or more (the room has blurs and gradients in every frame): run `make reel` in the background with a long
timeout and wait for it. Look at every `build/short-frames/<scene>.png`: nothing cut, nothing over
another thing, the figures right, the scoreboard the same in every scene. Add today's episode to `state.json` (its day, date, folder, what it told, what Nico learned, the decision with what each answer does) and rewrite `thread` before the commit.

It goes up as soon as it is made (about 16:05), unless another reel went up less than two hours ago: then wait. If Instagram refuses, do not try again: `make reelstage`, commit, push and say what it answered.

Report in a few lines, in Spanish, the reel's address and whether its poll went up with it, its length, the vote's count and what Nico
did, the portfolio, today's question, and anything you decided or could not check.

## Never

- An order, a broker, a connector, or real money: the portfolio is a file. And never a word on
  screen about it being paper or pretend money.
- The narrator advising, predicting or favouring an answer; a result of the vote that the comments
  do not give; a commenter's name on screen or in the repo.
- Two episodes on one day, or one on a day Wall Street is shut.
- Replying to, liking, following or messaging anyone; publishing through the browser.
