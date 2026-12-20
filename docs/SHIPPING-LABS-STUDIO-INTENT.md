# Shipping Labs — studio intent & site guide

**Source of truth** for what Shipping Labs is, how we sound, what the live site optimizes for, and how flagship service pages are built. Read this before authoring copy, designing sections, or briefing agents.

**Canonical config:** [`apps/web/src/data/site.ts`](../apps/web/src/data/site.ts) (contact, CTAs, social, home service rows).

---

## Business intent (one paragraph)

**Shipping Labs** is a small **product engineering studio** in Mumbai serving businesses worldwide. We design and build **AI, web, mobile, and custom software on the client’s data**, with **written scope before heavy build**, **milestones they can track**, and **source code they own**. We are a **hands-on partner** from discovery through launch—not a sales-heavy agency or anonymous offshore bench.

**Primary conversion:** book a discovery call (`BookCallButton` / Calendly) or **submit a proposal** (form on home/contact). Secondary: explore flagship services, then contact.

**Domain:** [shipping-labs.in](https://shipping-labs.in) · **Deploy branch:** `develop`.

---

## Who we speak to

- Founders, operators, and product owners who need **working software**, not decks.
- Non-technical buyers who must understand **outcomes on first read**.
- Teams that care about **ownership, handover, and honest scope**.

**We are not (on the public live site):** a body-shop billboard, template reseller, or “AI fixes everything” vendor. Large archived catalogs (hire, solutions, hundreds of SEO pages) stay in the repo for staging, not in the main story.

---

## Positioning pillars

| Pillar | Meaning on the site |
|--------|---------------------|
| **Built on your data** | AI/chatbots/search/automation use **approved** client content and systems—not generic demos. |
| **Written scope first** | Planning bands and conversation → **scope document** → estimate/build. See `/how-it-works`. |
| **You own the repo** | IP and repository to client when agreed and paid; handover is explicit. |
| **Same people, end to end** | Person on the first call stays close to delivery—no black-box handoff chain. |
| **One partner** | Design, engineering, QA, integrations (and growth where relevant) as one discipline. |
| **Ship and learn** | First version with real users; launch, measure, iterate—not endless strategy. |

**Studio beliefs** (home/about tone): speed without sloppy code; practical decisions; products shaped for launch and iteration. See `studioBeliefs` and About principles in [`about.tsx`](../apps/web/src/routes/about.tsx).

---

## Voice and copy rules

Aligned with the site-wide **plain-English** pass (business owners, not developers, as the default reader).

1. **Speak to “you.”** Start with their problem or result, then how we help.
2. **Short sentences** — mostly under ~18 words; headlines under ~10 words; subtitles under ~25.
3. **Lead with the business job** — what breaks in their week, not stack names.
4. **Tool names** — flagship heroes and company pages stay plain; **technologies** and deep service sections can name stacks for SEO.
5. **Specific outcomes** — cutover plans, store submission, form routing, escalation rules—not “innovative solutions.”
6. **Honest scope** — in/out, assessments, when custom is not worth it.
7. **Buttons say what happens next** — e.g. “Book your slot”, “Submit a proposal”, “Explore what we build”.
8. **No catalog noise** — do not show internal counts like “2 pages” on hub indexes; no vertical side rails (`SHIPPING LABS / …` edge labels).

**Avoid:** leverage, synergy, ship/deploy/pipeline as filler, hype, fake metrics, unnamed “team of experts,” walls of generic SEO.

**Good hero pattern:** eyebrow (category) → H1 (outcome) → lede (how) → sub (proof/detail) → primary + secondary CTA.

---

## Live information architecture (production)

**Header (typical prod):** **Services** mega-menu only. Industries, Technologies, and Pricing are controlled by flags in [`mega-menu.ts`](../apps/web/src/data/mega-menu.ts) (`NAV_HIDDEN_MEGA_MENU_IDS`, `NAV_SHOW_PRICING`).

**Live service clusters** (footer + `/services` hub):

- AI and Data (`ai-automation-studio`, `ai-chatbot-development`, …)
- Modernization (`legacy-modernization`, …)
- Mobile and Web (mobile, website, web app, landing pages, …)

**Archived service clusters** (404 in prod unless `VITE_SHOW_ARCHIVED_SERVICE_CLUSTERS=true`): Design & experience, Digital growth. See [`archived-service-clusters.ts`](../apps/web/src/lib/archived-service-clusters.ts).

**Archived catalog** (hire, solutions, DT, case studies, calculators, careers, HTML sitemap, …): hidden from nav/sitemap XML unless `VITE_SHOW_ARCHIVED_CATALOG=true` or dev. See [`archived-catalog.ts`](../apps/web/src/lib/archived-catalog.ts). Index: `/archive/v1` when visible.

**Footer:** company links from `liveFooterCompanyLinks` + legal (`Privacy`, `Terms`). Social: Instagram, WhatsApp, Facebook (`studioSocialLinks`). `/refund-policy` → redirect to `/terms#payments-and-cancellations`.

**Homepage:** hero layout/animation is treated as **stable**; copy below hero lives in [`home-landing.ts`](../apps/web/src/data/home-landing.ts) and [`site.ts`](../apps/web/src/data/site.ts) service preview rows.

---

## Delivery model (what “how we work” means)

1. **Consultation / discover** — goals, users, first-version must-haves; talk to people who build.
2. **Written scope** — in/out, milestones, acceptance, ownership, running costs (incl. AI when relevant).
3. **Build & check** — repo in client’s name where agreed; reviews, tests, staging.
4. **Launch & handover** — they can run without us; maintenance/next phase scoped separately.

**Pricing page:** **planning bands in USD**, not a quote. Real price = signed scope.

---

## Flagship vs generic catalog pages

| Layer | Role |
|--------|------|
| **`services.json` + indexes** | Routing, SEO, internal links, cluster membership. |
| **`SERVICE_SLUG_COPY`** (`service-copy/*.ts`) | Hero, problems, FAQs, meta — sync via `catalog:experience-sync`. |
| **`getServiceExperience()`** | Copy + cluster template + per-slug overrides. |
| **Flagship `*Experience` components** | Custom sections/artifacts where generic UX is too weak. |
| **`catalog-xp.css`** | Scoped under `body[data-catalog-shell]`; immersive heroes; compact header pill on scroll. |
| **`DetailView`** | Long-form catalog fallback when no experience component. |

**Flagship examples:**

- `ai-automation-studio` — AI studio immersive page  
- `ai-chatbot-development` — offerings, artifacts, assistant demo  
- `legacy-modernization` — modernization narrative + handover  
- **Mobile & Web** — `WebMobileServiceExperience` + `web-mobile-flagship-data.ts`  
- **Design slugs** — `DesignServiceExperience` (archived cluster in prod)  
- **Many slugs with copy** — `GenericServiceExperience`  

`custom-web-development` **301** → `web-application-development`.

---

## Standard flagship section vocabulary

Pick sections that earn their place; do not clone every block on every slug.

| Section | Purpose |
|---------|---------|
| **Immersive hero** | Breadcrumb, eyebrow, H1, lede, sub, `BookCallButton`, secondary anchor CTA. |
| **Process strip** | 4–5 steps (e.g. HOW WE DELIVER); horizontal on desktop. |
| **Offerings / stalls** | Tabbed list + artifact/mock UI (not lorem tiles). |
| **Types / capabilities grid** | 6–9 cells, icon + title + one line. |
| **Problem band** | Tabs + mockup per problem id. |
| **Journey + delivery bento** | `JourneyStorySection` + bento items per slug. |
| **Outcome CTA** | Short bullets + primary CTA. |
| **Handoff** | Light band: what they get in repo/accounts/docs. |
| **FAQ** | Shared accordion (`FaqAccordion`); service FAQ section wrapper. |
| **Final CTA** | Contact / book / proposal. |

**Chrome:** `useCatalogChrome(slug)` sets `data-catalog-shell` on `document.body`. Scroll → compact floating header (`site-header--compact`).

---

## Mobile and Web cluster (five live flagships)

Slugs: `mobile-app-development`, `website-development`, `web-application-development`, `landing-pages`, plus redirects from legacy `custom-web-development`.

Shared: `WebMobileServiceExperience` + `web-mobile-flagship-data.ts`. Per slug: offerings, stalls, types grid, journey, bento, outcome CTA, handoff, FAQs.

---

## Implementation checklist for a new flagship page

1. Add/update **`SERVICE_SLUG_COPY`** for the slug.  
2. Run **`pnpm catalog:experience-sync`** (or update `services.json` + `experienceId`).  
3. Custom UI: data module + `*Experience.tsx`, wire in [`services.$slug.tsx`](../apps/web/src/routes/services.$slug.tsx).  
4. Import **`catalog-xp.css`** in the experience root.  
5. Override journey/bento/FAQs in **`get-service-experience.ts`** if needed.  
6. Add slug to **`liveServicePaths`** for the right cluster in catalog indexes.  
7. Check compact header, light-band contrast, mobile hero backdrop containment.  
8. Meta ~60 char title, ~155 char description; FAQ JSON-LD where applicable.

---

## Key files (quick map)

| Area | Path |
|------|------|
| Site-wide copy & CTAs | `apps/web/src/data/site.ts` |
| Home below-hero SEO | `apps/web/src/data/home-landing.ts` |
| Nav / footer clusters | `apps/web/src/data/mega-menu.ts` |
| Legal body copy | `apps/web/src/data/legal-copy.ts` |
| Archived IA guards | `apps/web/src/lib/archived-catalog.ts`, `archived-service-clusters.ts` |
| Calendly | `apps/web/src/lib/calendly-url.ts`, `BookCallButton` |
| Proposal CTA | `apps/web/src/components/contact/proposal-form-link.tsx` |

---

## Repo commands

```bash
cd apps/web && PORT=3000 npm run dev   # local (Node 22)
pnpm typecheck                         # from monorepo root when wired
pnpm catalog:experience-sync           # push SERVICE_SLUG_COPY → services.json
```

---

## For AI agents / future sessions

1. Read **this file** and the slug’s data module before editing.  
2. Match **tone** and **live IA** — do not surface archived clusters in prod copy paths.  
3. Prefer **existing `cxp-*` classes** over one-off layout species.  
4. **Fewer sections, stronger artifacts** beat generic bullet walls.  
5. **Do not commit** unless the user asks.

---

*Last updated: December 2026 — live IA, plain-English tone, hub UX (no page counts / edge labels), proposal + Calendly CTAs.*