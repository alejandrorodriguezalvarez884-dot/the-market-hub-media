"""The series a daily reel's charts draw (series.py, `make reeldata`): what is kept for the slides,
and the facts worked out from it; and what make reelcheck asks of a daily reel so that it tells a
story with charts instead of a list with cards (the owner, 2026-12-02)."""

from datetime import datetime, timezone

from marketmedia import reels, series
from marketmedia import script as scripts

OFFSET = -18000   # New York in winter


def _stamp(day: str, hour: int, minute: int = 0) -> int:
    """A moment of ``day`` in New York's winter time, as Yahoo stamps it."""
    y, m, d = map(int, day.split("-"))
    return int(datetime(y, m, d, hour, minute, tzinfo=timezone.utc).timestamp()) - OFFSET


def _answer(stamps: list[int], prices: list[float | None]) -> dict:
    return {"chart": {"result": [{"meta": {"symbol": "TEST", "longName": "Test Corp", "currency": "USD", "gmtoffset": OFFSET,
                                           "regularMarketPrice": prices[-1]},
                                  "timestamp": stamps, "indicators": {"quote": [{"close": prices}]}}]}}


DAYS = ["2026-11-23", "2026-11-24", "2026-11-25", "2026-11-27", "2026-11-30", "2026-12-01"]
CLOSES = [100.0, 96.0, 97.0, 98.5, 99.0, 102.0]
DAILY = _answer([_stamp(day, 9, 30) for day in DAYS], CLOSES)
INTRADAY = _answer([_stamp("2026-12-01", 9, 30), _stamp("2026-12-01", 10, 0), _stamp("2026-12-01", 12, 0), _stamp("2026-12-01", 15, 55)],
                   [100.0, 103.0, None, 101.5])


def test_the_slides_get_the_closes_by_day_and_the_bars_that_have_a_price():
    given = series.series("TEST", INTRADAY, DAILY, "2026-12-01T21:10:00Z")
    assert given["name"] == "Test Corp" and given["offset"] == OFFSET
    assert given["daily"] == [[day, close] for day, close in zip(DAYS, CLOSES)]
    assert [price for _, price in given["intraday"]] == [100.0, 103.0, 101.5]   # the bar with no price is left out


def test_the_facts_say_the_run_the_last_larger_move_and_the_hours_of_spain():
    given = series.series("TEST", INTRADAY, DAILY, "2026-12-01T21:10:00Z")
    facts = series.facts(given)
    assert facts["day"] == "2026-12-01" and facts["change_pct"] == 3.03
    assert facts["streak_days"] == 4                      # up on the 25th, the 27th, the 30th and today
    assert facts["largest_move_since"].startswith("more than a year")   # no day in the series rose as much
    assert facts["year_low"]["day"] == "2026-11-24" and facts["year_low"]["from_it_pct"] == 6.25
    assert facts["session"]["from"] == "15:30"            # 9:30 in New York, six hours on in Madrid
    assert facts["session"]["high"] == {"at": "16:00", "price": 103.0, "pct": 4.04}


def test_a_fall_counts_its_days_down_and_finds_the_last_fall_as_large():
    given = series.series("TEST", INTRADAY, _answer([_stamp(day, 9, 30) for day in DAYS], [100.0, 90.0, 95.0, 94.0, 93.0, 90.0]), "x")
    facts = series.facts(given)
    assert facts["streak_days"] == -3
    assert facts["largest_move_since"] == "2026-11-24"   # the 10 % fall


def test_the_facts_of_an_earlier_session_stop_at_that_day():
    given = series.series("TEST", INTRADAY, DAILY, "x")
    facts = series.facts(given, "2026-11-30")
    assert facts["day"] == "2026-11-30" and facts["close"] == 99.0 and "session" not in facts


def test_every_symbol_is_kept_in_one_file_beside_the_ones_already_there(tmp_path):
    series.keep(tmp_path, ["TEST"], {"TEST": (INTRADAY, DAILY)})
    other = _answer([_stamp(day, 9, 30) for day in DAYS], CLOSES)
    other["chart"]["result"][0]["meta"]["symbol"] = "OTHER"
    series.keep(tmp_path, ["OTHER"], {"OTHER": (INTRADAY, other)})
    text = (tmp_path / "data" / "series.js").read_text(encoding="utf-8")
    assert 'window.SERIES["TEST"] = ' in text and 'window.SERIES["OTHER"] = ' in text
    assert set(series.filed(tmp_path)) == {"TEST", "OTHER"}


# --- What make reelcheck asks of a daily reel's story ---------------------------------------------

HEAD = """---
title: Los chips rebotan
description: El cierre del martes.
kind: reel
sources:
  - Yahoo Finance | https://finance.yahoo.com/quote/%5ENDX/
---
"""


def _script(tmp_path, scenes: int):
    body = "".join(f"\n## {n:02d}-scene\n\nEl Nasdaq sube un uno por ciento.\n" for n in range(1, scenes + 1))
    file = tmp_path / "script.md"
    file.write_text(HEAD + body, encoding="utf-8")
    return scripts.load(file)


def test_a_daily_reel_of_more_than_eight_scenes_is_a_list(tmp_path):
    assert any("scenes" in p for p in reels.told_as_a_list(_script(tmp_path, 9), charts=4))
    assert not reels.told_as_a_list(_script(tmp_path, 8), charts=4)


def test_a_daily_reel_draws_three_charts_of_real_data_or_more(tmp_path):
    assert any("chart" in p for p in reels.told_as_a_list(_script(tmp_path, 7), charts=2))


def test_a_chart_is_a_slide_that_calls_the_charts_of_the_theme():
    assert reels.charted('<script>reelLine("canvas.chart", { series: [] });</script>')
    assert reels.charted('<script> reelTiles("#map", {}) </script>')
    assert not reels.charted('<div class="card"><div class="line">Nasdaq</div></div>')
