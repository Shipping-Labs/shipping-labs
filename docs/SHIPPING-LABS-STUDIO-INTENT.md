# Shipping Labs — studio intent & catalog experience guide

This document is the **source of truth for tone, page architecture, and implementation patterns** for the Shipping Labs marketing site (design, development, AI, growth, cloud, QA). Use it when authoring new service pages, briefing agents, or reviewing whether a page matches the brand.

---

## What Shipping Labs is

**Shipping Labs** is a **design and development studio** (plus marketing and adjacent delivery) that helps businesses ship **real software and digital products**—not slide decks or orphaned mockups.

We combine:

- **Product and UX design** — research, flows, systems, brand-aligned UI  
- **Engineering** — web, mobile, custom software, integrations, modernization  
- **AI and automation** — assistants, workflows, and tooling where they reduce real operational load  
- **Growth and marketing** — when it ties to measurable outcomes (sites, landing pages, SEO, campaigns)  
- **Cloud, QA, and security** — when releases need to be defensible  

**Positioning:** practical, operator-minded, **agency craft without agency fluff**. We speak to founders, product owners, and ops leads who are tired of vendors that over-promise and under-document.

**We are not:** a body shop selling hours, a template reseller, or a “AI will fix everything” shop.

---

## Voice and copy rules

1. **Lead with the business job** — what breaks in the real week, not technology buzzwords.  
2. **Short paragraphs, strong headings** — scannable; no walls of generic SEO text.  
3. **Specific outcomes** — store review, offline sync, redirect maps, role models, cutover plans—not “innovative solutions.”  
4. **Honest scope** — we say what is in/out, what needs an assessment, and when custom is not worth it.  
5. **Ownership** — client owns repo, accounts, and data; we document handover.  
6. **No herd sections** — if a reference layout (e.g. three equal cards) does not fit the service, do not use it.  
7. **Primary keyword once per key placement** — title, H1, intro; natural variants elsewhere (see SEO notes on flagship pages).

**Avoid:** “leverage,” “synergy,” “six ways we…,” “next-gen,” unnamed “team of experts,” fake metrics.

---

## Flagship vs generic catalog pages

| Layer | Role |
|--------|------|
| **`services.json` + indexes** | Routing, SEO fields, internal links, cluster membership (`liveServicePaths`). |
| **`SERVICE_SLUG_COPY`** (`service-copy/*.ts`) | Hero, problems tabs, FAQs, meta — single source for experience sync script. |
| **`getServiceExperience()`** | Merges copy + cluster template (journey, bento, readiness) + per-slug overrides. |
| **Flagship `*Experience` components** | Custom section stack, artifacts, grids — **only where generic UX is too weak**. |
| **`catalog-xp.css`** | Scoped under `body[data-catalog-shell]`; compact header pill; dark/light bands. |
| **`DetailView`** | Fallback long-form catalog content when no experience copy exists. |

**Flagship examples today:**

- `ai-automation-studio` — immersive AI studio  
- `ai-chatbot-development` — offerings + artifacts + types grid + embedded assistant demo  
- `legacy-modernization` — long-form modernization narrative, approaches, handover bridge  
- **Mobile & Web cluster** — `WebMobileServiceExperience` (see below)  
- **Design slugs** — `DesignServiceExperience` + `design-experience-data`  
- **Other services with copy** — `GenericServiceExperience` (problem tabs + journey)

---

## Standard flagship section vocabulary

Not every page uses every section. Pick what earns its place.

| Section | Purpose |
|---------|---------|
| **Immersive hero** | Eyebrow, H1, lede, sub, primary CTA (`BookCallButton`), secondary anchor CTA, optional tagline. |
| **Process strip** | 4–5 numbered steps (Discover → Ship); horizontal on desktop. |
| **Offerings / services** | Numbered tab list + **artifact panel** (mock UI, not lorem circles). |
| **Types / capabilities grid** | 6–9 cells, gradient separators on dark; icon + title + one line. |
| **Problem band** | Tabs + **contextual mockup** per problem id (not generic placeholder). |
| **Benefits / approaches band** | Dark gradient band, centered headline, icon tiles (3×2). |
| **Journey + delivery bento** | `JourneyStorySection` + `StudioBentoItem[]` per slug. |
| **Outcome CTA** | **Max 4 bullets** + primary CTA — conversion moment, not another FAQ. |
| **Handover / conclusion** | Light band: narrative + pillars + optional bridge visual (no laundry-list tech dumps). |
| **FAQ** | Accordion; 8–16 items; link to contact / NDA when relevant. |
| **Where to next** | Related services from `internalLinks`. |
| **Final CTA** | Short headline + contact. |

**Chrome:** `useCatalogChrome(slug)` sets `data-catalog-shell` on `body`. Compact navbar: scroll &gt; ~80px → floating pill (`site-header--compact`).

---

## Mobile and Web cluster (five live flagships)

Slugs:

- `mobile-app-development`  
- `website-development`  
- `web-application-development`  
- `custom-web-development`  
- `landing-pages` (dedicated page; index path `/services/landing-pages`)

Shared component: `WebMobileServiceExperience` + data in `web-mobile-flagship-data.ts`. Per-slug: offerings, types grid, journey steps, delivery bento, outcome CTA, handover copy, problem mockup ids.

---

## Implementation checklist for a new flagship page

1. Add or update **`SERVICE_SLUG_COPY`** for the slug.  
2. Add **`experienceId`** via `pnpm catalog:experience-sync` (or hand-edit `services.json`).  
3. If custom UI: create data module + `*Experience.tsx`, wire in `services.$slug.tsx`.  
4. Import **`catalog-xp.css`** in the experience component.  
5. Override journey/bento/FAQs in **`get-service-experience.ts`** if needed.  
6. Ensure slug is in **`indexes.json`** `liveServicePaths` for the right cluster.  
7. Verify compact header, light-band header contrast (`data-cxp-light-band`), mobile breakpoints.  
8. Meta: title ~60 chars, description ~155 chars, FAQ schema via loader `jsonLd`.

---

## Repo commands

```bash
pnpm dev                    # web + pocketbase
pnpm typecheck
pnpm catalog:experience-sync   # push copy → services.json for slugs in SERVICE_SLUG_COPY
```

---

## For AI agents / future sessions

1. Read this file + the slug’s data module before editing.  
2. Prefer **extending existing CSS classes** (`cxp-*`) over one-off inline styles.  
3. Do **not** commit unless the user asks.  
4. Match **completed flagships** (chatbot, legacy, web-mobile) before inventing new layout species.  
5. When in doubt, **fewer sections, stronger artifacts** beat more generic bullets.

---

*Last updated: catalog flagship pass — Mobile & Web cluster + legacy modernization + AI chatbot patterns.*