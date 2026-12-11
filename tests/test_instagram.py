import os
from dataclasses import replace

import pytest

from marketmedia import instagram
from marketmedia import script as scripts


class Api:
    """Instagram's API as a reel uses it: it writes down what it is asked, reads the film in a
    few asks, and can refuse a step."""

    def __init__(self, reads=("IN_PROGRESS", "FINISHED"), fails=()):
        self.asked, self.reads, self.fails = [], list(reads), set(fails)

    def __call__(self, method, path, key, **params):
        self.asked.append((method, path, params))
        name = path.rsplit("/", 1)[-1]
        if name in self.fails:
            raise RuntimeError(f"Instagram answered 400: no {name}")
        if name == "me":
            return {"user_id": "178", "username": "the_market_hub_app", "account_type": "MEDIA_CREATOR"}
        if name == "refresh_access_token":
            return {"access_token": "renewed", "expires_in": 5184000}
        if name == "media":
            return {"id": "container"}
        if name == "container":
            return {"status_code": self.reads.pop(0), "status": "the film has no sound"}
        if name == "media_publish":
            return {"id": "reel"}
        return {"permalink": "https://www.instagram.com/reel/Cabc123/", "shortcode": "Cabc123"}


class Bucket:
    """Where a film waits for Instagram to fetch it."""

    def __init__(self):
        self.parked, self.removed = [], 0

    def __call__(self, film, bucket):
        self.parked.append((film.name, bucket))
        return f"https://storage.example/{bucket}/x.mp4", self._remove

    def _remove(self):
        self.removed += 1


@pytest.fixture
def short(video):
    video.build.mkdir()
    video.film(short=True).write_bytes(b"x")
    return video


def _publish(short, api, bucket, **more):
    return instagram.publish(short.film(short=True), "words", "a-bucket", key="k", call=api, park=bucket,
                             wait=lambda seconds: None, **more)


def test_the_caption_carries_the_title_of_the_short_the_sources_and_the_notice(video, channel):
    text = instagram.caption(scripts.load(video.script), channel, "https://youtu.be/abc123XYZ_-")
    assert text.startswith("Profit flat, earnings per share up\n\nA company that buys its own shares")
    assert "The full video is on YouTube: https://youtu.be/abc123XYZ_-" in text
    assert "- The annual report: https://www.sec.gov/report" in text
    assert "not investment advice" in text
    assert text.endswith("#buybacks #earningspershare")


def test_a_caption_with_no_video_yet_names_the_channel(video, channel):
    assert "The full video is on YouTube: The Market Hub." in instagram.caption(scripts.load(video.script), channel)


def test_sources_that_do_not_fit_are_given_by_their_names(video, channel):
    script = scripts.load(video.script)
    long = replace(script, sources=[(f"Report {n}", "https://example.com/" + "a" * 200) for n in range(12)])
    text = instagram.caption(long, channel)
    assert len(text) <= instagram.CAPTION_MAX
    assert "Sources: Report 0; Report 1;" in text and "https://example.com/" not in text
    with pytest.raises(ValueError, match="shorten the description"):
        instagram.caption(replace(long, description="word " * 500), channel)


def test_a_reel_is_published_once_instagram_has_read_the_film(short):
    api, bucket = Api(), Bucket()
    record = _publish(short, api, bucket, cover_ms=4200)
    assert record["cover_ms"] == 4200                          # kept: Instagram's API never says where a reel's cover is
    assert [path for _, path, _ in api.asked] == ["me", "178/media", "container", "container", "178/media_publish", "reel"]
    sent = api.asked[1][2]
    assert sent == {"media_type": "REELS", "video_url": "https://storage.example/a-bucket/x.mp4", "caption": "words",
                    "share_to_feed": True, "thumb_offset": 4200}
    assert api.asked[4][2] == {"creation_id": "container"}
    assert record["url"] == "https://www.instagram.com/reel/Cabc123/" and record["code"] == "Cabc123" and record["id"] == "reel"
    assert bucket.parked == [("short.mp4", "a-bucket")] and bucket.removed == 1


