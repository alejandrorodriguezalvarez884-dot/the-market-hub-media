"""The channel from the command line. Everything is started by hand (see the Makefile).

    python -m marketmedia new "The title of the idea"    a new video's folder, from the template
    python -m marketmedia status                         every video and how far along it is
    python -m marketmedia check [video]                  what stops a video from being published
    python -m marketmedia frames <video> [--all]         draw the frames and the thumbnail
    python -m marketmedia voice <video>                  speak the scenes that need it (Text-to-Speech)
    python -m marketmedia render <video>                 frames, then the video, the Short and their captions
    python -m marketmedia kit <video>                    what to paste into YouTube Studio
    python -m marketmedia published <video> <url> [--short <url>]   remember where it was published
    python -m marketmedia auth                           sign in to YouTube, once (for uploads through the API)
    python -m marketmedia upload <video> [--privacy p]   upload the video and its Short through the API (channel.toml's privacy unless said)
    python -m marketmedia instagram <video>              publish the Short as a reel on Instagram
    python -m marketmedia instagram --check              say which account the Instagram token is for, and publish nothing
    python -m marketmedia story <page.html|picture.jpg>  publish a picture as a story on Instagram (--draw: only draw it)
    python -m marketmedia carousel <folder>              publish a folder's slides as one post in the Instagram feed (--draw: only draw them)
    python -m marketmedia posts [--to DIR]               read the account's latest posts on Instagram and leave them where the
                                                         portal's Media page reads them (its Firestore, or a local portal's folder)
    python -m marketmedia xcheck [post]                  what stops a post in x/ from going on X (every one not yet on it)
    python -m marketmedia xpost <post> [--to DIR]        put a post on X through its API (paid), write it down, tell the portal
    python -m marketmedia xwho                           say which account the X API keys post as
    python -m marketmedia xposted <post> <url> [--to DIR]  write down where a post went on X, and tell the portal
    python -m marketmedia xfront [--to DIR]              leave the latest posts on X where the portal's Media page reads them
    python -m marketmedia reelnew <open|close> [--date D] a daily reel's folder, from the template
    python -m marketmedia reelcheck [reel]               what stops a daily reel from going on Instagram
    python -m marketmedia reel <reel> [--dry-run]        speak it, draw it and make the film (build/reel.mp4)
    python -m marketmedia reelpost <reel>                publish it on Instagram, write it down, tell the portal, then on X
    python -m marketmedia reelx <reel>                   post its thread on X with the film (when reelpost could not)
    python -m marketmedia reelvotes <reel>               count the A/B vote in the comments of an episode of "Nico y la caída"
    python -m marketmedia reelstage <reel>               leave a finished reel in the bucket, unpublished, for the owner to publish by hand
    python -m marketmedia reelpublished <reel> <url>     write down a reel published by hand (its address on Instagram)
    python -m marketmedia reeldata <reel> <symbol>...     the series a daily reel's charts draw (5-minute bars and a year of closes), into its data/
    python -m marketmedia candles <reel> <symbol> <from> <to>   a chart-reading reel's daily candles, from Yahoo Finance, into its data/

<video> is the folder's name, or a part of it that only one video has.
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

from . import channel as channels
from . import nico
from . import candles, check, frames, instagram, posts, reels, remotion, render, videos, voice, xapi, xposts, youtube
from . import script as scripts


def _clock(seconds: float) -> str:
    return f"{int(seconds) // 60}:{int(seconds) % 60:02d}"


def _seen(video, channel):
    """The channel as this video sees it: a long video's is its reel's voice, language and pace,
    with [long]'s length (Channel.for_script); any other video's is the channel as it is."""
    if not video.script.is_file():
        return channel
    try:
        script = scripts.load(video.script)
    except scripts.Invalid:
        return channel
    try:
        return channel.for_script(script.kind, script.voice)
    except ValueError:   # a voice channel.toml does not have: make check says so
        return channel.for_script(script.kind)


def _new(args, channel) -> int:
    video = videos.new(args.title)
    print(f"videos/{video.name}")
    return 0


def _status(args, channel) -> int:
    for video in videos.every():
        line = f"{video.name:<72} {video.stage():<10}"
        if video.script.is_file():
            try:
                script = scripts.load(video.script)
                seen = _seen(video, channel)
                seconds = sum(c.seconds for c in render.plan(video, script, seen))
                short = sum(c.seconds for c in render.plan(video, script, seen, short=True))
                line += f" {len(script.scenes):>3} scenes {script.words:>5} words {_clock(seconds)}" + \
                    (f"  long, of reels/{script.reel}" if script.kind == "long" else f"  short {_clock(short)}")
            except (scripts.Invalid, ValueError):
                line += " script cannot be read"
        record = video.record()
        if record:
            line += f"  {record.get('url') or record.get('instagram_url', '')}"
        print(line)
    return 0


def _check(args, channel) -> int:
    wanted = [videos.find(args.video)] if args.video else [v for v in videos.every() if v.stage() != "brief"]
    bad = 0
    for video in wanted:
        found = check.problems(video, _seen(video, channel))
        bad += bool(found)
        print(f"{video.name}: {'ok' if not found else ''}")
        for problem in found:
            print(f"  - {problem}")
    return 1 if bad else 0


def _frames(args, channel) -> int:
    video = videos.find(args.video)
    channel = _seen(video, channel)
    drawn = frames.draw(video, scripts.load(video.script), channel, everything=args.all)
    print(f"{drawn} drawn" if drawn else "Every frame is up to date.")
    return 0


def _voice(args, channel) -> int:
    video = videos.find(args.video)
    channel = _seen(video, channel)
    script = scripts.load(video.script)
    todo = voice.pending(video, script, channel)
    if not todo:
        print("Every scene has its voice.")
        return 0
    characters = voice.to_pay(video, script, channel) if channel.voice_engine == "elevenlabs" else sum(len(s.narration) for s in todo)
    print(f"{len(todo)} scenes to speak, {characters} characters{' to pay for' if channel.voice_engine == 'elevenlabs' else ''}, "
          f"with {channel.voice_name} ({channel.voice_engine})")
    if args.dry_run:
        return 0
    voice.make(video, script, channel)
    return 0


def _render(args, channel) -> int:
    video = videos.find(args.video)
    channel = _seen(video, channel)
    script = scripts.load(video.script)
    drawn_with_remotion = remotion.used(video, script)
    frames.draw(video, script, channel)   # with Remotion, only the thumbnail (an HTML page)
    for short in (False, True):
        if short and not script.cut(short=True):
            continue
        if short and drawn_with_remotion:
            print("Short: not made; a film drawn with Remotion has no Short cut from it (docs/remotion.md)")
            continue
        print("Short:" if short else "Video:")
        film = remotion.film(video, script, channel, short) if drawn_with_remotion else render.film(video, script, channel, short)
        seconds = sum(c.seconds for c in render.plan(video, script, channel, short))
        print(f"  {film.relative_to(channels.ROOT).as_posix()}  {_clock(seconds)}")
    return 0


def _unfit(video, channel) -> bool:
    """Say why a video cannot be published yet, if it cannot."""
    found = check.problems(video, channel)
    if found:
        print(f"{video.name} is not fit to publish:")
        for problem in found:
            print(f"  - {problem}")
        return True
    if not video.film().is_file() or video.film().stat().st_mtime < video.script.stat().st_mtime:
        print("The film is missing or older than its script: run 'make render' first.")
        return True
    return False


def _kit(args, channel) -> int:
    video = videos.find(args.video)
    channel = _seen(video, channel)
    if _unfit(video, channel):
        return 1
    script = scripts.load(video.script)
    silent = [s.name for s in script.scenes if s.narration and not video.voice(s.name)]
    video.kit.write_text(youtube.kit(script, channel, render.plan(video, script, channel)), encoding="utf-8", newline="\n")
    print(f"{video.kit.relative_to(channels.ROOT).as_posix()}")
    if silent:
        print(f"Note: {len(silent)} scenes have no voice yet; the film holds them in silence.")
    return 0


def _published(args, channel) -> int:
    video = videos.find(args.video)
    youtube.remember(video.published, youtube.by_hand(args.url, args.short, video.record()))
    print(f"{video.name}: {args.url}")
    return 0


def _auth(args, channel) -> int:
    print(f"Signed in. The token is in {youtube.sign_in()}")
    return 0


def _upload(args, channel) -> int:
    """The video and then its Short. What is up is written down at once, so an upload that stops
    half way is taken up where it stopped."""
    video = videos.find(args.video)
    channel = _seen(video, channel)
    script = scripts.load(video.script)
    record = {} if args.again else (video.record() or {})
    todo = [short for short in (False, True) if not record.get("short_url" if short else "url") and (not short or script.short)]
    if not todo:
        print(f"{video.name} is already on YouTube: {record['url']}  (--again to upload it once more)")
        return 1
    if _unfit(video, channel):
        return 1
    if True in todo and not video.film(short=True).is_file():
        print("The Short is missing: run 'make render' first.")
        return 1
    api = youtube.service()
    series = channel.series.get(script.series)
    for short in todo:
        if short:
            part = youtube.upload(api, video.film(short=True), script, channel, privacy=args.privacy, short=True)
            record.update(short_url=part["url"], short=part)
        else:
            part = youtube.upload(api, video.film(), script, channel, privacy=args.privacy,
                                  chapters=youtube.chapters(script, render.plan(video, script, channel)),
                                  thumbnail=video.thumbnail, captions=video.captions(),
                                  playlist=youtube.playlist_id(series.playlist) if series else "")
            record.update(part, title=script.title, by="api")
        youtube.remember(video.published, record)
        print(f"{'Short' if short else 'Video'}: {part['url']}  ({part['privacy']})")
        if part["privacy"] != part["asked"]:
            print(f"  asked for {part['asked']}: YouTube keeps it {part['privacy']} (an API project that has not passed its audit)")
        for name in ("thumbnail", "captions", "playlist"):
            if part.get(name) is False:
                print(f"  {name} NOT set: {part[name + '_error']}")
        if not short and series and not youtube.playlist_id(series.playlist):
            print(f"  not added to a playlist: channel.toml has no address for the playlist of {series.name}")
    return 0


def _instagram(args, channel) -> int:
    """The Short, as a reel on the channel's Instagram account. With --check, only who the token
    is for and where a film would be parked: nothing is published."""
    if args.check:
        who = instagram.account(instagram.token())
        print(f"The token is for @{who.get('username')} ({who.get('account_type', 'unknown kind')})")
        if channel.instagram_handle and who.get("username") != channel.instagram_handle:
            print(f"  channel.toml names another account: @{channel.instagram_handle}")
        print(f"Bucket: {channel.instagram_bucket or 'none yet ([instagram] bucket in channel.toml)'}")
        return 0
    if not args.video:
        raise ValueError("which video? (or --check)")
    video = videos.find(args.video)
    channel = _seen(video, channel)
    script = scripts.load(video.script)
    record = video.record() or {}
    if script.kind == "long":
        print(f"A long video has no Short: its reel, reels/{script.reel}, is what goes to Instagram (make reelpost).")
        return 1
    if record.get("instagram") and not args.again:
        print(f"{video.name} is already on Instagram: {record.get('instagram_url') or record['instagram']['id']}  (--again to publish it once more)")
        return 1
    if not script.short:
        print("This video has no Short, and the Short is what goes to Instagram.")
        return 1
    if _unfit(video, channel):
        return 1
    if not video.film(short=True).is_file():
        print("The Short is missing: run 'make render' first.")
        return 1
    cuts = render.plan(video, script, channel, short=True)
    # The cover: the first scene as it stands when its narration ends, with everything on it.
    part = instagram.publish(video.film(short=True), instagram.caption(script, channel, record.get("url", "")),
                             channel.instagram_bucket, cover_ms=int(cuts[0].spoken * 1000) if cuts else 0)
    record.update(instagram_url=part["url"], instagram=part)
    youtube.remember(video.published, record)
    print(f"Reel: {part['url'] or part['id']}")
    if part.get("url_error"):
        print(f"  it is published, but its address could not be read: {part['url_error']}")
    # The portal's Media page shows the account's latest posts: it is told of this one now.
    try:
        _posts(argparse.Namespace(to=None), channel)
    except (Exception, SystemExit) as exc:  # noqa: BLE001 - the reel is up: `make posts` tells the portal later
        print(f"  the portal was not told of it ({type(exc).__name__}: {exc}): run 'make posts'")
    return 0


def _posts(args, channel) -> int:
    """The account's latest posts on Instagram, left where the portal's Media page reads them."""
    store = posts.Folder(Path(args.to)) if args.to else posts.Firestore()
    front = posts.sync(instagram.token(), store)
    for post in front["posts"]:
        print(f"  {post['posted_utc'][:16]}  {post['kind']:<6} {post['code']:<12} {post['text'][:70]}")
    print(f"{len(front['posts'])} posts of @{front['handle']}, each with its cover, in {'the folder ' + args.to if args.to else 'the portal'}.")
    return 0


def _story(args, channel) -> int:
    """A picture, as a story on the channel's Instagram account. A page is photographed first,
    into a JPEG beside it; with --draw that is all, and nothing is published."""
    source = Path(args.story)
    if not source.is_file():
        raise FileNotFoundError(f"there is no {source}")
    picture = instagram.draw(source) if source.suffix.lower() in (".html", ".htm") else source
    if args.draw:
        print(picture)
        return 0
    part = instagram.story(picture, channel.instagram_bucket)
    print(f"Story: {part['id']} on @{channel.instagram_handle}, for a day")
    return 0


def _carousel(args, channel) -> int:
    """A folder's slides (its *.html pages, drawn for 1080x1350, in the order of their names) as
    one post in the feed of the channel's Instagram account, with its caption.txt under it. The
    pages are photographed first, into JPEGs beside them; with --draw that is all, and nothing is
    published. Where it went is written down in the folder's instagram.json."""
    import json
    folder = Path(args.folder)
    pages = sorted(folder.glob("*.html"))
    if not pages:
        raise FileNotFoundError(f"no slides (*.html) in {folder}")
    record_file = folder / "instagram.json"
    if record_file.is_file() and not args.again and not args.draw:
        print(f"{folder.name} is already on Instagram: {json.loads(record_file.read_text(encoding='utf-8')).get('url')}  (--again to publish it once more)")
        return 1
    pictures = [instagram.draw(page, instagram.SLIDE) for page in pages]
    if args.draw:
        print("\n".join(str(p) for p in pictures))
        return 0
    words = (folder / "caption.txt").read_text(encoding="utf-8").strip()
    part = instagram.carousel(pictures, words, channel.instagram_bucket)
    record_file.write_text(json.dumps(part, indent=2) + "\n", encoding="utf-8", newline="\n")
    print(f"Carousel: {part['url'] or part['id']} on @{channel.instagram_handle}, {len(pictures)} pictures")
    if part.get("url_error"):
        print(f"  it is published, but its address could not be read: {part['url_error']}")
    try:
        _posts(argparse.Namespace(to=None), channel)
    except (Exception, SystemExit) as exc:  # noqa: BLE001 - the post is up: `make posts` tells the portal later
        print(f"  the portal was not told of it ({type(exc).__name__}: {exc}): run 'make posts'")
    return 0


