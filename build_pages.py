"""Assemble the three sites for static hosting under /Lochan-web/."""

import argparse
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parent
BASE = "/Lochan-web"
NICHE = ROOT / "nicheone"
# Only rewrite known local URL roots, leaving external URLs, regexes and
# relative links untouched. The navigation script derives its base at runtime.
LOCAL_URL = re.compile(
    r"""(?<=["'`(])/(?P<root>Home|nicheone|assets|scripts|stylesheets|style\.css|"""
    r"""favicon\.ico|about|blog|gallery|games|my-games|shrines|stickers|toys)(?=[/?#'"`)]|$)"""
)


def pages_url(match):
    prefix = BASE if match["root"] in {"Home", "nicheone"} else BASE + "/nicheone"
    return prefix + match[0]


def build(out):
    professional = ROOT / "professional portfolio" / "dist"
    if not (professional / "index.html").is_file():
        raise SystemExit("Build the professional portfolio with npm run build first.")
    if out.exists() and any(out.iterdir()):
        raise SystemExit("Choose an empty directory for the static build.")
    out.mkdir(parents=True, exist_ok=True)
    shutil.copytree(ROOT / "Home", out / "Home")
    shutil.copytree(professional, out / "professional portfolio")
    for source in NICHE.rglob("*"):
        if not source.is_file():
            continue
        relative = source.relative_to(NICHE)
        target = out / "nicheone" / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        if (source.suffix in {".html", ".css", ".js", ".json", ".md"}
                and relative != Path("scripts/common.js") and "vendor" not in relative.parts):
            text = source.read_text(encoding="utf-8")
            target.write_text(LOCAL_URL.sub(pages_url, text), encoding="utf-8")
        else:
            shutil.copyfile(source, target)
    (out / ".nojekyll").touch()
    # Serve the actual opening in the first response. Resolve assets and both
    # destination links just as if the visitor had opened /Home/ directly.
    home = (out / "Home" / "index.html").read_text(encoding="utf-8")
    (out / "index.html").write_text(
        home.replace("<head>", '<head>\n    <base href="./Home/">', 1), encoding="utf-8")
    for page in out.rglob("*.html"):
        markup = page.read_text(encoding="utf-8")
        markup = re.sub(r"<head\b[^>]*>", r'\g<0><meta name="referrer" content="no-referrer">',
                        markup, count=1, flags=re.I)
        page.write_text(markup, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", nargs="?", type=Path, default=ROOT / "_site")
    build(parser.parse_args().output.resolve())
