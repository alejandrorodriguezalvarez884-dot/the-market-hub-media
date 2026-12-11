---
name: nico-reel
description: An episode of "Nico y la caída", the daily series of Market Hub's Instagram account, in Spanish, that took the open reel's slot on 2026-12-11 - Nico knows nothing about the stock market, has heard it fell a lot, AI above all, and wants to make the most of it with his savings (he earns 2,000 euros a month and saves about 1,000); every weekday he takes one decision, voted A or B in the comments. Count yesterday's vote, write down what won, tell what happened and what he learns, ask today's decision, make the film and publish it. Use it for the scheduled run at the open of Wall Street, and when the user asks for an episode ("haz el capítulo de Nico de hoy").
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
  month** and saves **about 1,000**. He started on 2026-12-11 with December's 1,000. On the first
  day Wall Street trades each month, that month's saving comes in: about 1,000, more or less by
  what his month was like (the car, a wedding, a quiet month), with its reason said in a line;
  between 400 and 1,300. Write it in `state.json` (`put_in` and `cash` go up).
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
  comments**, two answers, A and B: buy this or that, sell or hold on, swap one thing for another,
  take the gain or let it run. **The most voted is done at the price of the open of the day it was
  asked**: Wall Street opens at 15:30 in Madrid, the episode goes up half an hour later, and the
  next episode counts the vote, writes the trade at that open (the first 5-minute bar of that
  session in `make reeldata`, Yahoo Finance) and tells how it has gone since. So every episode has
  a result to show: what the last trade is worth now. That he trades daily is his way, told as it
  goes, costs included when a source gives them; the narrator neither praises nor mocks it.
- **The narrator describes and explains; Nico is the one with opinions.** What Nico believes is
  said as his ("Nico cree que es una oferta") and then put next to a fact. The narrator never says
  what anybody should do with their money, never predicts, never gives a target. Neither answer is
  presented as the right one, and what happens after is told as it is: when Nico loses, he loses.
- **He learns one thing an episode**, the concept today's facts bring up (why -50 % needs +100 %,
  what a fund is, what concentration does, what results day is, what a limit order is...). It is
  the "Lo que Nico aún no sabe" scene. Write it in `state.json` so it is not taught twice.
- **Every figure from a source read in this run**, with its time; the made-up part is only Nico
  and his money, and the film and the caption say so.

## 1. Before anything

```bash
git status --short
git pull --ff-only
uv sync
```

