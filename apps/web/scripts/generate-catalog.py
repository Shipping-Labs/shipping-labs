#!/usr/bin/env python3
"""Parse Hostinger prompt parts into typed catalog JSON for the React app."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
PROMPTS = ROOT / "prompts"
OUT = Path(__file__).resolve().parents[1] / "src" / "data" / "catalog"


def clean(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip()


def parse_fields(body: str) -> dict[str, str]:
    fields: dict[str, str] = {}
    for m in re.finditer(
        r"-\s+\*\*([^*]+):\*\*\s*(.+?)(?=\n-\s+\*\*|\n(?=### |\n#### |\n## )|\Z)",
        body,
        re.S,
    ):
        key = m.group(1).strip().lower()
        fields[key] = clean(m.group(2))
    return fields


def parse_pages(text: str, heading_level: str = "###") -> list[dict]:
    """Parse ### `/path` — Title or #### `/path` — Title blocks."""
    pattern = rf"\n{heading_level}\s+`(/[^`]+)`\s*[—\-–]\s*(.+)\n"
    parts = re.split(pattern, text)
    entries: list[dict] = []
    i = 1
    while i + 1 < len(parts):
        path = parts[i].strip()
        title = parts[i + 1].strip()
        body = parts[i + 2] if i + 2 < len(parts) else ""
        body = re.split(rf"\n(?={heading_level} `|## )", body)[0]
        fields = parse_fields(body)
        slug = path.rstrip("/").split("/")[-1]
        entries.append(
            {
                "path": path.rstrip("/") or path,
                "slug": slug,
                "navTitle": title,
                "h1": fields.get("h1", title),
                "angle": fields.get("angle", ""),
                "cover": fields.get("cover", fields.get("first slice", "")),
                "faqsTheme": fields.get("faqs to answer", ""),
                "seoTitle": fields.get("seo title", f"{title} | Shipping Labs"),
                "metaDescription": fields.get("meta description", ""),
                "internalLinks": [
                    p.strip()
                    for p in re.split(r",\s*", fields.get("internal links", ""))
                    if p.strip().startswith("/")
                ],
                "exampleBuilds": fields.get("example builds", ""),
                "extra": {
                    k: v
                    for k, v in fields.items()
                    if k
                    not in {
                        "h1",
                        "angle",
                        "cover",
                        "first slice",
                        "faqs to answer",
                        "seo title",
                        "meta description",
                        "internal links",
                        "example builds",
                    }
                },
            }
        )
        i += 3
    return entries


def attach_service_clusters(text: str, entries: list[dict]) -> list[dict]:
    cluster_label = None
    cluster_anchor = None
    by_path = {e["path"]: e for e in entries}
    for line in text.splitlines():
        m = re.match(r"### Cluster:\s*(.+?)\s*\(`([^`]+)`\)", line)
        if m:
            cluster_label = m.group(1).strip()
            cluster_anchor = m.group(2).strip()
            continue
        m = re.match(r"#### `(/[^`]+)`", line)
        if m and m.group(1) in by_path and cluster_label:
            by_path[m.group(1)]["cluster"] = cluster_label
            by_path[m.group(1)]["clusterAnchor"] = cluster_anchor
    return list(by_path.values())


def dedupe(entries: list[dict]) -> list[dict]:
    seen: set[str] = set()
    out: list[dict] = []
    for e in entries:
        if e["path"] in seen:
            continue
        seen.add(e["path"])
        out.append(e)
    return out


def split_list(raw: str) -> list[str]:
    if not raw:
        return []
    raw = re.sub(r"^(Example builds:\s*|Cover:\s*)", "", raw, flags=re.I)
    parts = re.split(r";\s*|,\s+(?=[A-Z0-9])", raw)
    return [clean(p) for p in parts if clean(p)]


