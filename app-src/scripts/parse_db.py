#!/usr/bin/env python3
"""Parse NUTRITIONAL_DATABASE_COMPLETE.md → foods.json (v5)
v5 changes:
- All food names and IDs in English
- Adds iodine completeness for all foods
- 9 essential amino acids per food
- Custom SVG icons for: green pepper, red pepper, legumes (bean), olive oil bottle
"""

import json
import re
from pathlib import Path

SRC = Path("/home/claude/db_v3.md")
OUT = Path("/home/claude/foods.json")

NUTRIENT_MAP = {
    "Calories (kcal)": "kcal",
    "Protein (g)": "protein",
    "Carbs (g)": "carbs",
    "Fiber (g)": "fiber",
    "Sugars (g)": "sugars",
    "Total Fat (g)": "fat",
    "Saturated Fat (g)": "satFat",
    "MUFA (g)": "mufa",
    "PUFA (g)": "pufa",
    "Omega-3 (g)": "omega3",
    "Omega-6 (g)": "omega6",
    "Sodium (mg)": "sodium",
    "Potassium (mg)": "potassium",
    "Calcium (mg)": "calcium",
    "Iron (mg)": "iron",
    "Magnesium (mg)": "magnesium",
    "Zinc (mg)": "zinc",
    "Phosphorus (mg)": "phosphorus",
    "Selenium (μg)": "selenium",
    "Iodine (μg)": "iodine",
    "Vitamin A (μg RAE)": "vitA",
    "Vitamin C (mg)": "vitC",
    "Vitamin D (μg)": "vitD",
    "Vitamin E (mg)": "vitE",
    "Vitamin K (μg)": "vitK",
    "Thiamin/B1 (mg)": "vitB1",
    "Riboflavin/B2 (mg)": "vitB2",
    "Niacin/B3 (mg)": "vitB3",
    "Vitamin B6 (mg)": "vitB6",
    "Folate (μg)": "folate",
    "Vitamin B12 (μg)": "vitB12",
    "Choline (mg)": "choline",
}

CATEGORIES = {
    range(1, 9):   "grain",
    range(9, 15):  "vegetable",
    range(15, 19): "fruit",
    range(19, 26): "animal",
    range(26, 28): "legume",
    range(28, 32): "nut",
    range(32, 35): "dairy",
    range(35, 39): "processed",
    range(39, 42): "seaweed",
    range(42, 43): "fat",
    range(43, 45): "grain",
    range(45, 46): "seasoning",
}

# Custom SVG icons (used where emoji is insufficient)
SVG_GREEN_PEPPER = (
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">'
    '<path d="M12 3 C10.5 3 10 4 10 5 L9 5.5 C8.5 5.7 8 6.2 8 7 L8 7.5" '
    'fill="none" stroke="#3a7a2e" stroke-width="1.5" stroke-linecap="round"/>'
    '<ellipse cx="12" cy="14" rx="6" ry="7" fill="#5cb84a"/>'
    '<path d="M9 9 C10 11 9 14 10 17 M14 9 C13 12 14 15 13 18" '
    'fill="none" stroke="#3a7a2e" stroke-width="0.6" opacity="0.6"/>'
    '<ellipse cx="10" cy="11" rx="1.5" ry="2.5" fill="#7dd565" opacity="0.5"/>'
    '</svg>'
)
SVG_RED_PEPPER = (
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">'
    '<path d="M12 3 C10.5 3 10 4 10 5 L9 5.5 C8.5 5.7 8 6.2 8 7 L8 7.5" '
    'fill="none" stroke="#3a7a2e" stroke-width="1.5" stroke-linecap="round"/>'
    '<ellipse cx="12" cy="14" rx="6" ry="7" fill="#d63c2f"/>'
    '<path d="M9 9 C10 11 9 14 10 17 M14 9 C13 12 14 15 13 18" '
    'fill="none" stroke="#a02218" stroke-width="0.6" opacity="0.5"/>'
    '<ellipse cx="10" cy="11" rx="1.5" ry="2.5" fill="#f25a4a" opacity="0.5"/>'
    '</svg>'
)
SVG_FAVA_BEAN = (
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">'
    '<ellipse cx="12" cy="12" rx="6.5" ry="8" fill="#c4a87a" '
    'transform="rotate(-15 12 12)"/>'
    '<path d="M9 7 Q12 12 9 17" fill="none" stroke="#8a7048" '
    'stroke-width="1.2" stroke-linecap="round" transform="rotate(-15 12 12)"/>'
    '<ellipse cx="10" cy="9" rx="1.5" ry="2" fill="#d9c39b" opacity="0.6" '
    'transform="rotate(-15 12 12)"/>'
    '</svg>'
)
SVG_OIL_BOTTLE = (
    '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">'
    '<rect x="10.5" y="2" width="3" height="3" fill="#4a3a28" rx="0.3"/>'
    '<path d="M10.5 5 L10.5 7 Q10.5 7.5 10 8 L9 9 Q8 10 8 11.5 L8 20 '
    'Q8 21.5 9.5 21.5 L14.5 21.5 Q16 21.5 16 20 L16 11.5 '
    'Q16 10 15 9 L14 8 Q13.5 7.5 13.5 7 L13.5 5 Z" '
    'fill="#a8c860" stroke="#5a7028" stroke-width="0.8"/>'
    '<rect x="9" y="13" width="6" height="3.5" fill="#e8e8e8" opacity="0.85" rx="0.4"/>'
    '<text x="12" y="15.8" text-anchor="middle" font-size="2.2" '
    'fill="#4a3a28" font-family="serif" font-weight="bold">OIL</text>'
    '<ellipse cx="10" cy="11" rx="0.6" ry="2" fill="#cde890" opacity="0.5"/>'
    '</svg>'
)

