"""Check the HTML and crawler files produced by the marketing build."""

import argparse
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree


class Document(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.meta = {}
        self.links = []
        self.canonicals = []
        self.headings = 0
        self.title = ""
        self.in_title = False
        self.feed(source.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "meta" and ("name" in attrs or "property" in attrs):
            self.meta.setdefault(attrs.get("name", attrs.get("property")), []).append(attrs.get("content", ""))
        elif tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append(attrs["href"])
        elif tag == "a" and "href" in attrs:
            self.links.append(attrs["href"])
        elif tag == "title":
            self.in_title = True
        elif tag == "h1":
            self.headings += 1

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data


def verify(origin, share_origin):
    export = Path(__file__).resolve().parents[1] / "out"
    pages = {
        "/" + path.relative_to(export).as_posix().removesuffix("index.html"): path
        for path in export.rglob("index.html")
        if not any(part.startswith("_") for part in path.relative_to(export).parts)
        and path.relative_to(export).as_posix() != "404/index.html"
    }
    assert "/" in pages and "/guides/" in pages, "Build the marketing app before checking its export."
    titles = set()
    descriptions = set()

    for route, path in pages.items():
        doc = Document(path)
        assert doc.headings == 1 and doc.title, route
        descriptions.add(doc.meta["description"][0])
        titles.add(doc.title)

        assert doc.canonicals == ([origin + route] if origin else []), route
        robots = ", ".join(doc.meta.get("robots", []))
        assert ("noindex" in robots) == (origin is None), route

        expected_share = share_origin or origin
        if expected_share:
            assert doc.meta["og:url"] == [expected_share + route], route
            assert doc.meta["og:image"] == [expected_share + "/ocasio-share.png"], route
            assert doc.meta["twitter:card"] == ["summary_large_image"], route

        for href in doc.links:
            url = urlsplit(href)
            if not url.netloc and not url.scheme and url.path:
                assert url.path in pages, f"Broken link from {route}: {href}"

    assert len(titles) == len(descriptions) == len(pages)
    missing = Document(export / "404.html")
    assert missing.headings == 1 and "noindex" in ", ".join(missing.meta["robots"])
    assert not missing.canonicals

    sitemap = ElementTree.parse(export / "sitemap.xml")
    listed = {node.text for node in sitemap.findall(".//{*}loc")}
    assert listed == ({origin + route for route in pages} if origin else set())

    robots = (export / "robots.txt").read_text()
    assert "Allow: /" in robots
    assert ("Sitemap:" in robots) == (origin is not None)
    if origin:
        assert f"Sitemap: {origin}/sitemap.xml" in robots

    assert (export / "ocasio-share.png").is_file()
    assert (export / "_headers").is_file()
    print(f"Verified {len(pages)} pages, internal links, the branded 404, crawler files and share metadata.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--origin", help="Expected canonical origin for an indexable build.")
    parser.add_argument("--share-origin", help="Expected public origin for preview social sharing.")
    args = parser.parse_args()
    verify(args.origin, args.share_origin)