CLUSTER_BENEFIT_TITLES: dict[str, list[str]] = {
    "AI and Data": [
        "Outcomes you can measure",
        "Data handled deliberately",
        "A path past the demo",
        "Cost per request in view",
    ],
    "Mobile and Web": [
        "One product, many surfaces",
        "Performance on real devices",
        "Release cadence you control",
        "Analytics wired in",
    ],
    "Design and Experience": [
        "Flows, not decoration",
        "Research when it matters",
        "Handoff developers can build",
        "Accessibility baked in",
    ],
    "Software Engineering": [
        "Architecture that fits the team",
        "Tests on critical paths",
        "Reviews before merge",
        "Documentation that lasts",
    ],
    "Modernization and Transformation": [
        "Inventory before rewrite",
        "Phased cutover",
        "Risk called out early",
        "Training for your operators",
    ],
    "Digital Growth": [
        "Instrumentation first",
        "Channels tied to product",
        "Experiments with guardrails",
        "Reporting you will open",
    ],
    "Enterprise and Automation": [
        "Integrations that match reality",
        "Roles and permissions mapped",
        "Automation with audit trails",
        "Support playbooks",
    ],
    "Cloud and DevOps": [
        "Infrastructure as code",
        "Environments that match prod",
        "Observability from day one",
        "Cost tags and alerts",
    ],
    "Quality and Security": [
        "Testing tied to releases",
        "Security review in the plan",
        "Regression suites that earn trust",
        "Evidence for stakeholders",
    ],
    "Emerging Tech": [
        "Prototype on real constraints",
        "Compliance named up front",
        "Partner-ready APIs",
        "Exit strategy if priorities shift",
    ],
}

HIRE_BENEFIT_TITLES = [
    "Named people in your tools",
    "Overlap hours agreed in writing",
    "You keep the repository",
    "Replacement path if plans change",
]