def _xcheck(args, channel) -> int:
    """What stops a post from going on X: the one named, or every one not yet on it."""
    chosen = [xposts.find(args.post)] if args.post else [p for p in xposts.every() if not p.url]
    stopped = 0
    for post in chosen:
        found = xposts.problems(post, channel.x_handle)
        stopped += bool(found)
        print(f"{post.name}: {xposts.length(post.text)}/{xposts.LENGTH_MAX}" + ("" if found else "  ready"))
        for problem in found:
            print(f"  - {problem}")
    if not chosen:
        print("No post in x/ is waiting to go on X.")
    return 1 if stopped else 0


def _xfront(args, channel) -> int:
    """The latest posts on X, left where the portal's Media page reads them."""
    store = xposts.Folder(Path(args.to)) if args.to else xposts.Firestore()
    front = xposts.front(xposts.every(), channel.x_handle)
    store.publish(front)
    print(f"{len(front['posts'])} posts of @{channel.x_handle or '?'} in {'the folder ' + args.to if args.to else 'the portal'}.")
    return 0


def _xpost(args, channel) -> int:
    """Put a post on X through its API, once, write down where it went, and tell the portal.
    Paid by the post: $0.015, or $0.20 with a link."""
    keys = xapi.keys()
    post = xposts.send(xposts.find(args.post), channel.x_handle, lambda text: xapi.create(text, keys), xposts.every())
    print(f"x/{post.path.name}: {post.url}" + ("  (made on its own)" if post.auto else ""))
    try:
        return _xfront(args, channel)
    except (Exception, SystemExit) as exc:  # noqa: BLE001 - the post is on X: `make xfront` tells the portal later
        print(f"  the portal was not told of it ({type(exc).__name__}: {exc}): run 'make xfront'")
        return 0


