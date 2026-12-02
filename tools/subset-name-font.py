"""
Rebuilds fonts/jason-handwriting-8-names.woff — the Chinese handwriting
font used for the character names on the Splatoon cards (Chinese mode).

The full font (清松手寫體8) is ~8 MB because it has thousands of
characters. The cards only need the characters in the names, so this
script cuts it down to just those (a few dozen KB).

Run it again whenever you add or rename a character in Chinese
(a character that isn't in the file shows in a fallback font).

How to run (from the hazy-hollow folder):
  1. Once: pip install fonttools
  2. Once: download JasonHandwriting8.ttf from
     https://github.com/jasonhandwriting/JasonHandwriting
     (free, SIL Open Font License) and keep it somewhere OUTSIDE this
     site folder, e.g. your Downloads.
  3. python tools/subset-name-font.py "C:/Users/you/Downloads/JasonHandwriting8.ttf"
"""
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

SITE = Path(__file__).resolve().parent.parent
DATA = SITE / "data" / "oc-splatoon-zhtw.js"
OUT = SITE / "fonts" / "jason-handwriting-8-names.woff"

# always included: letters, digits and a few symbols (for names like "RJ")
EXTRA = ("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
         "0123456789 .-'&?")


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    source = Path(sys.argv[1])

    text = DATA.read_text(encoding="utf-8")
    names = re.findall(r'\bname\s*:\s*"([^"]*)"', text)
    chars = "".join(sorted(set("".join(names) + EXTRA)))

    cmap = TTFont(source).getBestCmap()
    missing = [c for c in chars if not c.isspace() and ord(c) not in cmap]

    options = subset.Options()
    options.flavor = "woff"
    font = subset.load_font(str(source), options)
    subsetter = subset.Subsetter(options)
    subsetter.populate(text=chars)
    subsetter.subset(font)
    OUT.parent.mkdir(exist_ok=True)
    subset.save_font(font, str(OUT), options)

    print(f"{len(names)} names, {len(chars)} characters -> {OUT} ({OUT.stat().st_size // 1024} KB)")
    if missing:
        print("Not in this font (these fall back to the regular font):", "".join(missing))


if __name__ == "__main__":
    main()
