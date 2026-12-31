# Shipping Labs — studio intent & site guide

**Source of truth** for what Shipping Labs is, how we sound, what the live site optimizes for, and how flagship pages are built. Read this before authoring copy, briefing agents, or writing social/ads.

**Canonical config:** [`apps/web/src/data/site.ts`](../apps/web/src/data/site.ts) · home copy below hero: [`home-landing.ts`](../apps/web/src/data/home-landing.ts).

**Remediation detail:** [`MESSAGING-AUDIT.md`](MESSAGING-AUDIT.md) — where delivery language still appears on the site and what to say instead.

---

## What customers are buying (lead with this)

Shipping Labs helps businesses **get results in the real world**, not admire process slides. Frame everything around jobs like these:

| Job | Example pains we solve | Live lanes |
|-----|-------------------------|------------|
| **Launch something new** | First app, customer portal, campaign site, MVP in market | Mobile & Web, custom/MVP (when live), chatbot for launch support |
| **Automate work that piles up** | Invoices retyped, support across channels, staff answering the same internal questions | AI & Automation Studio, AI Chatbot Development |
| **Modernize what slows you down** | Legacy only a few people understand, fragile integrations, can’t ship features | Legacy software modernisation |

**Commercial intent (marketing):** help the right visitor **see themselves in a problem we solve** → **book a call or send a proposal** → conversation.  
**Not** “move them to a written scope” on the homepage—that’s how we work, explained on `/how-it-works`, `/pricing`, `/faq`, and the contact form.

---

## Who we are (one paragraph)

**Shipping Labs** is a **product engineering studio** in Mumbai (Andheri), working with teams globally. We design and build **software products, AI automations and workflows, and custom AI products**—so clients launch faster, cut manual work, and modernise systems that slow them down. Present Shipping Labs as **a studio team** (“we”, “our team”). **Never** say founder-led, solo, one person, or the founder’s years of experience on the site — it lowers trust. Clients get direct access to their project team, not an anonymous bench.

**Homepage hero** (`hero.tsx`) is the public version of that sentence. Do not lead the hero with “on your data,” repo ownership, or written scope.

**Domain:** [shipping-labs.in](https://shipping-labs.in) · **Deploy branch:** `develop`.

---

## Messaging hierarchy (critical for agents)

| Tier | Where | What to say |
|------|--------|-------------|
| **1 — Brand** | Hero, footer tagline, About intro, service hub intro, OG/title descriptions, ads, Instagram | **Business outcomes** — launch, automate, modernize, revenue/ops time saved. **Never** lead with repo, milestones, written scope, NDA, or reply SLA. |
| **2 — Proof** | Service heroes, problem tabs, bento summaries, outcome CTAs, case angles | **Specific situations** — “invoices retyped,” “messages until Monday,” “only two people know the core.” Match [`ai-development.ts`](../apps/web/src/data/catalog/flagships/ai-development.ts) / web-mobile heroes. |
| **3 — Process** | `/how-it-works`, `/pricing`, calculators, FAQ, contact aside, inquiry form footer, contracts/legal | **Written scope, planning bands, ownership, handover, NDA, timelines** — appropriate here. Link from Tier 1; don’t paste into headlines. |
| **4 — Delivery sections** | Journey bands, handoff sections, `OwnershipHandover`, legacy cutover copy | **How** we ship (phases, runbooks, cutover). Fine **below the fold** on service pages; journey steps should describe **outcomes per phase**, not “written scope” in step 1. |

**Rule:** If it sounds like procurement or legal, it belongs in **Tier 3–4**, not Tier 1.

**Already strong (copy these patterns):** flagship heroes in `ai-development.ts`, `service-copy/ai-cluster.ts` (chatbot), `web-cloud-qa-cluster.ts` (web/mobile heroes), `design-eng-cluster.ts` (`legacy-modernization` hero).

---

## Voice and copy rules

1. **Plain English** for business owners; “you”; problem/result first.  
2. **Short lines** — headlines ~≤10 words; body sentences mostly ≤18 words.  
3. **Do not use “on your data / built with your data”** as a brand hook anywhere. Say what the AI does (“answers from your guides,” “reads supplier bills”) instead.  
4. **Tool names** in technology/deep sections; not in homepage hero.  
5. **Buttons** = what happens next (book, proposal, explore capabilities).  
6. **No** hub “N pages” counts; **no** vertical `SHIPPING LABS / …` edge labels.

**Never in marketing copy:** “handover,” “your repo / repository,” “code you own,” “written scope.” Ownership is one short FAQ answer only.  
**Avoid as brand hooks:** “written scope first,” “you own the repo,” “milestones you can track,” “handover,” “NDA on request,” “reply within one business day” in heroes, footers, trust strips, or social.

---

## Live information architecture (production)

**Header:** **Services** mega menu + **Pricing** (`NAV_SHOW_PRICING` on; `NAV_HIDDEN_MEGA_MENU_IDS` hides Industries/Technologies).  
**Footer company links:** Start here · How we work · Pricing · About · Contact · FAQ.

**CTAs:** header = “Start here” (→ `/start`, fixed-price entry offers) + “Book a free call” (Calendly). Elsewhere the secondary CTA is “Get a fixed quote” (inquiry form). Demo builds are always labelled “Demo build · sample data” — never presented as client work.

**Live service clusters:** AI and Data · Software Engineering · ERP and CRM · Modernization · Mobile and Web.  
**Archived clusters** (404 in prod unless `VITE_SHOW_ARCHIVED_SERVICE_CLUSTERS=true`): Design & experience, Digital growth — **do not** mention in live brand copy or home bento as active offers.

**Archived catalog:** hire, solutions, DT, case studies, calculators, etc. — `archived-catalog.ts`.

**CTAs:** Calendly (`BookCallButton`), proposal form (`#home-inquiry-form` / contact). Config: `studioBooking` in `site.ts`.

---

## Delivery model (Tier 3 — link, don’t headline)

Consultation → written scope → build in client repo (when agreed) → handover. Planning bands on `/pricing` are **not** quotes. This is **operating reality**, not **brand identity**.

---

## Flagship vs catalog (implementation)

| Layer | Role |
|--------|------|
| `SERVICE_SLUG_COPY` | Heroes, problems, FAQs |
| `getServiceExperience()` | Merges copy + `cluster-templates` journey/bento |
| Flagship `*Experience` | Custom sections when generic UX is weak |
| `DetailView` | Long-form fallback; tighten CTAs to outcomes + link to contact |
| `catalog-xp.css` | `data-catalog-shell`, immersive heroes |

When editing **generic** journeys, fix `cluster-templates.ts` (defaults still bias toward “written scope” / “your repo”).

---

## Repo commands

```bash
cd apps/web && PORT=3000 npm run dev
pnpm catalog:experience-sync
```

---

## For AI agents

1. Read this file + [`MESSAGING-AUDIT.md`](MESSAGING-AUDIT.md) before writing customer-facing copy.  
2. **Tier 1 = outcomes; Tier 3 = scope/repo/SLA.**  
3. Match completed flagships for tone.  
4. Do not commit unless the user asks.

*Last updated: December 2026 — messaging hierarchy fix (outcomes vs delivery mechanics).*