# Custom SVG icons by food_id (now in English)
CUSTOM_SVG_ICONS = {
    "green_pepper":    SVG_GREEN_PEPPER,
    "red_pepper":      SVG_RED_PEPPER,
    "lentils":         SVG_FAVA_BEAN,
    "roasted_edamame": SVG_FAVA_BEAN,
    "olive_oil":       SVG_OIL_BOTTLE,
}

# Food metadata: source name in markdown → (English name, emoji)
META = {
    "POTATOES":                          ("Potato", "🥔"),
    "SWEET POTATOES":                    ("Sweet potato", "🍠"),
    "BROWN RICE":                        ("Brown rice", "🍚"),
    "SUSHI RICE":                        ("Sushi rice", "🍣"),
    "SUSHI RICE WITH SEASONING":         ("Seasoned sushi rice", "🍣"),
    "GNOCCHI":                           ("Gnocchi", "🥟"),
    "WHITE BREAD":                       ("White bread", "🍞"),
    "WHITE BREAD BAGEL":                 ("Bagel", "🥯"),
    "LETTUCE":                           ("Lettuce", "🥬"),
    "CARROTS":                           ("Carrot", "🥕"),
    "ONION":                             ("Onion", "🧅"),
    "GREEN PEPPER":                      ("Green pepper", "🫑"),
    "RED PEPPER":                        ("Red pepper", "🌶️"),
    "GARLIC":                            ("Garlic", "🧄"),
    "CHERRIES":                          ("Cherries", "🍒"),
    "WATERMELON":                        ("Watermelon", "🍉"),
    "MELON":                             ("Melon", "🍈"),
    "MANDARINS":                         ("Mandarin", "🍊"),
    "BONELESS SKINLESS CHICKEN BREAST":  ("Chicken breast", "🍗"),
    "PORK LOIN":                         ("Pork loin", "🥓"),
    "PORK CHEEKS":                       ("Pork cheeks", "🍖"),
    "SEA BASS":                          ("Sea bass", "🐟"),
    "SALMON FILLET":                     ("Salmon", "🍣"),
    "SMOKED SALMON":                     ("Smoked salmon", "🐟"),
    "CANNED PICKLED TUNA":               ("Canned tuna", "🥫"),
    "LENTILS":                           ("Lentils", "🫘"),
    "EDAMAME TOSTADO SIN SAL":           ("Roasted edamame", "🫛"),
    "SUNFLOWER SEEDS":                   ("Sunflower seeds", "🌻"),
    "PUMPKIN SEEDS":                     ("Pumpkin seeds", "🎃"),
    "CASHEWS":                           ("Cashews", "🥜"),
    "ALMONDS":                           ("Almonds", "🌰"),
    "PARMESAN CHEESE":                   ("Parmesan", "🧀"),
    "CURED SHEEP CHEESE":                ("Aged sheep cheese", "🧀"),
    "CURED GOAT CHEESE":                 ("Aged goat cheese", "🧀"),
    "ARRABBIATA SAUCE":                  ("Arrabbiata sauce", "🍅"),
    "SOY SAUCE":                         ("Soy sauce", "🥢"),
    "TXORIZO":                           ("Chorizo", "🌭"),
    "TXISTORRA":                         ("Txistorra", "🌭"),
    "ALGAS NORI":                        ("Nori seaweed", "🌿"),
    "ALGAS WAKAME":                      ("Wakame seaweed", "🌿"),
    "OLIVE OIL":                         ("Olive oil", "🫒"),
    "CORNSTARCH":                        ("Cornstarch", "🌽"),
    "WHEAT FLOUR":                       ("Wheat flour", "🌾"),
    "IODIZED SALT":                      ("Iodized salt", "🧂"),
}

