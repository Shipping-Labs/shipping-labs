#!/usr/bin/env python3
"""
Import hero copy, meta and FAQs from nexzem.com (same owner) into Shipping Labs catalog JSON.
Matches pages by path (e.g. /services/ai-development).
"""

from __future__ import annotations

import json
import re
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
OUT = Path(__file__).resolve().parents[1] / "src" / "data" / "catalog"
BASE = "https://nexzem.com"
SITEMAP = f"{BASE}/sitemap.xml"
UA = "ShippingLabsCatalogSync/1.0 (+internal; same owner)"

REBRAND_PATTERNS: list[tuple[str, str]] = [
    ("Nexzem Technologies", "Shipping Labs"),
    ("Nexzem", "Shipping Labs"),
    ("support@nexzem.com", "hello@shippinglabs.com"),
    ("Get a free consultation today", "Talk to us when you're ready."),
    ("free consultation", "consultation"),
]

CORE_CATALOG_FILES = [
    "services.json",
    "industries.json",
    "technologies.json",
]

FULL_CATALOG_FILES = [
    *CORE_CATALOG_FILES,
    "solutions.json",
    "digital-transformation.json",
    "hire.json",
]


def clean(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip()


def strip_html(text: str) -> str:
    return rebrand(clean(re.sub(r"<[^>]+>", " ", text)))


def parse_list_items(html_chunk: str) -> list[str]:
    items: list[str] = []
    for ul in re.finditer(r"<ul[^>]*>(.*?)</ul>", html_chunk, re.S | re.I):
        for li in re.finditer(r"<li[^>]*>(.*?)</li>", ul.group(1), re.S | re.I):
            line = strip_html(li.group(1))
            if 4 < len(line) < 320:
                items.append(line)
    return items


def parse_content_sections(html: str) -> list[dict]:
    main = re.search(r'id="main"(.*?)</main>', html, re.S | re.I)
    if not main:
        return []

    fragment = re.sub(r"<script[^>]*>.*?</script>", "", main.group(1), flags=re.S | re.I)
    fragment = re.sub(r"<style[^>]*>.*?</style>", "", fragment, flags=re.S | re.I)
    parts = re.split(r"<h2\b[^>]*>", fragment, flags=re.I)
    sections: list[dict] = []

    for part in parts[1:]:
        end = re.search(r"</h2>", part, re.I)
        if not end:
            continue
        heading = strip_html(part[: end.start()])
        if len(heading) < 4:
            continue

        lower = heading.lower()
        if "faq" in lower:
            continue

        body = part[end.end() :]
        paragraphs: list[str] = []
        for p in re.finditer(r"<p[^>]*>(.*?)</p>", body, re.S | re.I):
            text = strip_html(p.group(1))
            if len(text) < 35:
                continue
            if "cookie" in text.lower():
                continue
            paragraphs.append(text)

        items = parse_list_items(body)[:14]
        subsections: list[dict] = []
        for chunk in re.split(r"<h3\b[^>]*>", body, flags=re.I)[1:]:
            end3 = re.search(r"</h3>", chunk, re.I)
            if not end3:
                continue
            sub_heading = strip_html(chunk[: end3.start()])
            sub_body = chunk[end3.end() :]
            sub_paras = [
                strip_html(p.group(1))
                for p in re.finditer(r"<p[^>]*>(.*?)</p>", sub_body, re.S | re.I)
                if len(strip_html(p.group(1))) > 25
            ][:4]
            sub_items = parse_list_items(sub_body)[:8]
            if sub_heading:
                subsections.append(
                    {
                        "heading": sub_heading,
                        "paragraphs": sub_paras,
                        "items": sub_items,
                    }
                )

        kind = "default"
        if "tell us" in lower or "what you" in lower and "building" in lower:
            kind = "cta"
        elif "technolog" in lower and "use" in lower:
            kind = "stack"
        elif "pair with" in lower or "related" in lower:
            kind = "related"
        elif "how " in lower and "run" in lower or "engagement" in lower:
            kind = "process"
        elif "services" in lower or "what you get" in lower:
            kind = "capabilities"
        elif "in depth" in lower or "fits" in lower:
            kind = "depth"

        section_id = re.sub(r"[^a-z0-9]+", "-", lower).strip("-")[:56]
        if not paragraphs and not items and not subsections:
            continue

        sections.append(
            {
                "id": section_id or f"section-{len(sections)}",
                "heading": heading,
                "kind": kind,
                "paragraphs": paragraphs[:10],
                "items": items,
                "subsections": subsections[:10],
            }
        )

    return sections[:16]


def rebrand(text: str) -> str:
    if not text:
        return text
    for old, new in REBRAND_PATTERNS:
        text = text.replace(old, new)
    return text


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=45) as response:
        return response.read().decode("utf-8", errors="replace")