def _xwho(args, channel) -> int:
    """Which account the X API keys post as, and whether it is the channel's."""
    handle = xapi.me(xapi.keys())
    print(f"The X API keys post as @{handle}" + ("" if handle.lower() == channel.x_handle.lower() else f", not as @{channel.x_handle}"))
    return 0 if handle.lower() == channel.x_handle.lower() else 1


def _xposted(args, channel) -> int:
    """Write down where a post went on X, and tell the portal."""
    post = xposts.posted(xposts.find(args.post), args.url, channel.x_handle)
    print(f"x/{post.path.name}: {post.url}")
    try:
        return _xfront(args, channel)
    except (Exception, SystemExit) as exc:  # noqa: BLE001 - the post is on X: `make xfront` tells the portal later
        print(f"  the portal was not told of it ({type(exc).__name__}: {exc}): run 'make xfront'")
        return 0


def _reelnew(args, channel) -> int:
    reel = reels.new(args.moment, day=args.date)
    print(f"reels/{reel.name}")
    return 0


def _longnew(args, channel) -> int:
    video = reels.new_long(reels.find(args.reel))
    print(f"videos/{video.name}")
    return 0


def _reelcheck(args, channel) -> int:
    wanted = [reels.find(args.reel)] if args.reel else [r for r in reels.every() if r.stage() != "published"]
    bad = 0
    for reel in wanted:
        try:
            seen = reels.voiced(reel, channel)
        except (scripts.Invalid, ValueError):
            seen = channel.for_reels()
        found = reels.problems(reel, seen)
        bad += bool(found)
        print(f"{reel.name}: {'ok' if not found else ''}")
        for problem in found:
            print(f"  - {problem}")
    if not wanted:
        print("No reel is waiting to go on Instagram.")
    return 1 if bad else 0


