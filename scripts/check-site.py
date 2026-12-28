"""Check the internal links and assets of the generated site."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.references = []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if not value:
                continue
            if name == "id":
                self.ids.add(value)
            if name in {"href", "src"}:
                self.references.append((self.getpos()[0], value))


def check_reference(root, pages, path, reference):
    url = urlsplit(reference)
    if url.scheme or url.netloc:
        return None

    route = unquote(url.path)
    target = path
    if route.startswith("/"):
        target = root / route.lstrip("/")
    elif route:
        target = path.parent / route
    target = target.resolve()
    if target.is_dir():
        target /= "index.html"

    if not target.is_relative_to(root) or not target.is_file():
        return f"cible introuvable : {reference}"
    if target in pages and url.fragment and unquote(url.fragment) not in pages[target].ids:
        return f"ancre introuvable : {reference}"
    return None


def main():
    root = Path("dist").resolve()
    pages = {path: Page(path) for path in root.rglob("*.html")}
    if root / "index.html" not in pages:
        raise SystemExit("Accueil introuvable dans dist/.")

    errors = []
    for path, page in sorted(pages.items()):
        for line, reference in page.references:
            error = check_reference(root, pages, path, reference)
            if error:
                errors.append(f"{path.relative_to(root)}:{line} — {error}")

    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Liens internes et ressources vérifiés sur {len(pages)} pages.")


if __name__ == "__main__":
    main()