def ld_nodes(data: object) -> list[dict]:
    if isinstance(data, list):
        return [n for n in data if isinstance(n, dict)]
    if isinstance(data, dict):
        if "@graph" in data and isinstance(data["@graph"], list):
            return [n for n in data["@graph"] if isinstance(n, dict)]
        return [data]
    return []


def parse_page(html: str) -> dict:
    scraped: dict = {}

    title_m = re.search(r"<title>(.*?)</title>", html, re.I | re.S)
    if title_m:
        scraped["seoTitle"] = rebrand(clean(re.sub(r"<[^>]+>", "", title_m.group(1))))

    desc_m = re.search(r'<meta name="description" content="([^"]*)"', html, re.I)
    if desc_m:
        scraped["metaDescription"] = rebrand(desc_m.group(1))

    h1_m = re.search(r"<h1[^>]*>(.*?)</h1>", html, re.S | re.I)
    if h1_m:
        scraped["h1"] = rebrand(clean(re.sub(r"<[^>]+>", "", h1_m.group(1))))

    for block in re.finditer(
        r'<script type="application/ld\+json">(.*?)</script>', html, re.S
    ):
        try:
            data = json.loads(block.group(1))
        except json.JSONDecodeError:
            continue
        for node in ld_nodes(data):
            kind = node.get("@type")
            if kind == "Service":
                if node.get("description"):
                    scraped["angle"] = rebrand(node["description"])
                if node.get("name") and "h1" not in scraped:
                    scraped["h1"] = rebrand(str(node["name"]))
            if kind == "FAQPage":
                faqs: list[dict[str, str]] = []
                for item in node.get("mainEntity", []):
                    if not isinstance(item, dict):
                        continue
                    q = rebrand(str(item.get("name", "")).strip())
                    a = rebrand(
                        str(item.get("acceptedAnswer", {}).get("text", "")).strip()
                    )
                    if q and a:
                        if not q.endswith("?"):
                            q = f"{q}?"
                        faqs.append({"q": q, "a": a})
                if faqs:
                    scraped["faqs"] = faqs[:8]

    main = re.search(r'id="main"(.*?)</main>', html, re.S | re.I)
    if main:
        paragraphs: list[str] = []
        for p in re.finditer(r"<p[^>]*>(.*?)</p>", main.group(1), re.S):
            text = rebrand(clean(re.sub(r"<[^>]+>", "", p.group(1))))
            if len(text) < 55:
                continue
            lower = text.lower()
            if "cookie" in lower or "javascript" in lower:
                continue
            paragraphs.append(text)
        if paragraphs:
            scraped["overview"] = paragraphs[0]
            if len(paragraphs) > 1:
                scraped["definition"] = paragraphs[1]
            else:
                scraped["definition"] = paragraphs[0]

    scraped["contentSections"] = parse_content_sections(html)
    return scraped


def normalize_seo_title(title: str, nav_title: str) -> str:
    title = title.split("|")[0].strip() if "|" in title else title
    if "Shipping Labs" not in title:
        return f"{title} | Shipping Labs"
    return title.replace(" | Shipping Labs", f" | Shipping Labs") if title.endswith(
        "Shipping Labs"
    ) else title


def merge(entry: dict, scraped: dict) -> None:
    if scraped.get("h1"):
        entry["h1"] = scraped["h1"]
    if scraped.get("angle"):
        entry["angle"] = scraped["angle"]
    if scraped.get("metaDescription"):
        entry["metaDescription"] = scraped["metaDescription"]
    if scraped.get("seoTitle"):
        entry["seoTitle"] = normalize_seo_title(scraped["seoTitle"], entry["navTitle"])
    if scraped.get("overview"):
        entry["overview"] = scraped["overview"]
    if scraped.get("definition"):
        entry["definition"] = scraped["definition"]
    if scraped.get("faqs"):
        entry["faqs"] = scraped["faqs"]
    if scraped.get("contentSections"):
        entry["contentSections"] = scraped["contentSections"]
    entry["contentSource"] = "nexzem-import"


