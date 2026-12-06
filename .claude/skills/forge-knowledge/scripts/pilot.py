import json, sys, time
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from forge_kb.convert import convert_book
root = Path(__file__).resolve().parents[4]
cfg = json.load(open(root / "knowledge/books.json", encoding="utf-8"))
slug = sys.argv[1]
book = next(b for b in cfg["books"] if b["slug"] == slug)
pdf = next(p for p in (root / "books").glob("*.pdf") if book["match"].lower() in p.name.lower())
t = time.time()
out = Path(sys.argv[2])
m = convert_book(pdf, book, out)
print(slug, len(m["chapters"]), "capítulos", m["stats"], f"{time.time()-t:.0f}s")