# Standard sizes by food_id (English IDs)
STANDARD_SIZES = {
    "apple":        [("small", 149, "small"), ("medium", 182, "medium"), ("large", 223, "large")],
    "banana":       [("small", 101, "small"), ("medium", 118, "medium"), ("large", 136, "large")],
    "orange":       [("small", 96,  "small"), ("medium", 131, "medium"), ("large", 184, "large")],
    "mandarin":     [("small", 76,  "small"), ("medium", 88,  "medium"), ("large", 120, "large")],
    "cherries":     [("1 cherry", 8, "piece"), ("handful", 80, "handful"), ("1 cup", 154, "cup")],
    "watermelon":   [("slice", 280, "slice"), ("1 cup", 152, "cup"), ("small portion", 150, "small")],
    "melon":        [("slice", 200, "slice"), ("1 cup", 160, "cup"), ("small portion", 150, "small")],
    "potato":       [("small", 170, "small"), ("medium", 213, "medium"), ("large", 369, "large")],
    "sweet_potato": [("small", 60, "small"), ("medium", 130, "medium"), ("large", 180, "large")],
}

# Iodine values (μg/100g) by food_id — English IDs
IODINE_DATA = {
    "potato":              1.0,
    "sweet_potato":        1.0,
    "brown_rice":          2.0,
    "sushi_rice":          1.5,
    "seasoned_sushi_rice": 15.0,
    "gnocchi":             5.0,
    "white_bread":        10.0,
    "bagel":              10.0,
    "cornstarch":          0.5,
    "wheat_flour":        10.0,
    "lettuce":             1.0,
    "carrot":              1.5,
    "onion":               1.0,
    "green_pepper":        1.5,
    "red_pepper":          1.5,
    "garlic":              3.0,
    "cherries":            0.5,
    "watermelon":          0.5,
    "melon":               0.5,
    "mandarin":            1.0,
    "chicken_breast":      7.0,
    "pork_loin":           3.0,
    "pork_cheeks":         3.0,
    "sea_bass":           24.0,
    "salmon":             14.0,
    "smoked_salmon":      10.0,
    "canned_tuna":        10.0,
    "lentils":             2.0,
    "roasted_edamame":     1.5,
    "sunflower_seeds":     1.0,
    "pumpkin_seeds":       1.0,
    "cashews":             1.5,
    "almonds":             2.0,
    "parmesan":           38.0,
    "aged_sheep_cheese":  35.0,
    "aged_goat_cheese":   30.0,
    "arrabbiata_sauce":    2.0,
    "soy_sauce":          10.0,
    "chorizo":            12.0,
    "txistorra":          12.0,
    "nori_seaweed":      232.0,
    "wakame_seaweed":     42.0,
    "olive_oil":           0.0,
    "iodized_salt":     4400.0,
}

