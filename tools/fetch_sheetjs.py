#!/usr/bin/env python3
"""Replace lib/xlsx.full.min.js with the file from the official SheetJS CDN."""
import hashlib, pathlib, urllib.request
URL = "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js"
target = pathlib.Path(__file__).resolve().parent.parent / "lib" / "xlsx.full.min.js"
data = urllib.request.urlopen(URL, timeout=60).read()
if b"0.20.3" not in data:
    raise SystemExit("Unexpected content; nothing replaced.")
old = target.read_bytes()
target.write_bytes(data)
digest = hashlib.sha256(data).hexdigest()
(target.parent / "SHEETJS_SOURCE.txt").write_text(f"{URL}\nsha256 {digest}\n")
print("Replaced. sha256", digest, "| same as previous copy:", old == data)
