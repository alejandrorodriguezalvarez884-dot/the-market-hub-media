"""The Short on Instagram, as a reel on the channel's account; a picture, as a story; and a few
pictures, as a carousel post in the feed.

Through the Instagram API with Instagram Login (graph.instagram.com). The account's owner makes
a Meta app once, generates a token for the account in the app's dashboard and saves it in
.secrets/instagram-token.txt, which is never in git. That token lasts sixty days and is renewed
from here as it ages, so it only has to be generated again after two months without a reel. An
app that publishes on its owner's own account needs no review by Meta
(https://developers.facebook.com/docs/instagram-platform/overview).

Instagram does not take a file from this API: it fetches the film from an address anybody can
reach (https://developers.facebook.com/docs/instagram-platform/content-publishing). So the film
is parked in a Google Cloud Storage bucket of the owner's project for the minutes the publishing
takes, under a name nobody can guess, and taken away afterwards. A story's picture goes the same
way.
"""

from __future__ import annotations

import json
import mimetypes
import os
import re
import secrets
import time
import urllib.error
import urllib.parse
import urllib.request
from collections.abc import Callable
from datetime import datetime, timezone
from pathlib import Path

from .channel import ROOT, Channel
from .script import Script

API = "https://graph.instagram.com/v25.0"
# A poll under a reel's caption ("caption add-ons") is only taken by the Instagram API with Facebook
# Login: graph.instagram.com answers 2207109, "poll_attachment is not a supported parameter" (asked
# 2026-12-11). https://developers.facebook.com/documentation/instagram-platform/content-publishing/caption-add-ons
FACEBOOK = "https://graph.facebook.com/v25.0"
POLL_OPTIONS = (2, 4)  # how few and how many answers a poll takes
POLL_OPTION = 25       # characters in one answer
POLL_JSON = 200        # characters of the whole poll, as it is sent
CAPTION_MAX = 2200     # Instagram's own limit
HASHTAGS = 5           # of a script's tags: Instagram reads a few, and takes thirty at most
RENEW_DAYS = 7         # a token older than this is renewed before it is used
EVERY, TRIES = 15, 40  # how often Instagram is asked whether it has read the film, and how many times
STORY = {"width": 1080, "height": 1920}  # a story fills an upright phone
STORY_BYTES = 8_000_000                   # Instagram takes a JPEG of up to 8 MB
STORY_SECONDS = 60                        # and a film of up to a minute
SLIDE = {"width": 1080, "height": 1350}   # a carousel's picture: 4:5, the tallest the feed shows whole
SLIDES = (2, 10)                          # how few and how many pictures a carousel takes

Call = Callable[..., dict]
Park = Callable[[Path, str], tuple[str, Callable[[], None]]]


def _token_file() -> Path:
    return Path(os.environ.get("INSTAGRAM_TOKEN") or ROOT / ".secrets" / "instagram-token.txt")


def _call(method: str, path: str, key: str, **params) -> dict:
    """One request to Instagram's API. What it answers when it refuses is said in a line, with
    nothing secret in it."""
    return _ask(API, method, path, key, **params)


def _facebook_call(method: str, path: str, key: str, **params) -> dict:
    """One request to the Instagram API with Facebook Login, which is the one that takes polls."""
    return _ask(FACEBOOK, method, path, key, **params)