STACK_BY_KEYWORD: list[tuple[str, list[str]]] = [
    ("react-native|flutter|mobile|ios|android", ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"]),
    ("wordpress|woocommerce", ["WordPress", "WooCommerce", "PHP", "MySQL"]),
    ("shopify|magento|commerce", ["Shopify", "Liquid", "Node.js", "PostgreSQL"]),
    ("python|django|ml|ai|rag|llm", ["Python", "FastAPI", "PostgreSQL", "OpenAI / Anthropic APIs", "Docker"]),
    ("blockchain|ethereum|solana|web3", ["Solidity", "ethers.js", "Hardhat", "AWS"]),
    ("aws|azure|google-cloud|cloud|devops", ["AWS", "Terraform", "Docker", "Kubernetes", "GitHub Actions"]),
    ("java|dotnet|spring", [".NET", "Java", "Spring", "PostgreSQL"]),
    ("php|laravel", ["PHP", "Laravel", "MySQL", "Redis"]),
    ("hire", ["TypeScript", "GitHub", "Slack", "Linear", "Your cloud account"]),
]


def stack_for(entry: dict, kind: str) -> list[str]:
    blob = f"{entry['path']} {entry['slug']} {entry.get('cover', '')}".lower()
    for pattern, tags in STACK_BY_KEYWORD:
        if re.search(pattern, blob):
            return tags
    if kind == "hire":
        return STACK_BY_KEYWORD[-1][1]
    return ["TypeScript", "React / Next.js", "Node.js", "PostgreSQL", "AWS", "GitHub Actions"]


def benefits_for(entry: dict, kind: str, cover_items: list[str]) -> list[dict[str, str]]:
    if len(cover_items) >= 4:
        titles = CLUSTER_BENEFIT_TITLES.get(
            entry.get("cluster", ""),
            ["Clear first release", "Repository you control", "Senior delivery", "Handover you can run"],
        )
        out: list[dict[str, str]] = []
        for i, item in enumerate(cover_items[:4]):
            title = titles[i] if i < len(titles) else clean(item.split(",")[0][:48])
            out.append({"title": title, "body": item.rstrip(".") + "."})
        return out
    if kind == "hire":
        bodies = [
            "Engineers and designers join your standups, tickets and repos — not a black-box outsource.",
            "US, UK and EU-friendly overlap is documented before the engagement starts.",
            "Work is committed to Git in accounts you admin; we do not hold your product hostage.",
            "If someone is unavailable, we agree a backfill path in the contract.",
        ]
        return [{"title": t, "body": b} for t, b in zip(HIRE_BENEFIT_TITLES, bodies)]
    titles = CLUSTER_BENEFIT_TITLES.get(
        entry.get("cluster", ""),
        ["Clear first release", "Repository you control", "Senior delivery", "Handover you can run"],
    )
    bodies = [
        entry["angle"],
        "Delivery lands in Git with reviews, environments you can access, and notes for your team.",
        "You speak with leads who can answer trade-offs — not a script-only sales desk.",
        "Monitoring, tests and launch checklists are part of the plan, not a surprise line item.",
    ]
    return [{"title": t, "body": b.rstrip(".") + "."} for t, b in zip(titles, bodies)]


def process_for(entry: dict, cover_items: list[str]) -> list[dict[str, str]]:
    if len(cover_items) >= 4:
        steps = []
        for i, item in enumerate(cover_items[:4]):
            label = clean(re.split(r"[;:–—]", item)[0])
            if len(label) > 42:
                label = label[:39] + "…"
            steps.append(
                {
                    "title": label or f"Phase {i + 1}",
                    "body": item,
                }
            )
        return steps
    title = entry["navTitle"]
    return [
        {
            "title": "Discovery call",
            "body": f"Align on whether {title.lower()} fits your roadmap, constraints and success metric.",
        },
        {
            "title": "Written plan",
            "body": "We document what is in the first release, what waits, stack choices and a planning band from /pricing.",
        },
        {
            "title": "Build & review",
            "body": "Design and engineering run in your repository with demos, tests and merge reviews.",
        },
        {
            "title": "Launch & handover",
            "body": "You receive environments, runbooks and optional care — each priced separately if you want it.",
        },
    ]


def use_cases_for(entry: dict, kind: str, cover_items: list[str]) -> list[str]:
    if entry.get("exampleBuilds"):
        built = split_list(entry["exampleBuilds"])
        if built:
            return built[:4]
    title = entry["navTitle"].lower()
    if kind == "industry":
        return [
            f"A product team shipping software for {title} compliance and buyer expectations.",
            f"An operator modernising legacy workflows in {title} without a big-bang rewrite.",
            f"A founder validating a {title} MVP with real users in one region first.",
            f"A vendor integrating with existing {title} stacks your customers already run.",
        ]
    if kind == "solution":
        return [
            f"A launch team that wants a {title} baseline they can brand and extend.",
            f"An agency white-labelling {title} for multiple clients with separate tenants.",
            f"An operator replacing spreadsheets with a {title} workflow.",
            f"A funded startup compressing time-to-market for {title}.",
        ]
    if kind == "hire":
        return [
            f"Capacity for {title} while you recruit a permanent team.",
            f"A pod of {title} embedded in your sprint cadence for a quarter.",
            f"Specialist {title} for a migration or integration project.",
            f"Trial engagement before a longer dedicated contract.",
        ]
    if kind == "technology":
        slug = entry["slug"]
        return [
            f"Greenfield build standardising on {title}.",
            f"Migration from an older stack to {slug.replace('-', ' ')}.",
            f"Performance or cost refactor on an existing {title} codebase.",
            f"Audit and roadmap when {title} skills are missing in-house.",
        ]
    if cover_items:
        return [f"When your roadmap needs: {c.rstrip('.')}." for c in cover_items[:4]]
    return [
        f"A founder launching a product where {title} is core.",
        f"A team unifying vendors under one {title} initiative.",
        f"An operator extending software that already serves customers.",
        f"A leadership group that wants a written plan before committing budget.",
    ]


def deliverables_for(kind: str, entry: dict) -> list[str]:
    if kind == "hire":
        return [
            "Engagement letter with role, hours and communication norms",
            "Onboarding to your repo, tracker and ceremonies",
            "Weekly written status with risks and next steps",
            "Knowledge share so work survives vacations",
            "Clean offboarding with merged PRs and docs",
        ]
    if kind == "industry":
        return [
            "Industry-specific discovery notes",
            "Architecture and compliance considerations documented",
            "First release in your repository",
            "Operator documentation",
            "Optional care retainer scoped separately",
        ]
    base = [
        "Written plan for the first release",
        "Source code in a repository you control",
        "Staging and production environment notes",
        "Automated tests on critical user journeys",
        "Handover session and runbook",
    ]
    if kind == "solution":
        base.insert(1, "Configurable modules listed in the plan")
    return base


def overview_for(entry: dict, kind: str) -> str:
    title = entry["navTitle"]
    angle = entry["angle"]
    if kind == "hire":
        return (
            f"{title} from Shipping Labs means experienced people inside your workflow — same tickets, "
            f"same Git remote, same definition of done. {angle} "
            f"We agree time zones, IP and rates in writing before anyone writes code."
        )
    if kind == "industry":
        return (
            f"Software for {title.lower()} has to respect how that sector buys, regulates and operates. "
            f"{angle} "
            f"We combine product engineering with discovery so the first release is credible to your buyers."
        )
    if kind == "solution":
        return (
            f"Our {title.lower()} work starts from a proven baseline you can brand, host and extend. "
            f"{angle} "
            f"Modules, integrations and launch tasks are listed in a written plan before build."
        )
    if kind == "technology":
        return (
            f"{title} is a stack choice — not a guarantee of outcomes. "
            f"{angle} "
            f"We pair engineering in this stack with the product and infrastructure decisions around it."
        )
    if kind == "digital-transformation":
        return (
            f"Transformation in this context is a sequence of shippable changes, not a multi-year slide deck. "
            f"{angle} "
            f"Each phase has owners, risk notes and a measurable checkpoint."
        )
    return (
        f"{title} at Shipping Labs is product work: discovery, build, launch and handover in your repository. "
        f"{angle} "
        f"We document the first release, what waits, and how you will know it worked."
    )


def definition_for(entry: dict, kind: str) -> str:
    overview = overview_for(entry, kind)
    title = entry["navTitle"]
    return (
        f"{overview} "
        f"When teams ask about {title.lower()}, we answer with what is in the first version, "
        f"what is explicitly out, and which planning band on /pricing is realistic — then we build."
    )


def faq_from_themes(themes: str, page_title: str, entry: dict | None = None) -> list[dict[str, str]]:
    themes_list = [clean(t) for t in re.split(r";\s*", themes) if clean(t)]
    answers = {
        "cost": (
            "Planning bands on /pricing are ranges for a first conversation, not a quote. "
            "A written scope is what turns a band into an estimate."
        ),
        "planning bands": (
            "We use four USD planning bands: $10k–$25k, $25k–$50k, $50k–$100k and $100k+. "
            "They help frame size. A written scope is the real estimate."
        ),
        "ownership": (
            "For paid work, you own the code and IP unless a contract says otherwise. "
            "Work lands in a repository you control."
        ),
        "ip": (
            "You own the paid work product — code, prompts and configuration produced for you — "
            "unless we agree something different in writing."
        ),
        "nda": (
            "We can sign an NDA before a detailed conversation. Ask on the consultation form."
        ),
        "time zone": (
            "The studio is based in India and works with founders and teams in the US, UK, EU and elsewhere. "
            "Overlap windows are agreed in the written way of working."
        ),
        "privacy": (
            "Data handling is scoped before build. We design for access control, audit logs and the "
            "regulations you name — without inventing certifications we do not hold."
        ),
    }
    faqs: list[dict[str, str]] = []
    for theme in themes_list[:6]:
        q = theme[0].upper() + theme[1:] if theme else page_title
        if not q.endswith("?"):
            q = f"{q}?"
        lower = theme.lower()
        a = None
        for key, ans in answers.items():
            if key in lower:
                a = ans
                break
        if a is None:
            a = (
                f"For {page_title.lower()}, we start with a consultation, then a written scope that "
                f"names what is in, what is out, and how we will measure done. "
                f"Book a consultation and we will answer this in the context of your product."
            )
        faqs.append({"q": q, "a": a})

    # Always ensure cost + ownership FAQs
    texts = " ".join(f["q"].lower() for f in faqs)
    if "planning" not in texts and "cost" not in texts and "price" not in texts and "band" not in texts:
        faqs.append(
            {
                "q": "What does this typically cost?",
                "a": answers["planning bands"],
            }
        )
    if "own" not in texts and "ip" not in texts:
        faqs.append(
            {
                "q": "Who owns the code and IP?",
                "a": answers["ownership"],
            }
        )
    return faqs[:8]


def enrich(entries: list[dict], kind: str) -> list[dict]:
    for e in entries:
        e["kind"] = kind
        cover_items = split_list(e.get("cover", ""))
        if not cover_items and e.get("exampleBuilds"):
            cover_items = split_list(e["exampleBuilds"])
        e["coverItems"] = cover_items[:8]
        e["overview"] = overview_for(e, kind)
        e["benefits"] = benefits_for(e, kind, cover_items)
        e["process"] = process_for(e, cover_items)
        e["useCases"] = use_cases_for(e, kind, cover_items)
        e["deliverables"] = deliverables_for(kind, e)
        e["stack"] = stack_for(e, kind)
        e["faqs"] = faq_from_themes(e.get("faqsTheme", ""), e["navTitle"], e)
        e["definition"] = definition_for(e, kind)
    return entries


def write_json(name: str, payload) -> None:
    path = OUT / name
    path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n")
    print(f"wrote {path.relative_to(ROOT)} ({len(payload) if isinstance(payload, list) else 'obj'})")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)

    p2a = (PROMPTS / "part-2a.md").read_text()
    p2b = (PROMPTS / "part-2b.md").read_text()
    services = dedupe(parse_pages(p2a + "\n" + p2b, "####"))
    services = attach_service_clusters(p2a + "\n" + p2b, services)
    services = enrich(services, "service")

    p3 = (PROMPTS / "part-3.md").read_text()
    # Industries and DX use ### ; solutions use #### in some files — try both
    industries = enrich(
        dedupe(
            [e for e in parse_pages(p3, "###") if e["path"].startswith("/industries/")]
        ),
        "industry",
    )
    dx = enrich(
        dedupe(
            [
                e
                for e in parse_pages(p3, "###")
                if e["path"].startswith("/digital-transformation/")
            ]
        ),
        "digital-transformation",
    )
    solutions = enrich(
        dedupe(
            [e for e in parse_pages(p3, "###") if e["path"].startswith("/solutions/")]
            + [e for e in parse_pages(p3, "####") if e["path"].startswith("/solutions/")]
        ),
        "solution",
    )

    p4a = (PROMPTS / "part-4a.md").read_text()
    hire_all = dedupe(parse_pages(p4a, "####") + parse_pages(p4a, "###"))
    hire = enrich(
        [e for e in hire_all if e["path"].startswith("/hire-developers/")],
        "hire",
    )

    p4b = (PROMPTS / "part-4b.md").read_text()
    technologies = enrich(
        dedupe(
            [
                e
                for e in parse_pages(p4b, "####") + parse_pages(p4b, "###")
                if e["path"].startswith("/technologies/")
            ]
        ),
        "technology",
    )

    # Filled by scripts/import-nexzem-content.py from nexzem.com case studies.
    case_studies: list[dict] = []

    clusters: dict[str, list[dict]] = {}
    for s in services:
        key = s.get("cluster") or "Services"
        clusters.setdefault(key, []).append(
            {"title": s["navTitle"], "path": s["path"], "angle": s["angle"]}
        )

    write_json("services.json", services)
    write_json("industries.json", industries)
    write_json("solutions.json", solutions)
    write_json("digital-transformation.json", dx)
    write_json("hire.json", hire)
    write_json("technologies.json", technologies)
    write_json("case-studies.json", case_studies)
    service_clusters = []
    for label, items in clusters.items():
        anchor = next(
            (s.get("clusterAnchor") for s in services if s.get("cluster") == label),
            f"/services#{label.lower().replace(' ', '-')}",
        )
        service_clusters.append({"label": label, "anchor": anchor, "items": items})

    write_json(
        "indexes.json",
        {
            "serviceClusters": service_clusters,
            "counts": {
                "services": len(services),
                "industries": len(industries),
                "solutions": len(solutions),
                "digitalTransformation": len(dx),
                "hire": len(hire),
                "technologies": len(technologies),
                "caseStudies": len(case_studies),
            },
        },
    )

    print(
        "totals",
        {
            "services": len(services),
            "industries": len(industries),
            "solutions": len(solutions),
            "dx": len(dx),
            "hire": len(hire),
            "technologies": len(technologies),
        },
    )


if __name__ == "__main__":
    main()