# Amino acid profiles per food category (mg per gram of protein)
PROFILES = {
    'meat':         {'his': 38, 'ile': 50, 'leu': 84, 'lys': 89, 'met': 28, 'phe': 42, 'thr': 45, 'trp': 13, 'val': 53},
    'pork':         {'his': 39, 'ile': 49, 'leu': 80, 'lys': 88, 'met': 29, 'phe': 41, 'thr': 47, 'trp': 13, 'val': 53},
    'fish_white':   {'his': 26, 'ile': 45, 'leu': 79, 'lys': 88, 'met': 30, 'phe': 38, 'thr': 43, 'trp': 11, 'val': 50},
    'fish_oily':    {'his': 28, 'ile': 47, 'leu': 81, 'lys': 91, 'met': 30, 'phe': 39, 'thr': 44, 'trp': 11, 'val': 52},
    'cheese_hard':  {'his': 36, 'ile': 55, 'leu': 91, 'lys': 87, 'met': 25, 'phe': 50, 'thr': 35, 'trp': 13, 'val': 62},
    'cheese_soft':  {'his': 32, 'ile': 50, 'leu': 86, 'lys': 80, 'met': 24, 'phe': 47, 'thr': 38, 'trp': 14, 'val': 60},
    'legume':       {'his': 28, 'ile': 43, 'leu': 72, 'lys': 69, 'met':  8, 'phe': 49, 'thr': 35, 'trp':  9, 'val': 49},
    'soy':          {'his': 27, 'ile': 49, 'leu': 80, 'lys': 64, 'met': 13, 'phe': 53, 'thr': 39, 'trp': 14, 'val': 50},
    'wheat':        {'his': 23, 'ile': 35, 'leu': 71, 'lys': 22, 'met': 17, 'phe': 50, 'thr': 28, 'trp': 12, 'val': 43},
    'rice':         {'his': 23, 'ile': 42, 'leu': 84, 'lys': 35, 'met': 22, 'phe': 53, 'thr': 36, 'trp': 13, 'val': 60},
    'nut':          {'his': 27, 'ile': 40, 'leu': 70, 'lys': 35, 'met': 12, 'phe': 51, 'thr': 31, 'trp': 12, 'val': 49},
    'pumpkin_seed': {'his': 26, 'ile': 42, 'leu': 80, 'lys': 41, 'met': 20, 'phe': 57, 'thr': 33, 'trp': 19, 'val': 52},
    'sunflower':    {'his': 25, 'ile': 45, 'leu': 64, 'lys': 45, 'met': 24, 'phe': 56, 'thr': 44, 'trp': 17, 'val': 63},
    'vegetable':    {'his': 21, 'ile': 38, 'leu': 56, 'lys': 56, 'met': 14, 'phe': 38, 'thr': 38, 'trp': 12, 'val': 50},
    'tuber':        {'his': 24, 'ile': 39, 'leu': 58, 'lys': 65, 'met': 19, 'phe': 47, 'thr': 38, 'trp': 14, 'val': 60},
    'fruit':        {'his': 20, 'ile': 28, 'leu': 35, 'lys': 38, 'met': 12, 'phe': 32, 'thr': 26, 'trp':  8, 'val': 30},
    'seaweed':      {'his': 22, 'ile': 47, 'leu': 80, 'lys': 60, 'met': 28, 'phe': 53, 'thr': 53, 'trp': 18, 'val': 70},
    'soy_sauce':    {'his': 28, 'ile': 42, 'leu': 70, 'lys': 60, 'met': 13, 'phe': 50, 'thr': 38, 'trp': 12, 'val': 52},
}

FOOD_PROFILE = {
    'potato':              'tuber',
    'sweet_potato':        'tuber',
    'brown_rice':          'rice',
    'sushi_rice':          'rice',
    'seasoned_sushi_rice': 'rice',
    'gnocchi':             'wheat',
    'white_bread':         'wheat',
    'bagel':               'wheat',
    'wheat_flour':         'wheat',
    'cornstarch':          'rice',
    'lettuce':             'vegetable',
    'carrot':              'vegetable',
    'onion':               'vegetable',
    'green_pepper':        'vegetable',
    'red_pepper':          'vegetable',
    'garlic':              'vegetable',
    'cherries':            'fruit',
    'watermelon':          'fruit',
    'melon':               'fruit',
    'mandarin':            'fruit',
    'chicken_breast':      'meat',
    'pork_loin':           'pork',
    'pork_cheeks':         'pork',
    'sea_bass':            'fish_white',
    'salmon':              'fish_oily',
    'smoked_salmon':       'fish_oily',
    'canned_tuna':         'fish_oily',
    'lentils':             'legume',
    'roasted_edamame':     'soy',
    'sunflower_seeds':     'sunflower',
    'pumpkin_seeds':       'pumpkin_seed',
    'cashews':             'nut',
    'almonds':             'nut',
    'parmesan':            'cheese_hard',
    'aged_sheep_cheese':   'cheese_hard',
    'aged_goat_cheese':    'cheese_soft',
    'arrabbiata_sauce':    'vegetable',
    'soy_sauce':           'soy_sauce',
    'chorizo':             'pork',
    'txistorra':           'pork',
    'nori_seaweed':        'seaweed',
    'wakame_seaweed':      'seaweed',
}

