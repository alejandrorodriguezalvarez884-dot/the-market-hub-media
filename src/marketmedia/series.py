"""The price series a daily reel draws its charts from, read from Yahoo Finance.

A daily reel tells the day with charts of real data (theme/reel-charts.js; skill daily-reel). For
each symbol two series are read here, once, and kept in the reel's data/ folder as the slides read
them, in one file:

    data/series.js      window.SERIES["^GSPC"] = {symbol, name, currency, source, read_at, offset,
                                                  intraday: [[epoch, price], ...],   5-minute bars of the last sessions
                                                  daily: [["2026-12-01", close], ...]}   a year of daily closes

A slide loads it with ``<script src="../data/series.js"></script>`` before theme/reel-charts.js.
Only the closes are kept (a line, not candles), so the file stays small: about 12 KB a symbol.

``facts`` works out from the same series what gives a figure its meaning, so the story does not
have to guess it: how many days in a row it has gone the same way, the largest move since when, how
far from its high of the year, and at what time of the day (in Spain) it made its high and its low.
Nothing here picks the story: that is thought in the session.
"""

from __future__ import annotations

import json
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

CHART = "https://query1.finance.yahoo.com/v8/finance/chart/{symbol}?{query}"
PAGE = "https://finance.yahoo.com/quote/{symbol}/"
MADRID = ZoneInfo("Europe/Madrid")
HEAD = "// Read from Yahoo Finance by `make reeldata` (src/marketmedia/series.py). Do not edit by hand.\n"


def url(symbol: str, span: str, interval: str) -> str:
    query = urllib.parse.urlencode({"range": span, "interval": interval, "includePrePost": "false"})
    return CHART.format(symbol=urllib.parse.quote(symbol), query=query)


def read(symbol: str, span: str, interval: str) -> dict:
    """Yahoo's answer, as it comes."""
    request = urllib.request.Request(url(symbol, span, interval), headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request, timeout=60) as response:
        return json.load(response)


def _result(answer: dict) -> dict:
    result = (answer.get("chart") or {}).get("result") or []
    if not result:
        error = (answer.get("chart") or {}).get("error") or {}
        raise ValueError(f"Yahoo Finance gave no prices: {error.get('description') or 'empty answer'}")
    return result[0]


def closes(answer: dict) -> list[tuple[int, float]]:
    """(epoch, close) of every bar that has a price."""
    found = _result(answer)
    prices = found["indicators"]["quote"][0]["close"]
    return [(int(stamp), float(price)) for stamp, price in zip(found.get("timestamp") or [], prices) if price is not None]


def series(symbol: str, intraday: dict, daily: dict, read_at: str) -> dict:
    """What the slides are given for one symbol."""
    meta = _result(daily).get("meta", {})
    offset = int(meta.get("gmtoffset", 0))
    name = meta.get("symbol", symbol)
    digits = 4 if abs(meta.get("regularMarketPrice") or 100) < 10 else 2
    days: dict[str, float] = {}
    for stamp, price in closes(daily):   # the last bar of a day wins: today's is the price so far
        days[time.strftime("%Y-%m-%d", time.gmtime(stamp + offset))] = round(price, digits)
    return {
        "symbol": name,
        "name": meta.get("longName") or meta.get("shortName") or name,
        "currency": meta.get("currency", ""),
        "source": f"Yahoo Finance, {name} | {PAGE.format(symbol=urllib.parse.quote(name))}",
        "read_at": read_at,
        "offset": offset,   # the exchange's hours from UTC, in seconds: which day a bar belongs to
        "intraday": [[stamp, round(price, digits)] for stamp, price in closes(intraday)],
        "daily": [[day, price] for day, price in sorted(days.items())],
    }


def day_of(stamp: int, offset: int) -> str:
    return time.strftime("%Y-%m-%d", time.gmtime(stamp + offset))


def madrid(stamp: int) -> str:
    """The time in Spain of a bar, as a reel says it: 16:35."""
    return datetime.fromtimestamp(stamp, timezone.utc).astimezone(MADRID).strftime("%H:%M")