def _ask(base: str, method: str, path: str, key: str, **params) -> dict:
    url, data = f"{base}/{path}", None
    if method == "GET":
        url += "?" + urllib.parse.urlencode(params)
    else:
        data = json.dumps(params).encode()
    request = urllib.request.Request(url, data=data, method=method, headers={
        "Authorization": f"Bearer {key}", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            return json.load(response)
    except urllib.error.HTTPError as exc:
        try:
            reason = json.load(exc)["error"]["message"]
        except (ValueError, KeyError, TypeError):
            reason = ""
        raise RuntimeError(f"Instagram answered {exc.code}: {reason[:300]}") from None
    except urllib.error.URLError as exc:
        raise RuntimeError(f"Instagram could not be reached: {exc.reason}") from None


def token(call: Call = _call, now: Callable[[], float] = time.time) -> str:
    """The account's token, renewed for another sixty days when it has aged. A renewal that
    fails is not the end: the token may still be good, and the next request says if it is not.
    In a cloud session (INSTAGRAM_TOKEN_SECRET) it is kept, and renewed, in Secret Manager."""
    name = os.environ.get("INSTAGRAM_TOKEN_SECRET", "").strip()
    if name:
        from . import cloud
        key, written = cloud.secret(name)
        if cloud.age_days(written) > RENEW_DAYS:
            try:
                key = call("GET", "refresh_access_token", key, grant_type="ig_refresh_token", access_token=key)["access_token"]
                cloud.store(name, key)
            except (RuntimeError, KeyError):
                pass
        return key
    file = _token_file()
    if not file.is_file():
        raise FileNotFoundError(f"no Instagram token at {file}: see 'Instagram' in the README")
    key = file.read_text(encoding="utf-8").strip()
    if not key:
        raise FileNotFoundError(f"{file} is empty: see 'Instagram' in the README")
    if now() - file.stat().st_mtime > RENEW_DAYS * 86400:
        try:
            key = call("GET", "refresh_access_token", key, grant_type="ig_refresh_token", access_token=key)["access_token"]
            file.write_text(key + "\n", encoding="utf-8", newline="\n")
        except (RuntimeError, KeyError):
            pass
    return key


def facebook_token() -> str:
    """The token of the Facebook Page the account is linked to (or of its owner), which the owner
    makes once and saves in .secrets/facebook-token.txt; in a cloud session it is read from Secret Manager
    (FACEBOOK_TOKEN_SECRET, or market-hub-facebook-token beside the Instagram one). A Page's token made from a long-lived one does not run out."""
    name = os.environ.get("FACEBOOK_TOKEN_SECRET", "").strip()
    beside = os.environ.get("INSTAGRAM_TOKEN_SECRET", "").strip()
    if not name and beside:
        # A cloud session that was only told of the Instagram token: the Facebook one is its neighbour.
        name = beside.rsplit("/", 1)[0] + "/market-hub-facebook-token"
    if name:
        from . import cloud
        # Only the value: the routines' account may read this secret, not its versions' details
        # (secretAccessor, scripts/cloud-facebook-token.sh), and a Page's token is never renewed.
        return cloud.value(name)
    file = Path(os.environ.get("FACEBOOK_TOKEN") or ROOT / ".secrets" / "facebook-token.txt")
    key = file.read_text(encoding="utf-8").strip() if file.is_file() else ""
    if not key:
        raise FileNotFoundError(f"no Facebook token at {file}: see 'Polls' in docs/reels.md")
    return key


def facebook_settle(call: Call | None = None) -> dict:
    """Swap the owner's long-lived token in .secrets/facebook-token.txt for the token of the Page
    linked to the Instagram account, which does not run out, and say what it reaches. Nothing
    secret is returned. A Page's token already there is only checked."""
    call = call or _facebook_call
    file = Path(os.environ.get("FACEBOOK_TOKEN") or ROOT / ".secrets" / "facebook-token.txt")
    key = facebook_token()
    for page in call("GET", "me/accounts", key, fields="name,access_token,instagram_business_account{username}").get("data", []):
        if page.get("instagram_business_account") and page.get("access_token"):
            file.write_text(page["access_token"] + "\n", encoding="utf-8", newline="\n")
            file.chmod(0o600)
            key = page["access_token"]
            break
    own = call("GET", "me", key, fields="name,instagram_business_account{username}")
    if not own.get("instagram_business_account"):
        raise LookupError("the Facebook token reaches no Page with an Instagram account linked to it")
    about = call("GET", "debug_token", key, input_token=key).get("data", {})
    return {"page": own.get("name", ""), "instagram": own["instagram_business_account"].get("username", ""),
            "id": own["instagram_business_account"]["id"], "expires_at": about.get("expires_at", 0),
            "scopes": sorted(about.get("scopes", []))}


def facebook_account(key: str, call: Call = _facebook_call) -> str:
    """The Instagram account's id as the Facebook Login API knows it (not the one `account` gives),
    from a Page's token or from its owner's."""
    own = call("GET", "me", key, fields="instagram_business_account")
    if own.get("instagram_business_account"):
        return own["instagram_business_account"]["id"]
    for page in call("GET", "me/accounts", key, fields="instagram_business_account").get("data", []):
        if page.get("instagram_business_account"):
            return page["instagram_business_account"]["id"]
    raise LookupError("the Facebook token reaches no Page with an Instagram account linked to it")


def poll_problems(options: list) -> list[str]:
    """What stops these answers from being a poll under a reel; empty when nothing does."""
    found = []
    if not isinstance(options, list) or not POLL_OPTIONS[0] <= len(options) <= POLL_OPTIONS[1]:
        return [f"a poll takes {POLL_OPTIONS[0]} to {POLL_OPTIONS[1]} answers"]
    for option in options:
        if not isinstance(option, str) or not 1 <= len(option.strip()) <= POLL_OPTION:
            found.append(f"a poll's answer is 1 to {POLL_OPTION} characters: {option!r}")
    if not found and len(json.dumps(_poll(options), ensure_ascii=False)) > POLL_JSON:
        found.append(f"the poll's answers are too long together (over {POLL_JSON} characters as sent)")
    return found


def _poll(options: list[str]) -> dict:
    return {f"option_{letter}": option.strip() for letter, option in zip("abcd", options)}


def poll(media: str, key: str | None = None, call: Call = _facebook_call) -> dict:
    """A reel's poll as it stands: its answers, the votes of each (A to D) and how many voted.
    Instagram gives each answer's share, so a count is that share of the total, rounded. It only reads."""
    got = call("GET", f"{media}/poll_attachment", key or facebook_token()).get("poll_attachment") or {}
    total = int(got.get("total_votes") or 0)
    count = {"total": total, "options": {}}
    for letter in "abcd":
        if f"option_{letter}" in got:
            count["options"][letter.upper()] = got[f"option_{letter}"]
            count[letter.upper()] = round(total * float(got.get(f"option_{letter}_votes_percentage") or 0))
    return count


def account(key: str, call: Call = _call) -> dict:
    """The account a token is for: its id, its name and its kind."""
    return call("GET", "me", key, fields="user_id,username,account_type")


def comments(media: str, key: str | None = None, call: Call = _call) -> list[dict]:
    """Every top-level comment on a post of the account (its id from instagram.json): who wrote it,
    what and when. It only reads."""
    key = key or token(call)
    found: list[dict] = []
    after = ""
    while True:
        page = call("GET", f"{media}/comments", key, fields="id,text,username,timestamp", limit=50, **({"after": after} if after else {}))
        found += page.get("data", [])
        paging = page.get("paging", {})
        after = paging.get("cursors", {}).get("after", "")
        if not page.get("data") or not after or "next" not in paging:
            return found


# A vote in the comments of an episode of "Nico y la caída" (skill nico-reel), which gives two to four
# answers: "A", "b!", "Opción C", "la D", or a capital B, C or D standing alone anywhere ("yo creo que
# B"). An "a" inside a sentence is the Spanish preposition, not a vote.
_SAID = re.compile(r"\b(?:opci[oó]n|la|voto|letra|team)\s+([a-d])\b", re.I)
_ALONE = re.compile(r"^\W*([a-d])(?:\W*$|\s*[^\w\s])", re.I)
_CAPITAL = re.compile(r"(?<!\w)([BCD])(?!\w)")
LETTERS = "ABCD"


def vote(text: str) -> str:
    """The answer a comment votes for, "A" to "D"; "" when it does not clearly vote."""
    text = (text or "").strip()
    for found in (_SAID.search(text), _ALONE.match(text), _CAPITAL.search(text)):
        if found:
            return found.group(1).upper()
    return ""


def votes(found: list[dict]) -> dict:
    """The count of an episode's vote: one vote an account, its latest comment that votes. No names
    are kept."""
    cast: dict[str, str] = {}
    for comment in sorted(found, key=lambda c: c.get("timestamp", ""), reverse=True):
        choice = vote(comment.get("text", ""))
        who = comment.get("username") or comment.get("id", "")
        if choice and who not in cast:
            cast[who] = choice
    count = {letter: sum(1 for c in cast.values() if c == letter) for letter in LETTERS}
    lead = max(count.values())
    winners = [letter for letter, n in count.items() if n == lead]
    return count | {"comments": len(found), "winner": winners[0] if lead and len(winners) == 1 else ""}


def hashtags(tags: list[str]) -> str:
    """A script's first tags as Instagram writes them: "earnings per share" is #earningspershare."""
    words = [re.sub(r"[^a-z0-9]", "", tag.lower()) for tag in tags]
    return " ".join(f"#{word}" for word in list(dict.fromkeys(filter(None, words)))[:HASHTAGS])


def caption(script: Script, channel: Channel, video_url: str = "") -> str:
    """What goes under the reel: the Short's title, the description, where the whole video is,
    where its facts come from, and the notice. An address is not a link on Instagram, so the
    sources are given whole only while they fit; past that, by their names."""
    def words(sources: str) -> str:
        parts = [script.short_title or script.title, script.description,
                 f"The full video is on YouTube: {video_url}" if video_url else f"The full video is on YouTube: {channel.name}.",
                 sources, channel.disclaimer, channel.site, hashtags(script.tags)]
        return "\n\n".join(filter(None, parts))

    whole = words("Sources:\n" + "\n".join(f"- {label}: {address}" for label, address in script.sources) if script.sources else "")
    if len(whole) <= CAPTION_MAX:
        return whole
    named = words("Sources: " + "; ".join(label for label, _ in script.sources) + ".")
    if len(named) > CAPTION_MAX:
        raise ValueError(f"the reel's caption is {len(named)} characters and Instagram takes {CAPTION_MAX}: shorten the description")
    return named


def park(film: Path, bucket: str) -> tuple[str, Callable[[], None]]:
    """Put a film in the bucket, where anybody with its address can fetch it, and return that
    address and how to take the film away. It uses the owner's own Google Cloud session, as the
    voice does."""
    import google.auth
    from google.auth.transport.requests import AuthorizedSession
    credentials, _ = google.auth.default(scopes=["https://www.googleapis.com/auth/cloud-platform"],
                                         # a service account bills its own project; naming one needs a role it lacks
                                         quota_project_id=None if os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON")
                                         else os.environ.get("GOOGLE_CLOUD_PROJECT") or None)
    session = AuthorizedSession(credentials)
    name = f"{secrets.token_urlsafe(24)}{film.suffix}"
    # no-store: Google would otherwise keep serving a public file for an hour after it is taken away
    sent = session.put(f"https://storage.googleapis.com/{bucket}/{name}", data=film.read_bytes(),
                       headers={"Content-Type": mimetypes.guess_type(film.name)[0] or "video/mp4", "Cache-Control": "no-store"},
                       timeout=600)
    if sent.status_code != 200:
        raise RuntimeError(f"the bucket {bucket} answered {sent.status_code}: {sent.text[:200]}")

    def remove() -> None:
        gone = session.delete(f"https://storage.googleapis.com/storage/v1/b/{bucket}/o/{name}", timeout=60)
        if gone.status_code not in (204, 404):
            raise RuntimeError(f"the bucket {bucket} answered {gone.status_code}")

    address = f"https://storage.googleapis.com/{bucket}/{name}"
    try:
        urllib.request.urlopen(urllib.request.Request(address, method="HEAD"), timeout=60).close()
    except urllib.error.URLError:
        remove()
        raise PermissionError(f"the bucket {bucket} does not let anybody read what is in it, and Instagram "
                              "has to fetch the film: see 'Instagram' in the README") from None
    return address, remove


def unpark(address: str) -> None:
    """Take away a film left in the bucket by `park` (a reel staged for the owner to publish by hand)."""
    import google.auth
    from google.auth.transport.requests import AuthorizedSession
    credentials, _ = google.auth.default(scopes=["https://www.googleapis.com/auth/cloud-platform"],
                                         quota_project_id=None if os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON")
                                         else os.environ.get("GOOGLE_CLOUD_PROJECT") or None)
    bucket, name = address.removeprefix("https://storage.googleapis.com/").split("/", 1)
    gone = AuthorizedSession(credentials).delete(f"https://storage.googleapis.com/storage/v1/b/{bucket}/o/{name}", timeout=60)
    if gone.status_code not in (204, 404):
        raise RuntimeError(f"the bucket {bucket} answered {gone.status_code}")


def code_of(address: str) -> str:
    """The short code in a post's address: instagram.com/reel/<code>/ (or /reels/, or /p/)."""
    found = re.search(r"instagram\.com/(?:[\w.]+/)?(?:reels?|p)/([\w-]+)", address)
    if not found:
        raise ValueError(f"{address!r} is not the address of a post on Instagram")
    return found.group(1)


def media(code: str, key: str | None = None, call: Call = _call) -> dict:
    """The account's post with this short code, among its latest 200: its id, address and time.
    For a reel the owner published by hand, which the API has to find before it can read its
    comments. It only reads."""
    key = key or token(call)
    after = ""
    for _ in range(4):
        page = call("GET", "me/media", key, fields="id,permalink,shortcode,timestamp", limit=50, **({"after": after} if after else {}))
        for post in page.get("data", []):
            if post.get("shortcode") == code or f"/{code}/" in post.get("permalink", ""):
                return post
        after = page.get("paging", {}).get("cursors", {}).get("after", "")
        if not page.get("data") or not after:
            break
    raise LookupError(f"the account has no post {code} among its latest")


def _container(me: str, key: str, call: Call, wait: Callable[[float], None], **what) -> str:
    """Hand Instagram a film, a picture or a carousel and wait until it has read it whole.
    Returns the container's id, ready to publish."""
    container = call("POST", f"{me}/media", key, **what)["id"]
    for _ in range(TRIES):
        state = call("GET", container, key, fields="status_code,status")
        if state.get("status_code") == "FINISHED":
            return container
        if state.get("status_code") in ("ERROR", "EXPIRED"):
            raise RuntimeError(f"Instagram could not take it: {state.get('status') or state['status_code']}")
        wait(EVERY)
    raise RuntimeError(f"Instagram was still reading it after {EVERY * TRIES // 60} minutes: nothing was published")


def _post(me: str, key: str, call: Call, wait: Callable[[float], None], **what) -> str:
    """Hand Instagram a film or a picture by its address, wait until it has read it whole, and
    publish it. Returns the id of what was published."""
    return call("POST", f"{me}/media_publish", key, creation_id=_container(me, key, call, wait, **what))["id"]


def _clear(remove: Callable[[], None], bucket: str, log: Callable[[str], None]) -> None:
    try:
        remove()
    except Exception as exc:  # noqa: BLE001 - what was published matters more: say the file is still there
        log(f"  the film is still in the bucket {bucket}: {type(exc).__name__}: {exc}")


def publish(film: Path, words: str, bucket: str, *, cover_ms: int = 0, cover: Path | None = None, key: str | None = None,
            poll: list[str] | None = None, call: Call | None = None, park: Park = park, wait: Callable[[float], None] = time.sleep,
            log: Callable[[str], None] = print) -> dict:
    """Publish a film as a reel, with ``words`` under it and the frame at ``cover_ms`` as its
    cover, or the JPEG ``cover`` when one is given (Instagram then shows that picture, whatever
    the film's frames). Returns what to remember of it. Nothing is published unless Instagram has
    read the whole film; the film and the cover leave the bucket either way. With ``poll`` (two to
    four answers) the reel carries a poll under its caption, which is the poll's question: that
    goes through the API with Facebook Login, the only one that takes it, and cannot be added later."""
    if not bucket:
        raise ValueError("channel.toml names no bucket ([instagram] bucket), and Instagram has to fetch the film from one")
    extra = {}
    if poll:
        found = poll_problems(poll)
        if found:
            raise ValueError("; ".join(found))
        call = call or _facebook_call
        key = key or facebook_token()
        me = facebook_account(key, call)
        extra = {"poll_attachment": json.dumps(_poll(poll), ensure_ascii=False)}
    else:
        call = call or _call
        key = key or token(call)
        me = account(key, call)["user_id"]
    address, remove = park(film, bucket)
    removals = [remove]
    try:
        picture = {}
        if cover:
            cover_address, cover_remove = park(cover, bucket)
            removals.append(cover_remove)
            picture = {"cover_url": cover_address}
        done = call("POST", f"{me}/media_publish", key, creation_id=_container(
            me, key, call, wait, media_type="REELS", video_url=address, caption=words,
            share_to_feed=True, thumb_offset=cover_ms, **picture, **extra))
        media = done["id"]
    finally:
        for gone in removals:
            _clear(gone, bucket, log)
    # cover_ms is kept: Instagram's API gives a reel's first frame, never its cover (posts.py).
    record = {"id": media, "url": "", "uploaded_utc": datetime.now(timezone.utc).isoformat(timespec="seconds"), "cover_ms": cover_ms}
    if cover:
        record["cover"] = cover.name
    if poll:
        # The id is the Facebook Login API's: its comments and its poll are read through it.
        record.update(api="facebook", poll=list(poll))
        if done.get("caption_add_on_attachment_status"):
            record["poll_error"] = done["caption_add_on_attachment_status"]
    try:
        where = call("GET", media, key, fields="permalink,shortcode")
        record.update(url=where.get("permalink", ""), code=where.get("shortcode", ""))
    except RuntimeError as exc:  # the reel is up: do not lose the record for want of its address
        record["url_error"] = str(exc)
    return record


def draw(page: Path, size: dict = STORY) -> Path:
    """Photograph a page drawn for ``size`` (a story's 1080x1920 unless said) with the Chrome on
    this machine, as the JPEG Instagram takes, beside it."""
    from playwright.sync_api import sync_playwright
    target = page.with_suffix(".jpg")
    with sync_playwright() as p:
        from .cloud import browser_channel
        browser = p.chromium.launch(channel=browser_channel(), headless=True)
        try:
            tab = browser.new_page(viewport=size, device_scale_factor=1)
            tab.goto(page.resolve().as_uri(), timeout=120000)
            tab.evaluate("async () => { await document.fonts?.ready; }")
            for quality in (95, 90, 80):
                picture = tab.screenshot(type="jpeg", quality=quality)
                if len(picture) <= STORY_BYTES:
                    break
            target.write_bytes(picture)
        finally:
            browser.close()
    return target


def story(picture: Path, bucket: str, *, key: str | None = None, call: Call = _call, park: Park = park,
          wait: Callable[[float], None] = time.sleep, log: Callable[[str], None] = print) -> dict:
    """Publish a picture, or a film of up to a minute, as a story: it is seen for a day and has
    no caption. Returns what to remember of it. The file leaves the bucket either way."""
    film = picture.suffix.lower() == ".mp4"
    if not film and picture.suffix.lower() not in (".jpg", ".jpeg"):
        raise ValueError(f"{picture.name} is not a JPEG or an MP4, and that is what Instagram takes for a story")
    if not bucket:
        raise ValueError("channel.toml names no bucket ([instagram] bucket), and Instagram has to fetch the picture from one")
    key = key or token(call)
    me = account(key, call)["user_id"]
    address, remove = park(picture, bucket)
    try:
        media = _post(me, key, call, wait, media_type="STORIES", **({"video_url": address} if film else {"image_url": address}))
    finally:
        _clear(remove, bucket, log)
    return {"id": media, "uploaded_utc": datetime.now(timezone.utc).isoformat(timespec="seconds")}


def carousel(pictures: list[Path], words: str, bucket: str, *, key: str | None = None, call: Call = _call,
             park: Park = park, wait: Callable[[float], None] = time.sleep, log: Callable[[str], None] = print) -> dict:
    """Publish a few pictures as one post in the feed, swiped one after another, with ``words``
    under it. Returns what to remember of it. Nothing is published unless Instagram has read every
    picture; the pictures leave the bucket either way."""
    if not SLIDES[0] <= len(pictures) <= SLIDES[1]:
        raise ValueError(f"a carousel takes {SLIDES[0]} to {SLIDES[1]} pictures, not {len(pictures)}")
    for picture in pictures:
        if picture.suffix.lower() not in (".jpg", ".jpeg"):
            raise ValueError(f"{picture.name} is not a JPEG, and that is what Instagram takes for a carousel")
    if len(words) > CAPTION_MAX:
        raise ValueError(f"the caption is {len(words)} characters and Instagram takes {CAPTION_MAX}")
    if not bucket:
        raise ValueError("channel.toml names no bucket ([instagram] bucket), and Instagram has to fetch the pictures from one")
    key = key or token(call)
    me = account(key, call)["user_id"]
    removals: list[Callable[[], None]] = []
    try:
        children = []
        for picture in pictures:
            address, remove = park(picture, bucket)
            removals.append(remove)
            children.append(_container(me, key, call, wait, image_url=address, is_carousel_item=True))
        media = _post(me, key, call, wait, media_type="CAROUSEL", children=",".join(children), caption=words)
    finally:
        for remove in removals:
            _clear(remove, bucket, log)
    record = {"id": media, "url": "", "uploaded_utc": datetime.now(timezone.utc).isoformat(timespec="seconds"), "pictures": len(pictures)}
    try:
        where = call("GET", media, key, fields="permalink,shortcode")
        record.update(url=where.get("permalink", ""), code=where.get("shortcode", ""))
    except RuntimeError as exc:  # the post is up: do not lose the record for want of its address
        record["url_error"] = str(exc)
    return record