AMINO_KEYS = ["his", "ile", "leu", "lys", "met", "phe", "thr", "trp", "val"]


def get_category(idx):
    for r, cat in CATEGORIES.items():
        if idx in r:
            return cat
    return "other"


def slugify_en(name):
    """English-only slugify: lowercase, replace spaces and special chars with underscores."""
    s = name.lower()
    s = re.sub(r"[^a-z0-9]+", "_", s).strip("_")
    return s


def parse_num(s):
    s = s.strip().replace(",", ".")
    if not s or s == "-":
        return 0.0
    try:
        return float(s)
    except Exception:
        return 0.0


def parse():
    text = SRC.read_text(encoding="utf-8")
    foods = []
    pattern = re.compile(
        r"###\s+(\d+)\.\s+([^\n(]+?)(?:\s*\(([^)]*)\))?\s*\n"
        r"\*\*Typical Serving:\*\*\s+([\d.,]+)\s*(g|ml)\s+\(([^)]+)\)\s*\n"
        r".*?\n((?:\|[^\n]+\n)+)",
        re.DOTALL,
    )

    for m in pattern.finditer(text):
        idx = int(m.group(1))
        name_raw = m.group(2).strip().upper()
        descriptor = (m.group(3) or "").strip()
        serving_qty = parse_num(m.group(4))
        serving_unit = m.group(5)
        serving_desc = m.group(6).strip()
        table = m.group(7)

        if idx == 41:
            continue

        meta_key = name_raw
        if meta_key not in META:
            for k in META:
                if name_raw.startswith(k):
                    meta_key = k
                    break
        en_name, emoji = META.get(meta_key, (name_raw.title(), "🍽️"))

        per100 = {}
        for row in table.strip().split("\n"):
            cells = [c.strip() for c in row.split("|")[1:-1]]
            if len(cells) < 2:
                continue
            label = cells[0]
            if label == "Nutrient" or label.startswith("---"):
                continue
            key = NUTRIENT_MAP.get(label)
            if not key:
                continue
            per100[key] = parse_num(cells[1])

        if not per100:
            continue

        per100.setdefault("iodine", 0.0)
        for k in AMINO_KEYS:
            per100.setdefault(k, 0.0)

        food_id = slugify_en(en_name)

        # Iodine: override from USDA Iodine DB if available
        if food_id in IODINE_DATA:
            per100["iodine"] = IODINE_DATA[food_id]

        # Amino acids computed from protein × profile
        protein = per100.get("protein", 0)
        if protein > 0 and food_id in FOOD_PROFILE:
            prof = PROFILES[FOOD_PROFILE[food_id]]
            for k in AMINO_KEYS:
                per100[k] = round(prof[k] * protein, 1)

        # Icon: emoji by default, custom SVG when configured
        if food_id in CUSTOM_SVG_ICONS:
            icon = {"type": "svg", "value": CUSTOM_SVG_ICONS[food_id]}
        else:
            icon = {"type": "emoji", "value": emoji}

        servings = [
            {"name": serving_desc, "qty": serving_qty, "unit": serving_unit, "type": "default"}
        ]

        if food_id in STANDARD_SIZES:
            existing_names = {s["name"] for s in servings}
            for size_name, size_g, size_type in STANDARD_SIZES[food_id]:
                if size_name not in existing_names:
                    servings.append({
                        "name": size_name, "qty": size_g, "unit": "g", "type": size_type
                    })

        foods.append({
            "id": food_id,
            "name": en_name,
            "category": get_category(idx),
            "icon": icon,
            "emoji": emoji,
            "descriptor": descriptor or None,
            "servings": servings,
            "per100": per100,
            "source": "USDA FoodData Central",
            "order": idx,
        })

    foods.sort(key=lambda f: f["order"])
    for f in foods:
        del f["order"]

    return foods


if __name__ == "__main__":
    foods = parse()
    OUT.write_text(json.dumps(foods, indent=2, ensure_ascii=False))
    print(f"✓ {len(foods)} foods parsed → {OUT}")
    by_cat = {}
    for f in foods:
        by_cat.setdefault(f["category"], []).append(f["name"])
    for cat, names in sorted(by_cat.items()):
        print(f"  {cat}: {len(names)}")

    print(f"\nAll IDs in English: {all(re.match(r'^[a-z0-9_]+$', f['id']) for f in foods)}")
    print("Sample IDs:")
    for f in foods[:5]:
        print(f"  {f['id']:25} {f['name']}")