def _reel(args, channel) -> int:
    """Speak the reel (what is not spoken yet), draw its frames and make its film."""
    reel = reels.find(args.reel)
    script = scripts.load(reel.script)
    channel = channel.for_reels(script.voice)
    todo = voice.pending(reel, script, channel)
    if todo:
        print(f"{len(todo)} scenes to speak, {voice.to_pay(reel, script, channel)} characters to pay for, with {channel.voice_name}")
        if args.dry_run:
            return 0
        voice.make(reel, script, channel)
    elif args.dry_run:
        print("Every scene has its voice.")
        return 0
    if remotion.used(reel, script):
        print("Drawn with Remotion:")
        film = remotion.film(reel, script, channel, short=True)
    else:
        frames.draw(reel, script, channel)
        film = render.film(reel, script, channel, short=True)
    seconds = sum(c.seconds for c in render.plan(reel, script, channel, short=True))
    print(f"  {film.relative_to(channels.ROOT).as_posix()}  {_clock(seconds)}")
    return 0


def _film(args, channel) -> int:
    """Draw a piece with Remotion, from its folder (a reel, a long video, or an example in
    remotion/examples/): its film, or with --stills only each scene's still as its narration ends."""
    from pathlib import Path
    path = Path(args.piece).resolve()
    if not (path / "script.md").is_file():
        print(f"{args.piece}: no script.md there")
        return 1
    script = scripts.load(path / "script.md")
    piece = reels.Reel(path) if script.kind == "reel" else videos.Video(path)
    short = script.kind == "reel"
    channel = channel.for_reels(script.voice) if short else channel.for_script(script.kind, script.voice)
    if not remotion.used(piece, script):
        print(f"{args.piece}: its slides are not .tsx; it is drawn with make reel or make render (docs/remotion.md)")
        return 1
    found = remotion.problems(piece, script)
    for problem in found:
        print(f"  - {problem}")
    if found:
        return 1
    if args.stills:
        folder = remotion.stills(piece, script, channel, short)
        print(f"  {folder}")
        return 0
    film = remotion.film(piece, script, channel, short)
    seconds = sum(c.seconds for c in render.plan(piece, script, channel, short))
    print(f"  {film}  {_clock(seconds)}")
    return 0