def test_a_film_instagram_cannot_read_is_not_published_and_leaves_the_bucket(short):
    api, bucket = Api(reads=["ERROR"]), Bucket()
    with pytest.raises(RuntimeError, match="the film has no sound"):
        _publish(short, api, bucket)
    assert "178/media_publish" not in [path for _, path, _ in api.asked] and bucket.removed == 1


def test_a_film_instagram_never_finishes_reading_is_not_published(short):
    api, bucket = Api(reads=["IN_PROGRESS"] * instagram.TRIES), Bucket()
    with pytest.raises(RuntimeError, match="nothing was published"):
        _publish(short, api, bucket)
    assert bucket.removed == 1


def test_a_reel_whose_address_cannot_be_read_is_still_remembered(short):
    record = _publish(short, Api(fails={"reel"}), Bucket())
    assert record["id"] == "reel" and record["url"] == "" and "no reel" in record["url_error"]


def test_a_story_is_a_picture_with_no_caption_and_leaves_the_bucket(tmp_path):
    picture = tmp_path / "story.jpg"
    picture.write_bytes(b"x")
    api, bucket = Api(reads=["FINISHED"]), Bucket()
    record = instagram.story(picture, "a-bucket", key="k", call=api, park=bucket, wait=lambda seconds: None)
    assert [path for _, path, _ in api.asked] == ["me", "178/media", "container", "178/media_publish"]
    assert api.asked[1][2] == {"media_type": "STORIES", "image_url": "https://storage.example/a-bucket/x.mp4"}
    assert record["id"] == "reel" and bucket.parked == [("story.jpg", "a-bucket")] and bucket.removed == 1


def test_a_story_instagram_refuses_leaves_the_bucket_and_one_that_is_no_jpeg_is_not_sent(tmp_path):
    picture = tmp_path / "story.jpg"
    picture.write_bytes(b"x")
    api, bucket = Api(fails={"media"}), Bucket()
    with pytest.raises(RuntimeError, match="no media"):
        instagram.story(picture, "a-bucket", key="k", call=api, park=bucket)
    assert bucket.removed == 1
    api = Api()
    with pytest.raises(ValueError, match="not a JPEG or an MP4"):
        instagram.story(tmp_path / "story.png", "a-bucket", key="k", call=api, park=Bucket())
    assert api.asked == []


def test_nothing_is_sent_without_a_bucket(short):
    api = Api()
    with pytest.raises(ValueError, match="bucket"):
        instagram.publish(short.film(short=True), "words", "", key="k", call=api, park=Bucket())
    assert api.asked == []


def test_an_old_token_is_renewed_and_a_fresh_one_is_left_alone(tmp_path, monkeypatch):
    file = tmp_path / "instagram-token.txt"
    monkeypatch.setenv("INSTAGRAM_TOKEN", str(file))
    with pytest.raises(FileNotFoundError):
        instagram.token(Api())
    file.write_text("first\n", encoding="utf-8")
    api = Api()
    assert instagram.token(api) == "first" and api.asked == []
    old = file.stat().st_mtime - 8 * 86400
    os.utime(file, (old, old))
    assert instagram.token(api) == "renewed" and file.read_text(encoding="utf-8") == "renewed\n"
    assert api.asked[0][2]["grant_type"] == "ig_refresh_token"


def test_a_renewal_that_fails_keeps_the_token(tmp_path, monkeypatch):
    file = tmp_path / "instagram-token.txt"
    monkeypatch.setenv("INSTAGRAM_TOKEN", str(file))
    file.write_text("first", encoding="utf-8")
    old = file.stat().st_mtime - 30 * 86400
    os.utime(file, (old, old))
    assert instagram.token(Api(fails={"refresh_access_token"})) == "first"
    assert file.read_text(encoding="utf-8") == "first"


