#!/usr/bin/env python3
"""Remove unverified social-proof numbers from catalog JSON."""

from __future__ import annotations

import json
import re
from pathlib import Path

CATALOG = Path(__file__).resolve().parents[1] / "src/data/catalog"
FILES = [
    "services.json",
    "industries.json",
    "technologies.json",
    "solutions.json",
    "digital-transformation.json",
    "hire.json",
    "case-studies.json",
]

REPLACEMENTS: list[tuple[re.Pattern[str], str]] = [
    (
        re.compile(
            r"A track record you can check[^.]*\.?\s*",
            re.I,
        ),
        "",
    ),
    (
        re.compile(
            r"Proven delivery (?:record|track record)[^.]*\.\s*",
            re.I,
        ),
        "",
    ),
    (
        re.compile(
            r"Over 150 projects delivered for more than 250 clients[^.]*\.\s*",
            re.I,
        ),
        "",
    ),
    (
        re.compile(
            r"150\+ projects delivered for 250\+ clients[^.]*\.\s*",
            re.I,
        ),
        "",
    ),
    (
        re.compile(
            r"with a 4\.9/5 average client rating\.?\s*",
            re.I,
        ),
        "",
    ),
    (
        re.compile(
            r"across 15\+ industries[^.]*\.\s*",
            re.I,
        ),
        "",
    ),
    (
        re.compile(
            r"Experience across 15\+ industries helps[^.]*\.\s*",
            re.I,
        ),
        "",
    ),
    (
        re.compile(
            r"Our team has delivered projects across 15\+ industries[^.]*\.\s*",
            re.I,
        ),
        "",
    ),
    (
        re.compile(
            r"Our Dehradun team has delivered 150\+ projects for 250\+ clients[^.]*\.\s*",
            re.I,
        ),
        "",
    ),
    (
        re.compile(
            r"\b04 A track record you can check\b[^|]*\|?",
            re.I,
        ),
        "",
    ),
    (
        re.compile(r"R-\s*\d+\s*Proven delivery record\s*", re.I),
        "",
    ),
    (
        re.compile(r"R-\s*\d+\s*Cross-industry experience\s*", re.I),
        "",
    ),
    (
        re.compile(r"R-\s*\d+\s*Broad industry exposure\s*", re.I),
        "",
    ),
]

ITEM_SCRUB = [
    "Built for production from day one",
    "You own everything",
    "Straight answers on feasibility",
    "A track record you can check",
]


def scrub_string(s: str) -> str:
    out = s
    for pat, repl in REPLACEMENTS:
        out = pat.sub(repl, out)
    out = re.sub(r"\s{2,}", " ", out).strip()
    return out


def scrub_obj(obj):
    if isinstance(obj, str):
        return scrub_string(obj)
    if isinstance(obj, list):
        cleaned = [scrub_obj(x) for x in obj]
        if obj and isinstance(obj[0], str):
            return [x for x in cleaned if x and x not in ITEM_SCRUB]
        return cleaned
    if isinstance(obj, dict):
        return {k: scrub_obj(v) for k, v in obj.items()}
    return obj


def main() -> None:
    total = 0
    for name in FILES:
        path = CATALOG / name
        raw = path.read_text()
        if raw != (scrubbed := json.dumps(scrub_obj(json.loads(raw)), indent=2) + "\n"):
            path.write_text(scrubbed)
            total += 1
            print(f"updated {name}")
        else:
            print(f"unchanged {name}")
    print(f"done ({total} files changed)")


if __name__ == "__main__":
    main()