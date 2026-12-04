"""Dependency-free static checks for the Alice Malouhi website."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import subprocess

ROOT = Path(__file__).resolve().parents[1]
errors = []


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = Counter()
        self.references = []
        self.aria = []
        self.h1 = 0
        self.lang = ""
        self.title = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        line = self.getpos()[0]
        if attrs.get("id"):
            self.ids[attrs["id"]] += 1
        if tag == "html":
            self.lang = attrs.get("lang", "")
        if tag == "title":
            self.title = True
        if tag == "h1":
            self.h1 += 1
        for key in ("href", "src"):
            if attrs.get(key):
                self.references.append((line, attrs[key]))
        for key in ("aria-controls", "aria-labelledby", "aria-describedby"):
            for target in (attrs.get(key) or "").split():
                self.aria.append((line, key, target))
        if tag == "img" and "alt" not in attrs:
            errors.append(f"{self.path.name}:{line}: image missing alt attribute")

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)


def check_pages():
    pages = {}
    for path in sorted(ROOT.glob("*.html")):
        page = Page(path)
        page.feed(path.read_text(encoding="utf-8"))
        page.close()
        pages[path.resolve()] = page
    if not pages:
        errors.append("No HTML pages found")

    for path, page in pages.items():
        name = path.relative_to(ROOT)
        if not page.lang:
            errors.append(f"{name}: missing HTML language")
        if not page.title:
            errors.append(f"{name}: missing title")
        # Confirmation has mutually exclusive receipt and fallback headings.
        expected = 2 if name.as_posix() == "confirmation.html" else 1
        if page.h1 != expected:
            errors.append(f"{name}: expected {expected} H1, found {page.h1}")
        for value, count in page.ids.items():
            if count > 1:
                errors.append(f"{name}: duplicate ID {value!r}")
        for line, attribute, target in page.aria:
            if target not in page.ids:
                errors.append(f"{name}:{line}: unresolved {attribute}: {target}")
        for line, ref in page.references:
            url = urlsplit(ref)
            if url.scheme or url.netloc:
                continue
            local = unquote(url.path)
            target = ((ROOT / local.lstrip("/")) if local.startswith("/")
                      else (path.parent / local if local else path)).resolve()
            if target.is_dir():
                target = target / "index.html"
            if not target.is_relative_to(ROOT) or not target.is_file():
                errors.append(f"{name}:{line}: missing local resource {ref!r}")
            elif url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
                errors.append(f"{name}:{line}: missing anchor {ref!r}")
    print(f"Checked {len(pages)} HTML pages.")


def check_javascript():
    scripts = sorted(p for p in ROOT.rglob("*.js")
                     if not {".git", "node_modules"}.intersection(p.parts))
    for path in scripts:
        result = subprocess.run(["node", "--check", str(path)], capture_output=True, text=True)
        if result.returncode:
            errors.append(f"{path.relative_to(ROOT)}: {result.stderr.strip()}")
    print(f"Checked syntax of {len(scripts)} JavaScript files.")


if __name__ == "__main__":
    check_pages()
    check_javascript()
    if errors:
        print("\n".join(errors))
        raise SystemExit(1)
    print("All static checks passed.")