def test_the_command_publishes_the_short_once_and_keeps_what_youtube_has(short, channel, monkeypatch, capsys):
    from argparse import Namespace

    from marketmedia import __main__ as cli
    from marketmedia import youtube
    youtube.remember(short.published, {"url": "https://youtu.be/abc123XYZ_-", "by": "hand"})
    monkeypatch.setattr(cli.videos, "find", lambda name: short)
    monkeypatch.setattr(cli, "_unfit", lambda video, channel: False)
    sent = []

    def publish(film, words, bucket, cover_ms=0):
        sent.append((film.name, words, bucket, cover_ms))
        return {"id": "reel", "url": "https://www.instagram.com/reel/Cabc123/", "code": "Cabc123"}

    monkeypatch.setattr(cli.instagram, "publish", publish)
    told = []
    monkeypatch.setattr(cli, "_posts", lambda args, channel: told.append(args.to) or 0)
    args = Namespace(video="buyback", check=False, again=False)

    assert cli._instagram(args, replace(channel, instagram_bucket="a-bucket")) == 0
    assert told == [None]                                       # the portal's Media page is told of the reel
    film, words, bucket, cover_ms = sent[0]
    assert film == "short.mp4" and bucket == "a-bucket" and cover_ms > 0
    assert "https://youtu.be/abc123XYZ_-" in words
    record = short.record()
    assert record["url"] == "https://youtu.be/abc123XYZ_-" and record["instagram_url"].endswith("/reel/Cabc123/")

    assert cli._instagram(args, channel) == 1                   # it is up: nothing is sent again
    assert "already on Instagram" in capsys.readouterr().out and len(sent) == 1


def test_a_reel_is_up_even_when_the_portal_cannot_be_told(short, channel, monkeypatch, capsys):
    from argparse import Namespace

    from marketmedia import __main__ as cli
    monkeypatch.setattr(cli.videos, "find", lambda name: short)
    monkeypatch.setattr(cli, "_unfit", lambda video, channel: False)
    monkeypatch.setattr(cli.instagram, "publish", lambda film, words, bucket, cover_ms=0: {"id": "reel", "url": "https://www.instagram.com/reel/Cabc123/", "code": "Cabc123", "cover_ms": cover_ms})

    def refused(args, channel):
        raise SystemExit("error: no Google Cloud project.")

    monkeypatch.setattr(cli, "_posts", refused)
    assert cli._instagram(Namespace(video="buyback", check=False, again=False), replace(channel, instagram_bucket="a-bucket")) == 0
    assert "run 'make posts'" in capsys.readouterr().out
    assert short.record()["instagram"]["cover_ms"] > 0          # where its cover is, for the portal


def test_a_carousel_publishes_each_picture_as_a_child_then_the_post_and_leaves_the_bucket(tmp_path):
    pictures = [tmp_path / f"{n}.jpg" for n in (1, 2, 3)]
    for picture in pictures:
        picture.write_bytes(b"x")
    api, bucket = Api(reads=["FINISHED"] * 4), Bucket()
    record = instagram.carousel(pictures, "words", "a-bucket", key="k", call=api, park=bucket, wait=lambda seconds: None)
    made = [params for method, path, params in api.asked if method == "POST" and path.endswith("/media")]
    assert [m.get("is_carousel_item") for m in made] == [True, True, True, None]
    assert made[-1]["media_type"] == "CAROUSEL" and made[-1]["caption"] == "words"
    assert made[-1]["children"] == "container,container,container"
    assert record["id"] == "reel" and record["pictures"] == 3 and record["code"] == "Cabc123"
    assert len(bucket.parked) == 3 and bucket.removed == 3