def facts(given: dict, day: str | None = None) -> dict:
    """What gives the day's figure its meaning, from the series alone. ``day``: the session told
    (the last one if not said)."""
    daily = [row for row in given["daily"] if not day or row[0] <= day]
    if len(daily) < 2:
        return {}
    day = daily[-1][0]
    moves = [(daily[n][0], daily[n][1] / daily[n - 1][1] - 1) for n in range(1, len(daily))]
    today = moves[-1][1]
    out = {"day": day, "close": daily[-1][1], "previous_close": daily[-2][1], "change_pct": round(today * 100, 2)}
    # Days in a row the same way, today included.
    streak = 0
    for _, move in reversed(moves):
        if move == 0 or (move > 0) != (today > 0):
            break
        streak += 1
    out["streak_days"] = streak if today > 0 else -streak
    # The last day that moved as much or more, the same way: "su mayor subida desde el ...".
    since = next((d for d, move in reversed(moves[:-1]) if (move >= today if today > 0 else move <= today)), None)
    out["largest_move_since"] = since or f"more than a year (the series starts {daily[0][0]})"
    high = max(daily, key=lambda row: row[1])
    low = min(daily, key=lambda row: row[1])
    out["year_high"] = {"day": high[0], "close": high[1], "from_it_pct": round((daily[-1][1] / high[1] - 1) * 100, 2)}
    out["year_low"] = {"day": low[0], "close": low[1], "from_it_pct": round((daily[-1][1] / low[1] - 1) * 100, 2)}
    for label, back in (("week_pct", 5), ("month_pct", 21)):
        if len(daily) > back:
            out[label] = round((daily[-1][1] / daily[-1 - back][1] - 1) * 100, 2)
    first = next((row for row in daily if row[0][:4] == day[:4]), None)
    before = [row for row in daily if row[0][:4] < day[:4]]
    if first and before:
        out["ytd_pct"] = round((daily[-1][1] / before[-1][1] - 1) * 100, 2)
    bars = [(stamp, price) for stamp, price in given["intraday"] if day_of(stamp, given["offset"]) == day]
    if bars:
        top, bottom = max(bars, key=lambda b: b[1]), min(bars, key=lambda b: b[1])
        base = daily[-2][1]
        out["session"] = {
            "bars": len(bars), "from": madrid(bars[0][0]), "to": madrid(bars[-1][0]),
            "open_pct": round((bars[0][1] / base - 1) * 100, 2),
            "high": {"at": madrid(top[0]), "price": top[1], "pct": round((top[1] / base - 1) * 100, 2)},
            "low": {"at": madrid(bottom[0]), "price": bottom[1], "pct": round((bottom[1] / base - 1) * 100, 2)},
        }
    return out


def filed(folder: Path) -> dict:
    """The series already kept in ``folder``/data/series.js, by symbol."""
    file = folder / "data" / "series.js"
    if not file.is_file():
        return {}
    kept = {}
    for line in file.read_text(encoding="utf-8").splitlines():
        if line.startswith("window.SERIES["):
            body = line.split(" = ", 1)[1].rstrip(";")
            given = json.loads(body)
            kept[given["symbol"]] = given
    return kept


def keep(folder: Path, symbols: list[str], answers: dict[str, tuple[dict, dict]] | None = None) -> dict[str, dict]:
    """Read each symbol (or take ``answers``: symbol -> (intraday, daily)) and leave them all in
    ``folder``/data/series.js, beside the ones already there. Returns what was read, by symbol."""
    read_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    kept = filed(folder)
    new = {}
    for symbol in symbols:
        intraday, daily = answers[symbol] if answers else (read(symbol, "5d", "5m"), read(symbol, "1y", "1d"))
        given = series(symbol, intraday, daily, read_at)
        if not given["daily"]:
            raise ValueError(f"Yahoo Finance gave no prices for {symbol}")
        kept[given["symbol"]] = new[given["symbol"]] = given
    data = folder / "data"
    data.mkdir(parents=True, exist_ok=True)
    lines = [HEAD, "window.SERIES = window.SERIES || {};\n"]
    lines += [f"window.SERIES[{json.dumps(symbol)}] = {json.dumps(given, ensure_ascii=False, separators=(',', ':'))};\n"
              for symbol, given in sorted(kept.items())]
    (data / "series.js").write_text("".join(lines), encoding="utf-8", newline="\n")
    return new
