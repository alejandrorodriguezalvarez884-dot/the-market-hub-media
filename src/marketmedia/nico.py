"""The record of "Nico y la caída" (skill nico-reel): every episode's vote and what was done with
it, kept in series/nico/state.json and written out for a person in series/nico/ledger.md.

An episode asks a question with two to four answers; the audience votes in the poll under the
reel's caption and by writing a letter in the comments; the next episode does what won. So the
count is the series' ground: the code writes it (`make reelvotes`), no episode is fit to publish
while an earlier one has no count or no deed written down, and the ledger shows both, day by day.
"""

from __future__ import annotations

import json
from pathlib import Path

from .channel import ROOT

LETTERS = "ABCD"
MARK = "-nico-dia-"


def state_file(root: Path | None = None) -> Path:
    return (root or ROOT) / "series" / "nico" / "state.json"


def ledger_file(root: Path | None = None) -> Path:
    return (root or ROOT) / "series" / "nico" / "ledger.md"


def load(root: Path | None = None) -> dict:
    return json.loads(state_file(root).read_text(encoding="utf-8"))


def save(state: dict, root: Path | None = None) -> None:
    state_file(root).write_text(json.dumps(state, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
    ledger_file(root).write_text(ledger(state), encoding="utf-8", newline="\n")


def episode(state: dict, folder: str) -> dict | None:
    return next((e for e in state.get("episodes", []) if e.get("folder") == folder), None)


def record(state: dict, folder: str, count: dict) -> dict:
    """Write an episode's count (what `make reelvotes` read) in its `votes`: the poll's votes, the
    letters written in the comments, their sum and the winner ("" for a tie or no votes). No names."""
    found = episode(state, folder)
    if found is None:
        raise LookupError(f"series/nico/state.json has no episode in {folder}")
    asked = count.get("poll") or {}
    poll = {letter: int(asked.get(letter, 0)) for letter in LETTERS if letter in found.get("decision", {})}
    total = {letter: int(count.get(letter, 0)) for letter in poll}
    found["votes"] = {
        "poll": poll, "comments": {letter: total[letter] - poll[letter] for letter in poll}, "total": total,
        "poll_voters": int(asked.get("total", 0)), "comments_read": int(count.get("comments", 0)),
        "winner": count.get("winner", ""), "read_utc": count.get("read_utc", ""),
    }
    return found


def problems(state: dict, folder: str) -> list[str]:
    """What stops the episode in ``folder`` from being published; empty when nothing does. Every
    episode before it must have its count and what was done with it."""
    found = []
    for told in state.get("episodes", []):
        if told.get("folder") == folder:
            break
        day = told.get("day", "?")
        votes = told.get("votes")
        if not isinstance(votes, dict) or "total" not in votes or "winner" not in votes:
            found.append(f"series/nico/state.json: day {day} has no count of its vote (make reelvotes REEL={told.get('folder')})")
        elif not told.get("done"):
            found.append(f"series/nico/state.json: day {day} has its vote and not what Nico did with it ('done')")
        elif votes["winner"] and isinstance(told["done"], dict) and told["done"].get("answer") not in (votes["winner"], None):
            found.append(f"series/nico/state.json: day {day} was won by {votes['winner']} and 'done' says {told['done'].get('answer')}")
    return found


def _eur(number) -> str:
    return f"{float(number):,.2f} €".replace(",", "@").replace(".", ",").replace("@", ".")


def ledger(state: dict) -> str:
    """The record, for a person: each day's question, its answers with their votes, what won and
    what Nico did."""
    lines = ["# Nico y la caída: registro de votaciones y operaciones", "",
             "Lo escribe el código (`make reelvotes` y `make reelpost`) a partir de `state.json`. No se edita a mano.", ""]
    for told in state.get("episodes", []):
        decision, votes, done = told.get("decision", {}), told.get("votes"), told.get("done")
        lines += [f"## Día {told.get('day')} · {told.get('date')}", "", f"Pregunta: {decision.get('question', '')}",
                  f"Reel: {told.get('published', 'sin publicar')}", "",
                  "| | Respuesta | Qué haría Nico | Encuesta | Comentarios | Total |", "|---|---|---|---|---|---|"]
        for letter in LETTERS:
            if letter not in decision:
                continue
            answer = decision[letter]
            cells = [str(votes[part].get(letter, 0)) for part in ("poll", "comments", "total")] if isinstance(votes, dict) and "total" in votes else ["", "", ""]
            won = " **(gana)**" if isinstance(votes, dict) and votes.get("winner") == letter else ""
            lines.append(f"| {letter} | {answer.get('says', '')}{won} | {answer.get('does', '')} | " + " | ".join(cells) + " |")
        lines.append("")
        if not isinstance(votes, dict) or "total" not in votes:
            lines.append("Votación: aún sin contar.")
        else:
            lines.append(f"Votación leída el {votes.get('read_utc', '')} (UTC): {votes.get('poll_voters', 0)} votos en la encuesta, "
                         f"{votes.get('comments_read', 0)} comentarios leídos. "
                         + (f"Gana {votes['winner']}." if votes.get("winner") else "Sin ganador (empate o sin votos)."))
        if done:
            lines.append("Lo que hizo Nico: " + (json.dumps(done, ensure_ascii=False) if isinstance(done, dict) else str(done)))
        lines.append("")
    lines += ["## Cómo está hoy", "", f"- Puesto de su bolsillo: {_eur(state.get('put_in', 0))}", f"- Sin invertir: {_eur(state.get('cash', 0))}"]
    for held in state.get("positions", []):
        lines.append("- " + json.dumps(held, ensure_ascii=False))
    return "\n".join(lines) + "\n"