def test_a_carousel_instagram_refuses_publishes_nothing_and_leaves_the_bucket(tmp_path):
    pictures = [tmp_path / f"{n}.jpg" for n in (1, 2)]
    for picture in pictures:
        picture.write_bytes(b"x")
    api, bucket = Api(reads=["FINISHED", "ERROR"]), Bucket()
    with pytest.raises(RuntimeError):
        instagram.carousel(pictures, "words", "a-bucket", key="k", call=api, park=bucket, wait=lambda seconds: None)
    assert not any(path.endswith("media_publish") for _, path, _ in api.asked) and bucket.removed == 2


def test_a_carousel_of_one_picture_or_of_no_jpegs_is_not_sent(tmp_path):
    one = tmp_path / "1.jpg"
    one.write_bytes(b"x")
    with pytest.raises(ValueError):
        instagram.carousel([one], "words", "a-bucket", key="k", call=Api(), park=Bucket())
    with pytest.raises(ValueError):
        instagram.carousel([one, tmp_path / "2.png"], "words", "a-bucket", key="k", call=Api(), park=Bucket())


def test_a_story_may_be_a_film(tmp_path):
    film = tmp_path / "story-1.mp4"
    film.write_bytes(b"x")
    api, bucket = Api(reads=["FINISHED"]), Bucket()
    instagram.story(film, "a-bucket", key="k", call=api, park=bucket, wait=lambda seconds: None)
    assert api.asked[1][2] == {"media_type": "STORIES", "video_url": "https://storage.example/a-bucket/x.mp4"}
    assert bucket.removed == 1


def test_a_reel_may_bring_its_own_cover_picture(short, tmp_path):
    picture = tmp_path / "cover.jpg"
    picture.write_bytes(b"x")
    api, bucket = Api(), Bucket()
    record = _publish(short, api, bucket, cover_ms=4200, cover=picture)
    assert api.asked[1][2]["cover_url"] == "https://storage.example/a-bucket/x.mp4"
    assert bucket.parked == [("short.mp4", "a-bucket"), ("cover.jpg", "a-bucket")] and bucket.removed == 2
    assert record["cover"] == "cover.jpg"


def test_a_comment_votes_only_when_it_clearly_says_a_or_b():
    assert [instagram.vote(text) for text in ("A", "b!!", "Opción B", "la a, sin duda", "Yo creo que B", "A.", "c", "Voto D", "La C sin dudarlo")] == ["A", "B", "B", "A", "B", "A", "C", "D", "C"]
    assert [instagram.vote(text) for text in ("A mí me parece arriesgado", "Buen vídeo", "", "abc", "de acuerdo contigo")] == ["", "", "", "", ""]


def test_a_vote_counts_once_an_account_its_latest_and_keeps_no_names():
    found = [
        {"username": "ana", "text": "B", "timestamp": "2026-12-11T18:00:00+0000"},
        {"username": "ana", "text": "A", "timestamp": "2026-12-11T16:00:00+0000"},
        {"username": "luis", "text": "Opción A", "timestamp": "2026-12-11T16:05:00+0000"},
        {"username": "eva", "text": "b", "timestamp": "2026-12-11T16:06:00+0000"},
        {"username": "max", "text": "Qué buena serie", "timestamp": "2026-12-11T16:07:00+0000"},
    ]
    assert instagram.votes(found) == {"A": 1, "B": 2, "C": 0, "D": 0, "comments": 5, "winner": "B"}
    assert instagram.votes(found[1:3])["winner"] == "A"
    assert instagram.votes([])["winner"] == "" and instagram.votes(found[2:4])["winner"] == ""


def test_the_comments_of_a_post_are_read_page_by_page():
    pages = [{"data": [{"id": "1", "text": "A"}], "paging": {"cursors": {"after": "x"}, "next": "more"}}, {"data": [{"id": "2", "text": "B"}], "paging": {"cursors": {"after": "y"}}}]
    asked = []

    def call(method, path, key, **params):
        asked.append((path, params.get("after")))
        return pages[len(asked) - 1]

    assert [c["id"] for c in instagram.comments("180", key="k", call=call)] == ["1", "2"]
    assert asked == [("180/comments", None), ("180/comments", "x")]


