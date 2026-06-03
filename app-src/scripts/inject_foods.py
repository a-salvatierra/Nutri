#!/usr/bin/env python3
"""
Inject foods.json into src/NutriApp.jsx as the SEED_FOODS literal.

Use this if you edit `scripts/foods.json` manually and want to embed
the new data into the app source. After running, rebuild with `npm run build`.

Usage:
    python3 scripts/inject_foods.py
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).parent.parent
FOODS = ROOT / "scripts" / "foods.json"
APP = ROOT / "src" / "NutriApp.jsx"

foods = json.loads(FOODS.read_text(encoding="utf-8"))
seed_lines = [
    "  " + json.dumps(f, ensure_ascii=False, separators=(",", ":")) + ","
    for f in foods
]
seed_literal = "[\n" + "\n".join(seed_lines) + "\n]"

code = APP.read_text(encoding="utf-8")

# Replace existing SEED_FOODS array
pattern = re.compile(r"const SEED_FOODS = \[[\s\S]*?\n\];", re.MULTILINE)
new_block = f"const SEED_FOODS = {seed_literal};"

if pattern.search(code):
    code = pattern.sub(new_block, code, count=1)
    APP.write_text(code, encoding="utf-8")
    print(f"✓ Injected {len(foods)} foods into src/NutriApp.jsx")
else:
    print("✗ SEED_FOODS array not found in src/NutriApp.jsx")
    print("  Make sure the file has the line: const SEED_FOODS = [...];")
