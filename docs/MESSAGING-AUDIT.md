# Messaging audit — delivery mechanics vs business outcomes

This maps **where “scope / repo / handover / SLA” language lives** in `apps/web`, whether it belongs there, and **concrete replacement direction**. Use with [`SHIPPING-LABS-STUDIO-INTENT.md`](SHIPPING-LABS-STUDIO-INTENT.md).

---

## Summary

| Area | Verdict |
|------|--------|
| Flagship service **heroes** (AI studio, chatbot, web/mobile, legacy) | **Good** — outcome-led. Keep as templates. |
| **Home** hero, meta, bento, contact lede, landing steps | **Too much Tier 3** on Tier 1 surfaces — fix first. |
| **About** principles + meta | Entirely process/ownership — rewrite to outcomes + how we partner. |
| **TrustBar** (`trustPromises`) | SLA + repo + NDA on every services index, contact, pricing, how-it-works — **move off marketing strip**. |
| **`/services` hub** intro + SEO | Ends with “written scope” — use outcome CTA. |
| **Footer** tagline | “hand over code you own” — outcome tagline. |
| **`cluster-templates.ts`** default journey | Step 1 “Written scope before build”, step 3 “your repo” — bleeds into all `GenericServiceExperience` pages. |
| **`studio-bento.ts`** | Whole tiles “Scope before code” / “Launch, handoff” are **process as product**. |
| **`/how-it-works`, `/pricing`, `/faq`, contact, inquiry form** | **Correct** home for scope, bands, ownership, NDA, 48h estimate. |
| **Handover / journey ledes** on flagships | OK **late** on page; rewrite ledes that open with “Written scope, …”. |
| **Archived** hire/solutions/DT + `services.json` bulk | Hundreds of legacy lines — ignore for live brand; fix only `liveServicePaths` slugs. |

---

## Tier 1 — Fix (brand surfaces)

### Homepage

| File | Current (essence) | Replace with (direction) |
|------|-------------------|---------------------------|
| [`hero.tsx`](../apps/web/src/components/home/hero.tsx) | “clear milestones… full ownership of the source code” | Tie to **launch / automate / modernize** on your data—e.g. “cut manual ops, ship a first version customers use, and replace systems that slow you down.” |
| [`home.tsx`](../apps/web/src/routes/home.tsx) `meta` | “Written scope first, code you own” | “AI features, chatbots, web and mobile apps on your data—built to launch.” |
| [`studio-bento.ts`](../apps/web/src/data/studio-bento.ts) `strategy` tile | “Scope before code” + milestones + repository day one | Rename to **“First version, clear cut”** — what v1 **does for the business** (one workflow live, one channel automated), link mentally to `/how-it-works` in body if needed, not tile title. |
| [`studio-bento.ts`](../apps/web/src/data/studio-bento.ts) `full-stack` tile | “handover session… run without us” | **“Go live in production”** — staging, monitoring, launch support; handover detail on how-it-works only. |
| [`home-landing.ts`](../apps/web/src/data/home-landing.ts) `homeLandingSteps` Build/Launch | “your repository”, “hand over the repo” | “We build and test against real scenarios” / “We help you launch and train your team”—no repo in home process strip. |
| [`home-landing.ts`](../apps/web/src/data/home-landing.ts) `homeContactLede` | business day + 48h written estimate | “We'll reply with clear next steps” — SLAs stay on **contact** page + form fine print. |

### Company + global chrome

| File | Current | Replace with |
|------|---------|--------------|
| [`site-footer.tsx`](../apps/web/src/components/site-footer.tsx) | “hand over code you own” | Outcome tagline, e.g. “AI and software on your data—built to launch and automate real work.” |
| [`about.tsx`](../apps/web/src/routes/about.tsx) `meta` | “clear scope and code you own” | “AI, web, and mobile products on your data—from Mumbai, for teams worldwide.” |
| [`about.tsx`](../apps/web/src/routes/about.tsx) intro | “agreed milestones and full source ownership” | “products that launch and stay maintainable”—ownership one line linking to `/how-it-works`. |
| [`about.tsx`](../apps/web/src/routes/about.tsx) `principles` | All four are scope/repo/milestones/black-box | e.g. start from **business problem**; **direct access** to builders; **right-sized first version**; **plain-language plans** (link to how-we-work for contracts). |
| [`services.tsx`](../apps/web/src/routes/services.tsx) | intro ends “book… for a written scope”; meta has repository | intro: “Pick the lane closest to your problem—then book a call.” Meta: outcome keywords, no scope/repo. |

### Trust strip (high blast radius)