def _reeldata(args, channel) -> int:
    """Read the series a daily reel's charts draw, from Yahoo Finance, into its data/series.js, and
    say what gives each figure its meaning (series.facts)."""
    import json

    from . import series
    reel = reels.find(args.reel)
    for symbol, given in series.keep(reel.path, args.symbols).items():
        print(f"{symbol}  {given['name']}: {len(given['intraday'])} bars of 5 minutes, {len(given['daily'])} days, read {given['read_at']}")
        print(json.dumps(series.facts(given, args.day), indent=2, ensure_ascii=False))
    print(f"{reel.path.name}/data/series.js")
    return 0


def _reelvotes(args, channel) -> int:
    """Count the vote in the comments of an episode of "Nico y la caída" that is up (it only reads),
    and keep the count, with no names, in its votes.json."""
    import json
    from datetime import datetime, timezone

    reel = reels.find(args.reel)
    if not reel.published.is_file():
        raise SystemExit(f"{reel.name} is not on Instagram yet: no instagram.json")
    record = json.loads(reel.published.read_text(encoding="utf-8"))
    if record.get("api") == "facebook":
        key = instagram.facebook_token()
        found = instagram.comments(record["id"], key, instagram._facebook_call)
    else:
        found = instagram.comments(record["id"])
    count = instagram.votes(found) | {"read_utc": datetime.now(timezone.utc).isoformat(timespec="seconds")}
    if record.get("poll"):
        # The poll under the caption counts with the letters written in the comments.
        asked = instagram.poll(record["id"], key)
        count["poll"] = asked
        for letter in instagram.LETTERS:
            count[letter] += asked.get(letter, 0)
        top = sorted(instagram.LETTERS, key=lambda letter: -count[letter])
        count["winner"] = top[0] if count[top[0]] and count[top[0]] > count[top[1]] else ""
        print(f"  the poll: {asked['total']} votes, " + ", ".join(f"{letter} {asked[letter]}" for letter in asked["options"]))
    if nico.MARK in reel.name:
        # The series' record: the count goes in state.json and in the ledger, written by the code.
        state = nico.load()
        if nico.episode(state, reel.name):
            nico.record(state, reel.name, count)
            nico.save(state)
            print(f"  written in series/nico/state.json and series/nico/ledger.md")
    (reel.path / "votes.json").write_text(json.dumps(count, indent=2) + "\n", encoding="utf-8", newline="\n")
    print(f"{reel.name}: " + ", ".join(f"{letter} {count[letter]}" for letter in instagram.LETTERS) + f", of {count['comments']} comments; "
          + (f"{count['winner']} wins" if count["winner"] else "no winner (a tie, or no votes)"))
    for comment in found:
        if not instagram.vote(comment.get("text", "")):
            print(f"  not counted: {comment.get('text', '')[:120]!r}")
    return 0