def test_the_code_in_a_posts_address():
    assert instagram.code_of("https://www.instagram.com/reel/Dgzy-Vvh1I4/") == "Dgzy-Vvh1I4"
    assert instagram.code_of("https://www.instagram.com/the_market_hub_app/reel/AbC_1/?x=1") == "AbC_1"
    assert instagram.code_of("https://www.instagram.com/p/XyZ/") == "XyZ"
    with pytest.raises(ValueError):
        instagram.code_of("https://example.com/reel/abc/")


def test_a_post_published_by_hand_is_found_by_its_code():
    pages = [{"data": [{"id": "1", "shortcode": "aaa", "permalink": "https://www.instagram.com/reel/aaa/"}], "paging": {"cursors": {"after": "n"}}},
             {"data": [{"id": "2", "permalink": "https://www.instagram.com/reel/bbb/", "timestamp": "t"}], "paging": {}}]
    asked = []

    def call(method, path, key, **params):
        asked.append(params.get("after", ""))
        return pages[len(asked) - 1]

    assert instagram.media("bbb", key="k", call=call)["id"] == "2"
    assert asked == ["", "n"]
    with pytest.raises(LookupError):
        instagram.media("zzz", key="k", call=lambda *a, **k: {"data": []})


def test_a_polls_answers_are_checked():
    assert instagram.poll_problems(["Nvidia", "Nebius", "Fondo de chips", "Fondo del Nasdaq 100"]) == []
    assert instagram.poll_problems(["one"])
    assert instagram.poll_problems(["a", "b", "c", "d", "e"])
    assert instagram.poll_problems(["ok", "x" * 26])
    assert instagram.poll_problems(["ok", " "])


def test_a_reel_with_a_poll_goes_through_facebook_login(tmp_path):
    film = tmp_path / "reel.mp4"
    film.write_bytes(b"film")
    asked = []

    def call(method, path, key, **params):
        asked.append((method, path, params))
        if path == "me":
            return {"instagram_business_account": {"id": "IG"}}
        if path == "IG/media":
            return {"id": "C"}
        if path == "C":
            return {"status_code": "FINISHED"}
        if path == "IG/media_publish":
            return {"id": "M"}
        return {"permalink": "https://www.instagram.com/reel/abc/", "shortcode": "abc"}

    record = instagram.publish(film, "¿Qué compra Nico hoy?", "bucket", key="k", poll=["Nvidia", "Nebius"], call=call,
                               park=lambda f, b: ("https://x/film.mp4", lambda: None), wait=lambda s: None, log=lambda m: None)
    sent = next(params for method, path, params in asked if path == "IG/media")
    assert sent["poll_attachment"] == '{"option_a": "Nvidia", "option_b": "Nebius"}'
    assert record["api"] == "facebook" and record["poll"] == ["Nvidia", "Nebius"] and "poll_error" not in record
    with pytest.raises(ValueError):
        instagram.publish(film, "q", "bucket", key="k", poll=["only one"], call=call,
                          park=lambda f, b: ("u", lambda: None), wait=lambda s: None)


def test_a_polls_votes_are_counted_from_its_shares():
    answer = {"poll_attachment": {"option_a": "Nvidia", "option_b": "Nebius", "option_c": "Chips",
                                  "option_a_votes_percentage": 0.5, "option_b_votes_percentage": 0.3,
                                  "option_c_votes_percentage": 0.2, "total_votes": 10}}
    count = instagram.poll("M", key="k", call=lambda *a, **k: answer)
    assert (count["A"], count["B"], count["C"], count["total"]) == (5, 3, 2, 10)
    assert count["options"] == {"A": "Nvidia", "B": "Nebius", "C": "Chips"}
    assert instagram.poll("M", key="k", call=lambda *a, **k: {"poll_attachment": None}) == {"total": 0, "options": {}}
