"""Refresh the "Latest writing" list in README.md from the website's RSS feed.

Runs in a daily GitHub Action. Standard library only. Replaces whatever sits between
the writing:start and writing:end markers with the newest posts.
"""
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from pathlib import Path

FEED = "https://rusydiaffan.pages.dev/rss.xml"
LIMIT = 5
README = Path(__file__).resolve().parent.parent / "README.md"


def latest_posts():
    req = urllib.request.Request(FEED, headers={"User-Agent": "profile-readme-updater"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        root = ET.fromstring(resp.read())
    items = []
    for item in root.iter("item"):
        title = (item.findtext("title") or "").strip()
        link = (item.findtext("link") or "").strip()
        date = parsedate_to_datetime(item.findtext("pubDate"))
        items.append((date, title, link))
    items.sort(reverse=True)
    return items[:LIMIT]


def main():
    posts = latest_posts()
    if not posts:
        sys.exit("feed returned no posts; leaving README unchanged")
    lines = [f"- [{title}]({link}) <sub>{date:%b %Y}</sub>" for date, title, link in posts]
    text = README.read_text(encoding="utf-8")
    block = "<!-- writing:start -->\n" + "\n".join(lines) + "\n<!-- writing:end -->"
    new, count = re.subn(r"<!-- writing:start -->.*?<!-- writing:end -->", block, text, flags=re.S)
    if count != 1:
        sys.exit("markers not found exactly once in README.md")
    README.write_text(new, encoding="utf-8")


if __name__ == "__main__":
    main()