| File | Current | Replace with |
|------|---------|--------------|
| [`catalog/index.ts`](../apps/web/src/data/catalog/index.ts) `trustPromises` | NDA, IP/repo, 1 business day, 48h estimate | **Outcome strip**, e.g. “On your data & systems” · “First versions for real users” · “Automate ops—not slide decks” · “Phased when risk is high”. Keep SLA/repo in **contact** + **FAQ** only. |

`TrustBar` is used on: [`index-page.tsx`](../apps/web/src/components/catalog/index-page.tsx) (`/services`), [`detail-view.tsx`](../apps/web/src/components/catalog/detail-view.tsx), [`contact.tsx`](../apps/web/src/routes/contact.tsx), [`how-it-works.tsx`](../apps/web/src/routes/how-it-works.tsx), [`pricing.tsx`](../apps/web/src/routes/pricing.tsx), case studies.

**Optional split:** `trustOutcomes` for marketing pages + keep `trustProcess` only on contact/how-it-works/pricing.

---

## Tier 2 — Tune (shared templates & SEO tails)

| File | Issue | Fix |
|------|--------|-----|
| [`cluster-templates.ts`](../apps/web/src/data/catalog/flagships/cluster-templates.ts) `ENGINEERING_JOURNEY` | Step 1 scope, step 3 “repositories you control” | Phase labels = **outcome per stage** (align problem → slice → prove in staging → go-live). Repo/scope one FAQ or how-it-works link. |
| [`cluster-templates.ts`](../apps/web/src/data/catalog/flagships/cluster-templates.ts) `readiness` copy | “From written scope to repository you control” | Readiness = **“What we need from you to start”** (access, decisions, sample data)—not brand. |
| [`web-mobile-flagship-data.ts`](../apps/web/src/data/catalog/flagships/web-mobile-flagship-data.ts) journey ledes | “Written scope, device-ready builds…” / “written milestones” | “Device-ready builds, staged rollout, operators trained”—drop “written scope” from lede. |
| [`service-copy/ai-cluster.ts`](../apps/web/src/data/catalog/flagships/service-copy/ai-cluster.ts) meta | “Scoped by Shipping Labs” / “written scope from Shipping Labs” | SEO: describe **bot/automation outcome**; scope belongs in FAQ. |
| [`detail-view.tsx`](../apps/web/src/components/catalog/detail-view.tsx) sticky CTA | “written scope in mind”, planning bands | “Talk through [service] and what a first version could do” + link `/contact`. |
| [`design-eng-cluster.ts`](../apps/web/src/data/catalog/flagships/service-copy/design-eng-cluster.ts) MVP meta line | “written scope… code in your repository” | “Launch a production-ready first version”—repo in FAQ. |

---

## Tier 3 — Keep (process pages)

Do **not** strip delivery language from:

- [`how-it-works.tsx`](../apps/web/src/routes/how-it-works.tsx) — entire page is Tier 3.  
- [`pricing.tsx`](../apps/web/src/routes/pricing.tsx), [`planning-bands.tsx`](../apps/web/src/components/pricing/planning-bands.tsx)  
- [`faq.tsx`](../apps/web/src/routes/faq.tsx) — ownership/scope FAQs  
- [`contact.tsx`](../apps/web/src/routes/contact.tsx) aside bullets (can shorten SLA to one line)  
- [`inquiry-form.tsx`](../apps/web/src/components/contact/inquiry-form.tsx) — NDA checkbox + response expectations  
- [`legal-copy.ts`](../apps/web/src/data/legal-copy.ts)  
- Calculator routes (planning bands disclaimer)  
- Service **FAQs** that answer “how do you price / who owns code”  
- **Handover** sections on flagships (`catalog-handoff-section`, legacy handoff band) — late-funnel OK  

---

## Reference: flagship heroes that already match intent

Use these when rewriting Tier 1:

- **AI studio** — `aiDevelopmentHero`: “Automate the operations work that piles up.”  
- **Chatbot** — “Chatbots that resolve questions and capture the right leads.”  
- **Legacy** — “Legacy software shouldn’t hold your business back.”  
- **Website** — “Websites that load fast and capture leads.”  
- **Web app** — “Web apps that run the work, not slide decks.”  

---

## Suggested rollout order

1. `trustPromises` + home hero/meta + footer + about + services hub (**same day, one deploy**).  
2. `studio-bento.ts` + `home-landing.ts` process/contact lede.  
3. `cluster-templates.ts` + web-mobile journey ledes (**touches all generic experiences**).  
4. `detail-view` + meta tails in `service-copy/*` (SEO pass).  
5. Do **not** bulk-edit `services.json` narrative body—focus live slugs and flagships only.