def _fbtoken(args, channel) -> int:
    """Settle the Facebook token that polls need (docs/reels.md, 'Polls') and say what it reaches."""
    found = instagram.facebook_settle()
    lasts = "does not run out" if not found["expires_at"] else f"runs out at {found['expires_at']} (epoch): it came from a short-lived token"
    print(f"Page {found['page']!r}, Instagram @{found['instagram']} (id {found['id']}); the token {lasts}")
    print("  it can: " + ", ".join(found["scopes"]))
    return 0


def _reelstage(args, channel) -> int:
    """Leave a finished reel where the owner can fetch it, without publishing it: the film in the
    bucket, and its address in the reel's staged.json. For the reels he publishes by hand."""
    import json
    from datetime import datetime, timezone

    reel = reels.find(args.reel)
    channel = reels.voiced(reel, channel)
    if reel.published.is_file():
        print(f"{reel.name} is already on Instagram: {(reel.record() or {}).get('url')}")
        return 1
    found = reels.problems(reel, channel)
    if found:
        print(f"{reel.name} is not fit to publish:")
        for problem in found:
            print(f"  - {problem}")
        return 1
    newest = max(f.stat().st_mtime for f in [reel.script, *(reel.path / "slides").glob("*")])
    if not reel.film().is_file() or reel.film().stat().st_mtime < newest:
        print("The film is missing or older than its script or slides: run 'make reel' first.")
        return 1
    staged = reel.path / "staged.json"
    before = json.loads(staged.read_text(encoding="utf-8")) if staged.is_file() else {}
    if before.get("url"):
        try:
            instagram.unpark(before["url"])
        except Exception as exc:  # noqa: BLE001 - an old copy left behind is not a reason to stop
            print(f"  the earlier copy is still in the bucket ({type(exc).__name__}: {exc})")
    address, _ = instagram.park(reel.film(), channel.instagram_bucket)
    record = before | {"url": address, "staged_utc": datetime.now(timezone.utc).isoformat(timespec="seconds"),
                       "title": scripts.load(reel.script).title}
    staged.write_text(json.dumps(record, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
    print(f"Staged, not published: {address}")
    print(f"  its caption: reels/{reel.name}/caption.txt")
    return 0


def _reelpublished(args, channel) -> int:
    """Write down a reel the owner published by hand: find it on the account by its address, keep
    its id (the vote's count reads it), take the staged film away, tell the portal and post its
    thread on X."""
    import json

    reel = reels.find(args.reel)
    code = instagram.code_of(args.url)
    post = instagram.media(code)
    staged = reel.path / "staged.json"
    before = json.loads(staged.read_text(encoding="utf-8")) if staged.is_file() else {}
    old = reel.record() or {}
    record = {"id": post["id"], "url": post.get("permalink") or args.url, "uploaded_utc": post.get("timestamp", ""), "code": code,
              "title": scripts.load(reel.script).title, "by": "hand"}
    if before.get("x") or old.get("x"):
        record["x"] = before.get("x") or old["x"]
    reels.remember(reel, record)
    if before.get("url"):
        try:
            instagram.unpark(before["url"])
        except Exception as exc:  # noqa: BLE001
            print(f"  the staged film is still in the bucket ({type(exc).__name__}: {exc})")
    staged.unlink(missing_ok=True)
    print(f"Reel: {record['url']}  (id {record['id']})")
    try:
        _posts(argparse.Namespace(to=None), channel)
    except (Exception, SystemExit) as exc:  # noqa: BLE001
        print(f"  the portal was not told of it ({type(exc).__name__}: {exc}): run 'make posts'")
    try:
        _reelx(argparse.Namespace(reel=reel.name, again=False), channel)
    except (Exception, SystemExit) as exc:  # noqa: BLE001
        print(f"  not on X ({type(exc).__name__}: {exc}): run 'make reelx REEL={reel.name}'")
    return 0


def _candles(args, channel) -> int:
    """Read a stock's or an index's daily candles from Yahoo Finance into a reel's data/."""
    reel = reels.find(args.reel)
    given = candles.keep(reel.path, args.symbol, args.start, args.end, also=args.also)
    rows = given["rows"]
    print(f"reels/{reel.name}/data/{candles.files(args.symbol, args.also)}.js: {given['name']} ({given['symbol']}), {len(rows)} days, "
          f"{rows[0][0]} to {rows[-1][0]}, read {given['read_at']}")
    return 0


def _reelpost(args, channel) -> int:
    """Publish a daily reel on Instagram, once, with its caption.txt under it."""
    reel = reels.find(args.reel)
    channel = reels.voiced(reel, channel)
    if reel.published.is_file() and not args.again:
        print(f"{reel.name} is already on Instagram: {(reel.record() or {}).get('url')}  (--again to publish it once more)")
        return 1
    found = reels.problems(reel, channel)
    if found:
        print(f"{reel.name} is not fit to publish:")
        for problem in found:
            print(f"  - {problem}")
        return 1
    newest = max(f.stat().st_mtime for f in [reel.script, *(reel.path / "slides").glob("*")])
    if not reel.film().is_file() or reel.film().stat().st_mtime < newest:
        print("The film is missing or older than its script or slides: run 'make reel' first.")
        return 1
    script = scripts.load(reel.script)
    cuts = render.plan(reel, script, channel, short=True)
    # The cover: the first scene as it stands when its narration ends, with everything on it, sent
    # as a picture of its own (a reel's slides start half empty, and frame 0 is what Instagram
    # would otherwise show in places).
    cover = reels.cover(reel, cuts[0].scene.name) if cuts else None
    # poll.json ({"options": [...]}) puts a poll under the caption, which is its question.
    import json

    asked = reel.path / "poll.json"
    poll = json.loads(asked.read_text(encoding="utf-8"))["options"] if asked.is_file() else None
    part = instagram.publish(reel.film(), reel.caption.read_text(encoding="utf-8").strip(), channel.instagram_bucket,
                             cover_ms=int(cuts[0].spoken * 1000) if cuts else 0, cover=cover, poll=poll)
    if part.get("poll_error"):
        print(f"  it is published WITHOUT its poll: Instagram answered {part['poll_error']}")
    # A reel staged or taken down before keeps its thread on X: it is not posted twice.
    staged = reel.path / "staged.json"
    before = json.loads(staged.read_text(encoding="utf-8")) if staged.is_file() else {}
    reels.remember(reel, {**part, "title": script.title, **({"x": before["x"]} if before.get("x") else {})})
    if nico.MARK in reel.name:
        state = nico.load()
        told = nico.episode(state, reel.name)
        if told is not None:
            told["published"] = part.get("url") or part["id"]
            nico.save(state)
    staged.unlink(missing_ok=True)
    print(f"Reel: {part['url'] or part['id']}")
    if part.get("url_error"):
        print(f"  it is published, but its address could not be read: {part['url_error']}")
    try:
        _posts(argparse.Namespace(to=None), channel)
    except (Exception, SystemExit) as exc:  # noqa: BLE001 - the reel is up: `make posts` tells the portal later
        print(f"  the portal was not told of it ({type(exc).__name__}: {exc}): run 'make posts'")
    # Every reel goes to X too, as a thread with the film (the owner, 2026-11-02).
    try:
        _reelx(argparse.Namespace(reel=reel.name, again=False), channel)
    except (Exception, SystemExit) as exc:  # noqa: BLE001 - the reel is up on Instagram: `make reelx` tries X again
        print(f"  not on X ({type(exc).__name__}: {exc}): run 'make reelx REEL={reel.name}'")
    return 0


def _reelx(args, channel) -> int:
    """A reel's thread on X (x.txt), the film on its first post, once."""
    reel = reels.find(args.reel)
    record = reel.record() or {}
    if record.get("x") and not args.again:
        print(f"{reel.name} is already on X: {record['x']['url']}  (--again to post it once more)")
        return 1
    texts = reel.thread()
    found = ["no x.txt"] if not texts and not reel.thread_file.is_file() else reels.thread_problems(texts)
    if found:
        print(f"{reel.name} cannot go on X:")
        for problem in found:
            print(f"  - {problem}")
        return 1
    if not reel.film().is_file():
        print("The film is missing: run 'make reel' first.")
        return 1
    numbers = xapi.thread(texts, reel.film(), xapi.keys())
    from datetime import datetime, timezone
    record["x"] = {"ids": numbers, "url": f"https://x.com/{channel.x_handle}/status/{numbers[0]}",
                   "posted_utc": datetime.now(timezone.utc).isoformat(timespec="seconds")}
    reels.remember(reel, record)
    print(f"X: {record['x']['url']}  ({len(numbers)} posts)")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="marketmedia", description="The Market Hub's YouTube channel.")
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("new").add_argument("title")
    commands.add_parser("status")
    commands.add_parser("check").add_argument("video", nargs="?")
    drawing = commands.add_parser("frames")
    drawing.add_argument("video")
    drawing.add_argument("--all", action="store_true")
    speaking = commands.add_parser("voice")
    speaking.add_argument("video")
    speaking.add_argument("--dry-run", action="store_true", help="say what would be spoken, and spend nothing")
    commands.add_parser("render").add_argument("video")
    commands.add_parser("kit").add_argument("video")
    remembering = commands.add_parser("published")
    remembering.add_argument("video")
    remembering.add_argument("url")
    remembering.add_argument("--short")
    commands.add_parser("auth")
    uploading = commands.add_parser("upload")
    uploading.add_argument("video")
    uploading.add_argument("--privacy", choices=["private", "unlisted", "public"])
    uploading.add_argument("--again", action="store_true")
    reel = commands.add_parser("instagram")
    reel.add_argument("video", nargs="?")
    reel.add_argument("--check", action="store_true", help="say which account the token is for, and publish nothing")
    reel.add_argument("--again", action="store_true")
    telling = commands.add_parser("story")
    telling.add_argument("story")
    telling.add_argument("--draw", action="store_true", help="draw the page's picture, and publish nothing")
    swiping = commands.add_parser("carousel")
    swiping.add_argument("folder")
    swiping.add_argument("--draw", action="store_true", help="draw the slides' pictures, and publish nothing")
    swiping.add_argument("--again", action="store_true")
    commands.add_parser("posts").add_argument("--to", help="the folder a portal on this machine reads, instead of the portal's Firestore")
    commands.add_parser("xcheck").add_argument("post", nargs="?")
    sending = commands.add_parser("xpost")
    sending.add_argument("post")
    sending.add_argument("--to", help="the folder a portal on this machine reads, instead of the portal's Firestore")
    commands.add_parser("xwho")
    recording = commands.add_parser("xposted")
    recording.add_argument("post")
    recording.add_argument("url")
    recording.add_argument("--to", help="the folder a portal on this machine reads, instead of the portal's Firestore")
    commands.add_parser("xfront").add_argument("--to", help="the folder a portal on this machine reads, instead of the portal's Firestore")
    starting = commands.add_parser("reelnew")
    starting.add_argument("moment", help="open, close, or a few words for a reel asked for by hand")
    starting.add_argument("--date", help="the day, like 2026-11-02 (today if not said)")
    commands.add_parser("reelcheck").add_argument("reel", nargs="?")
    commands.add_parser("longnew").add_argument("reel", help="the reel the owner asked for, whose long video this is")
    filming = commands.add_parser("film")
    filming.add_argument("piece")
    filming.add_argument("--stills", action="store_true", help="only each scene's still, as its narration ends")
    making = commands.add_parser("reel")
    making.add_argument("reel")
    making.add_argument("--dry-run", action="store_true", help="say what would be spoken, and spend nothing")
    posting = commands.add_parser("reelpost")
    posting.add_argument("reel")
    posting.add_argument("--again", action="store_true")
    xing = commands.add_parser("reelx")
    xing.add_argument("reel")
    xing.add_argument("--again", action="store_true")
    commands.add_parser("reelvotes").add_argument("reel")
    commands.add_parser("fbtoken")
    commands.add_parser("reelstage").add_argument("reel")
    done = commands.add_parser("reelpublished")
    done.add_argument("reel")
    done.add_argument("url")
    series_of = commands.add_parser("reeldata")
    series_of.add_argument("reel")
    series_of.add_argument("symbols", nargs="+", help="as Yahoo Finance writes them: ^GSPC ^NDX NVDA CL=F")
    series_of.add_argument("--day", help="the session the facts are about (the last one if not said)")
    reading = commands.add_parser("candles")
    reading.add_argument("reel")
    reading.add_argument("symbol", help="as Yahoo Finance writes it: TSLA, ^GSPC, ^NDX")
    reading.add_argument("start", help="the first day, like 2025-01-02")
    reading.add_argument("end", help="the last day, like 2025-07-10")
    reading.add_argument("--also", action="store_true", help="another stock beside the reel's own: data/candles-<symbol>.js")
    args = parser.parse_args(argv)
    from . import cloud
    cloud.credentials()   # in a cloud session, the Google key comes from the environment
    run = {"new": _new, "status": _status, "check": _check, "frames": _frames, "voice": _voice, "render": _render,
           "kit": _kit, "published": _published, "auth": _auth, "upload": _upload, "instagram": _instagram,
           "story": _story, "carousel": _carousel, "posts": _posts, "xcheck": _xcheck, "xpost": _xpost, "xwho": _xwho, "xposted": _xposted, "xfront": _xfront,
           "reelnew": _reelnew, "longnew": _longnew, "reelcheck": _reelcheck, "reel": _reel, "reelpost": _reelpost, "reelx": _reelx, "candles": _candles, "reeldata": _reeldata, "reelvotes": _reelvotes, "fbtoken": _fbtoken, "reelstage": _reelstage, "reelpublished": _reelpublished, "film": _film}[args.command]
    try:
        return run(args, channels.load())
    except (LookupError, ValueError, FileNotFoundError, PermissionError, RuntimeError, scripts.Invalid, xposts.Invalid) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
