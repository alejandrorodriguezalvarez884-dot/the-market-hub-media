from marketmedia import nico

STATE = {"put_in": 1000.0, "cash": 1000.0, "positions": [], "episodes": [
    {"day": 1, "date": "2026-12-11", "folder": "2026-12-11-nico-dia-1", "votes": None, "done": None,
     "decision": {"question": "¿Qué compra?", "A": {"says": "Nvidia", "does": "buy NVDA"}, "B": {"says": "Nebius", "does": "buy NBIS"}}},
]}
COUNT = {"A": 7, "B": 12, "C": 0, "D": 0, "comments": 5, "winner": "B", "read_utc": "2026-12-14T14:50:00+00:00",
         "poll": {"total": 15, "options": {"A": "Nvidia", "B": "Nebius"}, "A": 5, "B": 10}}


def fresh():
    import copy
    return copy.deepcopy(STATE)


def test_the_count_is_written_with_the_poll_and_the_comments_apart():
    state = fresh()
    votes = nico.record(state, "2026-12-11-nico-dia-1", COUNT)["votes"]
    assert votes["poll"] == {"A": 5, "B": 10} and votes["comments"] == {"A": 2, "B": 2} and votes["total"] == {"A": 7, "B": 12}
    assert votes["winner"] == "B" and votes["poll_voters"] == 15 and votes["comments_read"] == 5


def test_the_next_episode_waits_for_the_count_and_for_what_was_done():
    state = fresh()
    assert nico.problems(state, "2026-12-11-nico-dia-1") == []          # the first has nothing before it
    assert "no count" in nico.problems(state, "2026-12-14-nico-dia-2")[0]
    nico.record(state, "2026-12-11-nico-dia-1", COUNT)
    assert "what Nico did" in nico.problems(state, "2026-12-14-nico-dia-2")[0]
    state["episodes"][0]["done"] = {"answer": "A", "bought": "NVDA"}
    assert "won by B" in nico.problems(state, "2026-12-14-nico-dia-2")[0]
    state["episodes"][0]["done"] = {"answer": "B", "bought": "NBIS"}
    assert nico.problems(state, "2026-12-14-nico-dia-2") == []


def test_the_ledger_shows_each_answer_with_its_votes_and_the_winner():
    state = fresh()
    assert "aún sin contar" in nico.ledger(state)
    nico.record(state, "2026-12-11-nico-dia-1", COUNT)
    text = nico.ledger(state)
    assert "| B | Nebius **(gana)** | buy NBIS | 10 | 2 | 12 |" in text
    assert "15 votos en la encuesta" in text and "Gana B." in text
