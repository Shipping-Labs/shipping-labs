import type { ServiceSlugCopy } from '../service-experience-types';

export const DESIGN_ENG_CLUSTER_COPY: Record<string, ServiceSlugCopy> = {
	'ui-ux-design': {
		meta: {
			navTitle: 'UI/UX Design',
			seoTitle: 'UI/UX Design | Shipping Labs',
			metaDescription:
				'UX research, flows, polished UI and a Figma design system your engineers can build from. Shipping Labs designs the first version before anyone writes code.',
		},
		hero: {
			eyebrow: 'UI / UX DESIGN',
			h1: 'Interfaces people can use without a walkthrough.',
			lede:
				'We research how your team and customers actually work, map the flows that matter, and deliver Figma with components, states, and notes engineering can trust.',
			sub: 'Pick the pain below that sounds like your desk. We will tell you what we would design first.',
		},
		problemsEyebrow: 'COMMON UI PAIN',
		problemsH2: 'Where product screens slow people down',
		problems: [
			{
				id: 'handoffs',
				title: 'Developers guess what the screen should do',
				summary: 'Missing states, vague spacing, and no component rules — so builds drift from what product imagined.',
			},
			{
				id: 'onboarding',
				title: 'New users stall on step one',
				summary: 'Forms, empty states, and first-run paths were never walked with a real person who just signed up.',
			},
			{
				id: 'inconsistent',
				title: 'Every screen looks like a different product',
				summary: 'Buttons, tables, and errors vary by feature because there is no shared system in Figma or code.',
			},
			{
				id: 'ops-heavy',
				title: 'Internal tools take ten clicks for a simple job',
				summary: 'Ops and support retype the same data because the admin UI was never designed around their shift.',
			},
			{
				id: 'mobile-gap',
				title: 'Mobile feels like a shrunk desktop',
				summary: 'Touch targets, offline moments, and thumb reach were bolted on after the web layout was approved.',
			},
		],
		faqs: [
			{
				q: 'Do you also build the product after design?',
				a: 'Yes when you want one team to own design through production. We can also hand off Figma and stay available for a post-build review pass.',
			},
			{
				q: 'How many revision rounds are in scope?',
				a: 'We agree rounds per milestone in writing — wireframes, visual design, prototype — so feedback stays focused instead of endless.',
			},
			{
				q: 'Do we need user research before you open Figma?',
				a: 'Not always. We will say when interviews or a quick test would save a rebuild, and when your team already has enough signal to start.',
			},
			{
				q: 'What do we receive in Figma?',
				a: 'Flows, screens, components, specs for spacing and type, prototypes for key paths, and export notes for developers.',
			},
			{
				q: 'How do planning bands work for design?',
				a: 'Bands map to depth — research, number of flows, fidelity, and whether we stay for build support. We quote after a short scope call, not from a generic menu price.',
			},
			{
				q: 'Can you work inside our existing design system?',
				a: 'Yes. We extend your tokens and components rather than inventing a parallel library your engineers will ignore.',
			},
		],
	},
	'product-design-prototyping': {
		meta: {
			navTitle: 'Product Design and Prototyping',
			seoTitle: 'Product Design & Prototyping | Shipping Labs',
			metaDescription:
				'Clickable prototypes for user tests, investor demos, and a tighter build estimate. Shipping Labs designs the first version before the full build starts.',
		},
		hero: {
			eyebrow: 'PRODUCT DESIGN & PROTOTYPING',
			h1: 'A clickable prototype before you pay for a full build.',
			lede:
				'We map the jobs your product must do, build a prototype people can click through, and write what belongs in version one versus what can wait.',
			sub: 'Use it to test with users, align founders, or tighten an estimate — then decide if we build it with you.',
		},
		problemsEyebrow: 'BEFORE YOU COMMIT',
		problemsH2: 'Why teams prototype instead of coding first',
		problems: [
			{
				id: 'estimate-drift',
				title: 'Build quotes keep changing after kickoff',
				summary: 'Scope lived in slides. A clickable flow exposes missing steps before engineers start billing hours.',
			},
			{
				id: 'stakeholder-misalign',
				title: 'Founders and investors imagine different products',
				summary: 'Words drift. A shared prototype forces agreement on what v1 actually does on screen.',
			},
			{
				id: 'untested-assumptions',
				title: 'Nobody has watched a user try the idea',
				summary: 'Assumptions pile up. A testable prototype shows where people hesitate before you ship to everyone.',
			},
			{
				id: 'fundraise-gap',
				title: 'Demos look like mockups, not a product',
				summary: 'Static decks do not answer follow-up questions. Interactive flows hold up in a live room.',
			},
			{
				id: 'engineering-waste',
				title: 'Engineering built features users never open',
				summary: 'Priorities were guessed. Prototyping ranks flows by risk and value so the first build is smaller and sharper.',
			},
		],
		faqs: [
			{
				q: 'How long does a prototype usually take?',
				a: 'A focused v1 flow is often a few weeks depending on fidelity and how fast you decide. We give a written range after scoping, not a mystery timeline.',
			},
			{
				q: 'Can we use the prototype in a fundraise?',
				a: 'Yes for demos and narrative. It is not production software — we will be clear about what is simulated versus wired to real data.',
			},
			{
				q: 'Do you build the product after the prototype?',
				a: 'Often. The prototype becomes the spec for MVP or custom build work in your repository if you want us to continue.',
			},
			{
				q: 'What fidelity do you recommend?',
				a: 'Enough to learn — mid or high fidelity on critical paths, not every edge case. We match fidelity to the decision you need to make this month.',
			},
			{
				q: 'What does a prototype engagement cost?',
				a: 'Quoted per scope after we know flows, fidelity, and review cadence. Planning bands on /pricing describe depth, not a hidden hourly pile.',
			},
		],
	},
	'customer-experience-design': {
		meta: {
			navTitle: 'Customer Experience Design',
			seoTitle: 'Customer Experience (CX) Design | Shipping Labs',
			metaDescription:
				'Map and improve the journey across web, app, email, and support so customers feel one coherent company. CX design with Shipping Labs.',
		},
		hero: {
			eyebrow: 'CUSTOMER EXPERIENCE',
			h1: 'The whole journey, not only the screens.',
			lede:
				'We map how customers move from first touch to renewal — across product, email, support, and billing — then prioritise fixes your ops team can actually ship.',
			sub: 'Start with the moment that generates the most complaints or churn. We work outward from there.',
		},
		problemsEyebrow: 'JOURNEY GAPS',
		problemsH2: 'Where customers feel two different companies',
		problems: [
			{
				id: 'handoff-cliffs',
				title: 'Sales promises what support cannot see',
				summary: 'CRM notes, product status, and ticket history do not line up — so customers repeat themselves every channel.',
			},
			{
				id: 'silent-wait',
				title: 'People wait without knowing what happens next',
				summary: 'No status emails, no in-app progress, no owner — just anxiety and angry messages.',
			},
			{
				id: 'channel-fracture',
				title: 'Web, app, and phone tell different stories',
				summary: 'Policies and UI copy diverged years ago. Customers get conflicting answers depending on how they reached you.',
			},
			{
				id: 'recovery-missing',
				title: 'There is no plan when something goes wrong',
				summary: 'Outages, delays, and billing mistakes have no scripted recovery — so trust drops faster than ops can respond.',
			},
			{
				id: 'metrics-blind',
				title: 'Nobody owns end-to-end success metrics',
				summary: 'Marketing counts leads, product counts clicks, support counts tickets — but nobody measures the journey between them.',
			},
		],
		faqs: [
			{
				q: 'How is CX design different from UI/UX design?',
				a: 'UI/UX focuses on screens inside the product. CX spans every touchpoint — onboarding email, billing, support scripts, and handoffs between teams.',
			},
			{
				q: 'Do we need analytics before you start?',
				a: 'Helpful but not mandatory. We combine what your dashboards show with interviews and ticket themes when numbers are thin.',
			},
			{
				q: 'Will you run workshops with our team?',
				a: 'Yes. Journey mapping works best with sales, support, and product in the room — we facilitate and document decisions.',
			},
			{
				q: 'What do we get at the end?',
				a: 'A journey map, prioritised backlog, recommended copy and process changes, and measurement ideas — not a shelf of slides.',
			},
			{
				q: 'How do planning bands apply?',
				a: 'Depth depends on how many journeys we map and whether we stay to support implementation. We quote after scoping workshops.',
			},
		],
	},
	'branding-logo-design': {
		meta: {
			navTitle: 'Branding and Logo Design',
			seoTitle: 'Branding & Logo Design | Shipping Labs',
			metaDescription:
				'Logo, colour, type, and simple product applications — a compact brand system your app, site, and sales deck can actually use. By Shipping Labs.',
		},
		hero: {
			eyebrow: 'BRANDING & LOGO',
			h1: 'A brand that can live on a product, not only a letterhead.',
			lede:
				'We clarify positioning, design logo and type, and show how the brand works on your app icon, marketing site, and sales materials.',
			sub: 'You get export-ready files and practical rules — not a PDF nobody opens after launch week.',
		},
		problemsEyebrow: 'BRAND FRICTION',
		problemsH2: 'When visuals slow launches and sales',
		problems: [
			{
				id: 'product-mismatch',
				title: 'The app icon does not match the website',
				summary: 'Product, marketing, and founders each picked colours — so every ship looks like a rebrand.',
			},
			{
				id: 'deck-drift',
				title: 'Sales decks use a different logo every quarter',
				summary: 'No master files, no rules — so partners and investors see an inconsistent company.',
			},
			{
				id: 'ui-clash',
				title: 'Marketing brand fights the product UI',
				summary: 'Loud campaign colours break readable dashboards. Nobody defined how brand flexes inside software.',
			},
			{
				id: 'rename-pressure',
				title: 'The name no longer fits the product you sell',
				summary: 'You are explaining the mismatch in every pitch instead of leading with what you do.',
			},
			{
				id: 'asset-chaos',
				title: 'Nobody can find the right file format',
				summary: 'Logos live in email threads. Developers resize PNGs and guess at clear space.',
			},
		],
		faqs: [
			{
				q: 'Do you rename companies?',
				a: 'We support naming when it is in scope — workshops, shortlists, and domain checks — but we will not force a rename if your equity is in the current name.',
			},
			{
				q: 'What files do we receive?',
				a: 'Vector logo, colour and type specs, basic usage rules, and application examples for product and marketing — in formats your team and vendors can use.',
			},
			{
				q: 'How does branding connect to product UI?',
				a: 'We define how logo, colour, and type show up in software — not only in ads — so design and engineering share one reference.',
			},
			{
				q: 'How do revisions work?',
				a: 'Rounds are agreed per milestone in writing. We consolidate feedback so you are not managing endless micro-tweaks.',
			},
			{
				q: 'What do planning bands cover for brand work?',
				a: 'Discovery depth, number of concepts, naming support, and application count. Price follows scope after a short positioning call.',
			},
		],
	},
	'legacy-modernization': {
		meta: {
			navTitle: 'Legacy Software Modernization',
			seoTitle: 'Legacy Software Modernization Services | Shipping Labs',
			metaDescription:
				'Modernize legacy software with application upgrades, database migration, and phased reengineering—practical steps without a reckless big-bang rewrite.',
		},
		hero: {
			eyebrow: 'REIMAGINE LEGACY SYSTEMS',
			h1: 'Legacy software shouldn\'t hold your business back.',
			lede:
				'Your business has evolved. Your software should too. When critical systems can no longer stand still, we combine system understanding, engineering depth, and AI-assisted modernization to refactor, retire debt, or rebuild—without betting the company on a reckless rewrite.',
			sub: 'Desktop tools, unsupported stacks, or apps only a few people understand—we modernize toward secure, scalable software while keeping the operations that depend on it running.',
		},
		problemsEyebrow: 'LEGACY RISK',
		problemsH2: 'What old systems cost operations every week',
		problems: [
			{
				id: 'talent-gap',
				title: 'Only two people still understand the core',
				summary: 'Bus factor keeps growing. Every change needs a hero engineer and a weekend deploy.',
			},
			{
				id: 'integration-brittle',
				title: 'New tools connect through fragile scripts',
				summary: 'CSV drops and one-off APIs pile up because the core cannot expose clean interfaces.',
			},
			{
				id: 'security-debt',
				title: 'Patches no longer ship for your stack',
				summary: 'The runtime, framework, or host is out of support — and compliance asks harder questions each audit.',
			},
			{
				id: 'rewrite-fear',
				title: 'Leadership wants a rewrite nobody can fund',
				summary: 'Big-bang plans stall because risk, data migration, and downtime were never spelled out in phases.',
			},
			{
				id: 'data-trapped',
				title: 'Reports still come from the old database',
				summary: 'Finance and ops export manually because the legacy store is the only source of truth.',
			},
		],
		faqs: [
			{
				q: 'Do you always recommend a full rewrite?',
				a: 'No. Often we strangler-wrap valuable pieces, migrate data in waves, and retire modules when the replacement is proven.',
			},
			{
				q: 'What if source code is missing or poor?',
				a: 'We document behaviour from the running system, interviews, and data — then plan replacements that match what operations actually rely on.',
			},
			{
				q: 'How much downtime should we plan for?',
				a: 'We aim for reversible cutovers and dual-run where possible. Exact windows depend on data volume and integrations — spelled out before build.',
			},
			{
				q: 'How long does a first slice take?',
				a: 'The first phase usually goes live in 2–4 weeks and removes the biggest risk first — not the entire system at once. Bigger systems move in phases after that.',
			},
			{
				q: 'How is modernization priced?',
				a: 'Bands reflect audit depth, number of integrations, and how much we stay for hypercare. You see the plan before we commit builders.',
			},
		],
	},
	'erp-solutions': {
		meta: {
			navTitle: 'ERP Solutions',
			seoTitle: 'ERP Solutions | Shipping Labs',
			metaDescription:
				'ERP selection support, implementation, integration, and custom portals an off-the-shelf system will not give you — delivered in phases your teams can adopt.',
		},
		hero: {
			eyebrow: 'ERP SOLUTIONS',
			h1: 'ERP that people will use, wired to the rest of the business.',
			lede:
				'We help you pick or extend Odoo, ERPNext, or a custom core — configure finance and stock to your rules, migrate data, and train each department on go-live.',
			sub: 'We do not sell our own ERP license. We implement what fits your process and integrations.',
		},
		problemsEyebrow: 'ERP PAIN',
		problemsH2: 'When operations outgrow spreadsheets and siloed tools',
		problems: [
			{
				id: 'stock-lies',
				title: 'Inventory numbers disagree with the warehouse',
				summary: 'Receiving, transfers, and adjustments happen outside the system — so purchasing and sales argue over stock that does not exist.',
			},
			{
				id: 'month-end-scramble',
				title: 'Month-end close is a manual marathon',
				summary: 'Journals and GST lines are retyped from side files because finance never trusted the ERP setup.',
			},
			{
				id: 'approval-bypass',
				title: 'Purchase approvals happen in chat, not in the system',
				summary: 'Policy lives in memory. Auditors ask for trails the tool was never configured to keep.',
			},
			{
				id: 'shop-floor-gap',
				title: 'Manufacturing still runs on whiteboards',
				summary: 'BOMs, job costing, and WIP sit in spreadsheets while leadership pays for modules nobody adopted.',
			},
			{
				id: 'integration-swamp',
				title: 'Tally, ecommerce, and CRM do not match the ledger',
				summary: 'Teams export CSVs daily because the ERP was never connected to how customers actually buy and pay.',
			},
		],
		faqs: [
			{
				q: 'Do you sell your own ERP product?',
				a: 'No. We implement and integrate packages like Odoo and ERPNext, or build custom modules when configuration is not enough.',
			},
			{
				q: 'Custom build versus configuration — how do you decide?',
				a: 'We follow your approval rules and reporting needs. If the package covers eighty percent cleanly, we configure. If not, we scope custom portals or modules in writing.',
			},
			{
				q: 'Can you handle GST and e-invoicing for India?',
				a: 'Yes when it is in scope — aligned with how your finance team already files and with integrations to tools like Tally where needed.',
			},
			{
				q: 'What industries have you implemented?',
				a: 'Manufacturing, distribution, and services are common. We reference similar workflows in discovery instead of pretending every plant is identical.',
			},
			{
				q: 'How is ERP work priced?',
				a: 'Bands reflect modules in scope, migration complexity, and training depth. Phased go-live keeps one department from blocking everyone.',
			},
		],
	},
	'crm-solutions': {
		meta: {
			navTitle: 'CRM Solutions',
			seoTitle: 'CRM Solutions | Shipping Labs',
			metaDescription:
				'A CRM modelled on your pipeline — packaged, tailored, or custom-built — with integrations, migration, and training from Shipping Labs.',
		},
		hero: {
			eyebrow: 'CRM SOLUTIONS',
			h1: 'A CRM modelled on your pipeline, not a generic sales board.',
			lede:
				'We design the data model and stages your reps actually use, connect email billing and support, migrate history, and train the team before leads pile up again.',
			sub: 'Packaged, tailored, or fully custom — we recommend what fits your budget, your team, and how you sell.',
		},
		problemsEyebrow: 'PIPELINE FRICTION',
		problemsH2: 'Why deals stall and forecasts lie',
		problems: [
			{
				id: 'crm-optional',
				title: 'Reps keep deals in personal spreadsheets',
				summary: 'The CRM is slow or wrong for their process — so leadership flies blind until month-end.',
			},
			{
				id: 'stage-mismatch',
				title: 'Stages do not match how you actually sell',
				summary: 'Generic pipelines force fake updates. Managers get activity without truth.',
			},
			{
				id: 'handoff-drop',
				title: 'Won deals vanish between sales and delivery',
				summary: 'Implementation learns requirements from email because nothing synced when the deal closed.',
			},
			{
				id: 'support-blind',
				title: 'Support cannot see account history',
				summary: 'Tickets start from zero while sales promises sit in another tool.',
			},
			{
				id: 'report-mistrust',
				title: 'Forecasts need a spreadsheet on the side',
				summary: 'Dashboards count fields reps do not maintain — so finance still exports to fix the numbers.',
			},
		],
		faqs: [
			{
				q: 'Custom CRM versus Salesforce or HubSpot?',
				a: 'We compare per-user fees, integrations you need, and whether owning the code matters. Sometimes tailored packaged CRM wins. Sometimes custom does.',
			},
			{
				q: 'Will our sales team actually use it?',
				a: 'That is the whole point. We model stages on how your reps already sell, cut fields nobody fills, and train the team before go-live—so the CRM becomes where deals live, not a chore.',
			},
			{
				q: 'How do you migrate existing data?',
				a: 'We map fields, clean duplicates, run a trial import, and validate with sales before cutover — not a surprise switch on a Friday night.',
			},
			{
				q: 'What integrations are typical?',
				a: 'Email, calendar, billing, support desk, and product usage signals — whichever sources your pipeline truth actually needs.',
			},
			{
				q: 'How is CRM work priced?',
				a: 'Bands reflect customisation depth, migration volume, and training. We quote after we understand stages, permissions, and reports.',
			},
		],
	},
	'mvp-development': {
		meta: {
			navTitle: 'MVP Planning and Execution',
			seoTitle: 'MVP Planning and Execution | Shipping Labs',
			metaDescription:
				'Launch a production-ready MVP in 2–3 weeks—a focused v1 real users can sign up for, pay for, and use. Shipping Labs helps founders get to market fast.',
		},
		hero: {
			eyebrow: 'MVP DEVELOPMENT',
			h1: 'Launch your MVP in 2–3 weeks, not months.',
			lede:
				'We help you pick the one job v1 must do, prototype when it helps, then build the smallest production-ready version — web, mobile, or both — with analytics you can show investors.',
			sub: 'What is out of v1 is as important as what ships—that is how you launch while competitors are still planning.',
		},
		problemsEyebrow: 'FOUNDER PRESSURE',
		problemsH2: 'Tap a problem. See how we keep v1 shippable.',
		problems: [
			{
				id: 'scope-creep',
				title: 'Every stakeholder adds a must-have feature',
				summary: 'Without a clear cut line, v1 never ships — and runway burns while debates continue.',
			},
			{
				id: 'throwaway-code',
				title: 'The agency delivered a demo, not a product',
				summary: 'It looked fine in a meeting but could not handle real users—so you rebuild instead of improving.',
			},
			{
				id: 'launch-blind',
				title: 'Nobody knows if anyone uses what shipped',
				summary: 'Analytics and success metrics were deferred, so learning waits until after the next fundraise.',
			},
			{
				id: 'paywall-late',
				title: 'Payments and accounts were postponed',
				summary: 'You cannot sign up or charge real customers because accounts and payments were pushed to later.',
			},
			{
				id: 'investor-demo-gap',
				title: 'The demo breaks in front of investors',
				summary: 'Only the happy path was tried. Real-world cases were never tested before the big meeting.',
			},
		],
		faqs: [
			{
				q: 'What should we leave out of v1?',
				a: 'Anything that does not prove the core job, win the first paying user, or teach you something you need this quarter. We help you make those cuts early.',
			},
			{
				q: 'How long does an MVP usually take?',
				a: 'A focused MVP usually ships in 2–3 weeks, with a clickable prototype in week 1. More screens or integrations add time — you get exact dates after the first call.',
			},
			{
				q: 'What happens after launch?',
				a: 'We keep building v1.1 with you from real usage data, or help you hire your own team when you are ready. Either way, the product keeps moving.',
			},
			{
				q: 'Fixed scope or learn as we go?',
				a: 'We lock v1 so you launch on time. After launch we switch to fast iterations for v1.1, driven by what real users do.',
			},
			{
				q: 'Can you help with an investor-ready demo?',
				a: 'Yes—stable flows, realistic sample data and a rehearsal before the meeting, so nothing surprises you in the room.',
			},
			{
				q: 'What does an MVP usually cost?',
				a: 'Most focused MVPs sit in our first two price ranges, depending on screens, platforms and integrations. See the pricing page for ranges—we confirm an exact price after the first call.',
			},
		],
	},
	'poc-development': {
		meta: {
			navTitle: 'Proof of Concept Development',
			seoTitle: 'Proof of Concept (POC) Development | Shipping Labs',
			metaDescription:
				'Time-boxed POCs that answer one product or technical question before you fund an MVP. Clear success criteria, then a clear go / no-go answer from Shipping Labs.',
		},
		hero: {
			eyebrow: 'PROOF OF CONCEPT',
			h1: 'A proof of concept that answers a specific question.',
			lede:
				'We agree the question, success criteria, and time box — build the smallest experiment, then give you a clear answer: stop, pivot, or move to MVP.',
			sub: 'A POC is not a disguised MVP. It exists to kill bad bets early.',
		},
		problemsEyebrow: 'UNCERTAINTY',
		problemsH2: 'When you need evidence before a big build',
		problems: [
			{
				id: 'tech-unknown',
				title: 'Nobody knows if the integration will work',
				summary: 'Vendor docs promise everything. Your stack has legacy constraints nobody validated in a real call.',
			},
			{
				id: 'model-risk',
				title: 'Leadership wants AI without a baseline',
				summary: 'Accuracy, cost, and failure modes were never measured on real examples — only on a slide.',
			},
			{
				id: 'market-guess',
				title: 'You are about to fund an MVP on opinion',
				summary: 'The risky assumption is named in meetings but never tested with a time-boxed experiment.',
			},
			{
				id: 'budget-leak',
				title: 'POCs turn into endless prototypes',
				summary: 'Without success criteria, the team keeps polishing instead of deciding.',
			},
			{
				id: 'reuse-myth',
				title: 'Teams expect throwaway code to become production',
				summary: 'POC shortcuts pile up. We label what is disposable and what could carry forward if the answer is yes.',
			},
		],
		faqs: [
			{
				q: 'How is a POC different from an MVP?',
				a: 'A POC answers one question in a fixed time box. An MVP is a product slice customers can use. We will stop you from mixing the two quietly.',
			},
			{
				q: 'How long does a POC take?',
				a: 'Usually 1–2 weeks, depending on data access and the question we are answering. We never run open-ended POCs without a decision date.',
			},
			{
				q: 'Will the code be reusable?',
				a: 'Sometimes pieces transfer. We document what is production-grade versus spike quality so you do not inherit hidden debt.',
			},
			{
				q: 'What if the answer is no?',
				a: 'That is a valid outcome. You get findings, what failed, and what a pivot would cost — cheaper than learning the same thing in an MVP build.',
			},
			{
				q: 'What does a POC cost?',
				a: 'Quoted from the question, environments, and data access — smaller than an MVP. The price ranges on /pricing show how deep we go.',
			},
		],
	},
	'product-discovery': {
		meta: {
			navTitle: 'Product Discovery and Strategy',
			seoTitle: 'Product Discovery & Strategy | Shipping Labs',
			metaDescription:
				'Discovery that ends in a scoped first release, a clear cut, and a realistic plan — before Shipping Labs or anyone else starts a full build.',
		},
		hero: {
			eyebrow: 'PRODUCT DISCOVERY',
			h1: 'A first version you can defend, before you hire a build team.',
			lede:
				'We clarify problem and audience, check competition and technical constraints, map journeys, and give you a recommended first release with risks, timeline and price range.',
			sub: 'Leave with something you can hand to investors, engineering, or us — not a brainstorming wall.',
		},
		problemsEyebrow: 'EARLY CHAOS',
		problemsH2: 'Why builds start before the decision is clear',
		problems: [
			{
				id: 'problem-spray',
				title: 'The product tries to solve every problem at once',
				summary: 'No primary user or job — so every feature debate runs in circles.',
			},
			{
				id: 'build-first',
				title: 'Engineering started because a deadline loomed',
				summary: 'Screens exist before anyone wrote what success looks like or what is out of scope.',
			},
			{
				id: 'founder-split',
				title: 'Co-founders disagree but code anyway',
				summary: 'Misalignment surfaces after burn when changing course is expensive.',
			},
			{
				id: 'risk-hidden',
				title: 'Compliance or integration risks show up late',
				summary: 'Legal, payments, or legacy data were treated as later — until they block launch.',
			},
			{
				id: 'estimate-fiction',
				title: 'Timeline quotes were guesses from a pitch deck',
				summary: 'Nobody decomposed flows, integrations, and ops work — so plans fall apart in sprint three.',
			},
		],
		faqs: [
			{
				q: 'How long does discovery take?',
				a: 'Usually about 1 week. You know upfront exactly what you will walk away with.',
			},
			{
				q: 'What do we receive at the end?',
				a: 'A clear problem statement, audience notes, user journeys, a recommended first release, risks, a price range, and a prototype when it helps you decide.',
			},
			{
				q: 'Do you also design and build after discovery?',
				a: 'Yes if you want continuity. Discovery can stand alone if you already have a build partner — the outputs are vendor-neutral.',
			},
			{
				q: 'Can investors or co-founders join sessions?',
				a: 'Encouraged for alignment. We facilitate so the output is a decision, not another open debate.',
			},
			{
				q: 'What does discovery cost?',
				a: 'Quoted from workshops, research depth, and deliverables. It is smaller than a full MVP because we are not shipping production code.',
			},
		],
	},
};