- **Does Wall Street trade today?** A weekday that is not a NYSE holiday
  (https://www.nyse.com/markets/hours-calendars). If not, make nothing and say so.
- **Is it done already?** Read `series/nico/state.json`: its last episode. If its folder has
  `instagram.json` and its date is today, stop. If the folder exists without `instagram.json`, a run
  stopped half way: take it up where it is. Today's episode is day `last + 1`.
- **Times**: work out the gap between Madrid and New York today; never assume it.

## 2. Yesterday's vote, and what Nico does

```bash
make reelvotes REEL=<the last episode's folder>
```

It reads the comments of that reel (it only reads) and prints the count: one vote an account, its
latest comment that clearly says A or B, and the comments it did not count. Read those: a comment
that plainly votes in other words ("la primera", "todo a Nvidia") counts, by your judgement; say
in the report how many you added. Never reply, like or message anyone.

- **A winner**: it is done at the open of the day the question was asked (above). Read that price (step 3) and write the trade in
  `state.json`: what, how many units (fractions are fine, four decimals), at what price in
  dollars, at what euro-dollar rate (`EURUSD=X` on Yahoo Finance, read now), read at what time.
  No fees. `cash` and `positions` change; nothing else does.
- **A tie, or no votes**: Nico does not trade that day, and the episode says so plainly ("empate: Nico no toca nada"). The same question may be asked again once; never invent a result.
- Write the count in the last episode's `votes` (the numbers, no names) and what was done in `done`.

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

1. **`01-hook`**: what you voted and what Nico did, or how his portfolio woke up. Something on
   screen from frame 0 that reads without sound: the result of the vote, or the scoreboard moving.
2. **What happened** to what he holds, and why, with the cause from its source.
3. **The chart**: real data, drawn as the voice says it.
4. **Lo que Nico aún no sabe**: today's concept, in one picture.
5. **The trade**: "Opción A: ... Opción B: ...". Two things a real beginner would weigh today,
   each with the fact behind it, neither favoured. Say them so each can be done tomorrow
   in one trade (or none: "esperar" is an answer).
6. **The vote**: "Comenta A o B", that the most voted is what Nico does today, at the price of the open, and when the next episode tells it ("mañana", "el lunes").

Spanish from Spain, spoken, short sentences, numbers as they are said. No stock phrases, no
questions that answer themselves (`daily-reel`, step 3, "No AI slop"). Say "Opción A" and "Opción
B" in full: the slides wait for those words.

## 5. The slides

Remotion, `slides/<scene>.tsx`, with the series' own look: `remotion/src/series/nico/nico.tsx` and
`nico.css` (read both first, and copy the scenes of `reels/2026-12-11-nico-dia-1/`):

- `Frame day={n} purse={{ worth: "1.043 €", note: "+4,3 %", tone: "g" }}`: the night room, the
  scoreboard, the brand line and **the narration written word by word** at the bottom. Before he
  owns anything the note is "sin invertir".
- `Nico` with his mood (`flat`, `wow`, `happy`, `think`, `doubt`), where he looks, his phone. He is
  in at least four scenes. A new mood or pose is added to `nico.tsx`, for every later episode.
- `In say=...` (things that come in on a word), `Falls` (lines in % from a date, real closes),
  `.phone` with `.news`, `.card`, `.tag`, `.opt` (the two answers, `.b` for the second), `.vote`,
  `Logo`, `Me`.
- Everything between 250 and 1450 px from the top and left of x = 930; the captions own 1300 to
  1440. A source line (`.src`) on every scene with a figure. 
- Company logos only from `theme/logos/`; nothing from the network; no emojis.

## 6. Caption and X

`caption.txt`: `NICO Y LA CAÍDA · DÍA <n>`; two lines of what happened; the figures with `▲`, `▼`
or `·` and their time; the decision with its two answers ("Comenta A o B"); when the next episode
is; `Fuentes:`; then, each on its own line, `Nico y su cuñado son personajes de ficción.` (whoever is in the episode) and
the notice of `channel.toml` (`[reel] disclaimer`); `themarkethub.app`; three to five hashtags.
`x.txt`: two or three posts, as `daily-reel` step 5b says (no link, no domain).

## 7. Make it, look at it, publish it, keep it

```bash
make reelcheck REEL=<folder>
make film PIECE=reels/<folder> STILLS=1     # look at every still before paying for the voice
make reel REEL=<folder>                     # the voice (about 950 characters of ElevenLabs) and the film
make reelcheck REEL=<folder>
make reelpost REEL=<folder>
git add reels/<folder> series/nico/state.json
git commit -m "Nico y la caída, day <n>: <what he did and what is asked>"
git push
```

In the cloud the film takes about ten minutes: run `make reel` in the background with a long
timeout and wait for it. Look at every `build/short-frames/<scene>.png`: nothing cut, nothing over
another thing, the figures right, the scoreboard the same in every scene. Add today's episode to
`state.json` (its day, date, folder, what it told, what Nico learned, the decision with what each
answer does) before the commit.

It goes up as soon as it is made (about 16:05), unless another reel went up less than two hours
ago: then wait. If Instagram refuses, do not try again: commit, push and say what it answered.

Report in a few lines, in Spanish: the reel's address, its length, the vote's count and what Nico
did, the portfolio, today's question, and anything you decided or could not check.

## Never

- An order, a broker, a connector, or real money: the portfolio is a file. And never a word on
  screen about it being paper or pretend money.
- The narrator advising, predicting or favouring an answer; a result of the vote that the comments
  do not give; a commenter's name on screen or in the repo.
- Two episodes on one day, or one on a day Wall Street is shut.
- Replying to, liking, following or messaging anyone; publishing through the browser.