def scrape_entry(entry: dict, known_urls: set[str]) -> dict | None:
    url = BASE + entry["path"]
    if url not in known_urls:
        return None
    try:
        html = fetch(url)
    except urllib.error.HTTPError as err:
        if err.code == 404:
            return None
        raise
    if re.search(r"\b404\b", html[:2000]) and "not found" in html.lower()[:4000]:
        return None
    return parse_page(html)


def process_file(filename: str, known_urls: set[str], workers: int) -> tuple[str, int, int]:
    path = OUT / filename
    items: list[dict] = json.loads(path.read_text())
    def job(entry: dict) -> tuple[dict, bool]:
        if entry.get("contentSource") == "shipping-labs-original":
            return entry, False
        scraped = scrape_entry(entry, known_urls)
        if scraped:
            merge(entry, scraped)
            return entry, True
        return entry, False

    with ThreadPoolExecutor(max_workers=workers) as pool:
        results = list(pool.map(job, items))
    items = [r[0] for r in results]
    ok = sum(1 for _, hit in results if hit)
    miss = len(results) - ok

    items.sort(key=lambda e: e["path"])
    path.write_text(json.dumps(items, indent=2, ensure_ascii=False) + "\n")
    return filename, ok, miss


def slug_title(slug: str) -> str:
    return slug.replace("-", " ").title()


def parse_case_study(html: str, path: str) -> dict:
    slug = path.rstrip("/").split("/")[-1]
    scraped = parse_page(html)
    h1 = scraped.get("h1") or slug_title(slug)
    summary = scraped.get("overview") or scraped.get("angle") or scraped.get("metaDescription", "")
    outcome = scraped.get("definition") or summary

    client = ""
    m = re.search(r">Client</[^>]+>\s*<[^>]+>([^<]+)<", html, re.I)
    if m:
        client = rebrand(clean(m.group(1)))

    tech: list[str] = []
    m = re.search(r">Stack</[^>]+>\s*<[^>]+>([^<]+)<", html, re.I)
    if m:
        tech = [rebrand(clean(t)) for t in re.split(r",\s*", m.group(1)) if clean(t)]

    for block in re.finditer(
        r'<script type="application/ld\+json">(.*?)</script>', html, re.S
    ):
        try:
            data = json.loads(block.group(1))
        except json.JSONDecodeError:
            continue
        for node in ld_nodes(data):
            if node.get("@type") == "Article":
                if node.get("headline"):
                    h1 = rebrand(str(node["headline"]))
                if node.get("description"):
                    summary = rebrand(str(node["description"]))
    nav = client or slug_title(slug)
    return {
        "path": path,
        "slug": slug,
        "kind": "case-study",
        "navTitle": nav,
        "h1": h1,
        "angle": summary[:240] if summary else h1,
        "seoTitle": f"{nav} Case Study | Shipping Labs",
        "metaDescription": summary[:320] if summary else f"Case study: {h1}",
        "summary": summary,
        "tech": tech or ["Web", "UI"],
        "outcome": outcome[:400] if outcome else summary[:400],
        "clientPlaceholder": client or nav,
        "internalLinks": ["/case-studies", "/contact", "/services"],
        "contentSource": "nexzem-import",
    }


def import_case_studies(known_urls: set[str]) -> int:
    paths = sorted(
        u.replace(BASE, "")
        for u in known_urls
        if u.startswith(f"{BASE}/case-studies/") and u != f"{BASE}/case-studies"
    )
    studies: list[dict] = []
    for path in paths:
        html = fetch(BASE + path)
        studies.append(parse_case_study(html, path))
    out = OUT / "case-studies.json"
    out.write_text(json.dumps(studies, indent=2, ensure_ascii=False) + "\n")
    return len(studies)


def main() -> None:
    workers = 8
    for arg in sys.argv[1:]:
        if arg == "--all":
            continue
        workers = max(1, min(12, int(arg)))

    print("fetching sitemap…")
    sitemap_xml = fetch(SITEMAP)
    known = set(re.findall(r"<loc>(https://nexzem.com[^<]+)</loc>", sitemap_xml))
    print(f"nexzem URLs in sitemap: {len(known)}")

    catalog_files = FULL_CATALOG_FILES if "--all" in sys.argv else CORE_CATALOG_FILES
    for filename in catalog_files:
        name, ok, miss = process_file(filename, known, workers)
        print(f"{name}: imported {ok}, no match {miss}")

    if "--all" in sys.argv:
        count = import_case_studies(known)
        print(f"case-studies.json: imported {count}")

    print("done.")


if __name__ == "__main__":
    main()