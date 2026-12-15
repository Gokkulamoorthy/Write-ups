"""Check a built GitHub Pages site, including all room links and images."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.links = []
        self.images = []
        self.verification = []
        self.rooms = []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if "id" in attributes:
            anchor = attributes["id"]
            assert anchor not in self.ids, (self.path, "duplicate id", anchor)
            self.ids.add(anchor)
        if tag == "img":
            assert attributes.get("alt", "").strip(), (self.path, "missing alternative text")
            src = unquote(urlsplit(attributes["src"]).path)
            if src.startswith("/Write-ups/"):
                image = (output / src.removeprefix("/Write-ups/")).resolve()
            else:
                image = (self.path.parent / src).resolve()
            assert image.is_relative_to(output) and image.is_file(), (self.path, image)
            self.images.append(image)
        assert tag != "iframe" or not attributes.get("src", "").startswith("https://certs.ine.com/")
        if tag == "a" and "href" in attributes:
            link = urlsplit(attributes["href"])
            if link.scheme == "https" and link.netloc == "certs.ine.com" and not link.path.startswith("/embed/"):
                self.verification.append(link.path)
            if not link.path and link.fragment:
                self.links.append(unquote(link.fragment))
            if "/rooms/" in link.path and not link.netloc:
                self.rooms.append(Path(link.path).name)


output = Path("_site").resolve()
home = Page(output / "index.html")
assert "certificate" in home.ids and home.verification
assert output / "assets/certificates/ejpt.webp" in home.images
assert "templates" not in home.ids
certificate = "assets/certificates/eJPT_Gokkulamoorthy.pdf"
assert certificate in (output / "index.html").read_text()
assert (output / certificate).is_file()
sources = list(Path("write-ups").glob("*.md"))
expected = {path.with_suffix(".html").name for path in sources}
assert expected and expected == set(home.rooms), expected.symmetric_difference(home.rooms)
for name in sorted(expected):
    room = Page(output / "rooms" / name)
    missing = set(room.links) - room.ids
    assert not missing, (name, missing)
print(f"Verified {len(expected)} rooms, section links, local images and certificate image and link.")
