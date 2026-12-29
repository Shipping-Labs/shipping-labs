import type { CatalogFaq } from '@/data/catalog';
import type { ServiceProblem } from '../service-experience-types';

export type ServiceSlugCopy = {
	meta: { navTitle: string; seoTitle: string; metaDescription: string };
	hero: { eyebrow: string; h1: string; lede: string; sub: string };
	problemsEyebrow: string;
	problemsH2: string;
	problems: ServiceProblem[];
	faqs: CatalogFaq[];
};

export const WEB_CLOUD_QA_CLUSTER_COPY: Record<string, ServiceSlugCopy> = {
	'mobile-app-development': {
		meta: {
			navTitle: 'Mobile App Development',
			seoTitle: 'Mobile App Development | Shipping Labs',
			metaDescription:
				'iOS and Android apps built for real users—store-ready releases, device features that matter, and analytics from day one. Start with one workflow and ship fast.',
		},
		hero: {
			eyebrow: 'MOBILE APP DEVELOPMENT',
			h1: 'Ship mobile apps your operators can support.',
			lede:
				'We build iOS and Android products around the jobs your team runs every day—field capture, customer self-service, internal approvals—not brochure apps that die after launch.',
			sub: 'Pick the blocker below. We scope a first release your ops and support teams can actually run.',
		},
		problemsEyebrow: 'WHERE MOBILE STALLS',
		problemsH2: 'Problems we hear before the first build',
		problems: [
			{
				id: 'mad-store-reject',
				title: 'Store review keeps sending you back',
				summary: 'Permissions, privacy labels, and crash logs get fixed before submission—not in a frantic loop after rejection.',
			},
			{
				id: 'mad-offline-gap',
				title: 'Field staff lose work when signal drops',
				summary: 'Offline capture, sync rules, and conflict handling are designed up front so data is not lost on a warehouse floor.',
			},
			{
				id: 'mad-push-noise',
				title: 'Notifications spam users or never fire',
				summary: 'Push, in-app, and email triggers tie to real events in your backend with opt-in flows your policy team can sign.',
			},
			{
				id: 'mad-device-sprawl',
				title: 'It works on one phone, not the rest',
				summary: 'We test against the OS versions and screen sizes your users actually carry—not only the latest flagship on a desk.',
			},
			{
				id: 'mad-handoff',
				title: 'No one owns the app after launch',
				summary: 'Runbooks, crash reporting, and release channels are documented so your team can ship patches without a vendor lock-in.',
			},
		],
		faqs: [
			{
				q: 'Native or cross-platform?',
				a: 'We pick based on device features, release cadence, and who maintains it—not a default stack. You get the tradeoffs in writing before we start.',
			},
			{
				q: 'Who holds the Apple and Google accounts?',
				a: 'You should. We help set them up and hand credentials and signing assets to your IT or ops lead.',
			},
			{
				q: 'How long until something is in TestFlight or internal testing?',
				a: 'Often a few weeks for a focused first slice. Full store launch depends on scope, integrations, and how fast you approve designs.',
			},
			{
				q: 'Do you maintain the app after launch?',
				a: 'Yes, when there is a defined job—OS updates, bug fixes, small features—not an open retainer with no backlog.',
			},
			{
				q: 'Can you take over an existing app?',
				a: 'If we can access the repo, signing, and backend contracts we will audit first and tell you what is salvageable.',
			},
		],
	},
	'website-development': {
		meta: {
			navTitle: 'Website Development',
			seoTitle: 'Website Development | Shipping Labs',
			metaDescription:
				'Fast marketing websites that turn visitors into enquiries—clear messaging, strong SEO basics, analytics, and a CMS your team can update without a developer.',
		},
		hero: {
			eyebrow: 'WEBSITE DEVELOPMENT',
			h1: 'Websites that load fast and capture leads.',
			lede:
				'We build business sites around conversion paths your sales team recognizes—service pages, proof, contact flows—not templates that look fine but never rank or convert.',
			sub: 'Name the gap below. We align sitemap, speed, and tracking before pixels move.',
		},
		problemsEyebrow: 'SITE GAPS',
		problemsH2: 'What breaks traffic and enquiries',
		problems: [
			{
				id: 'web-slow-lcp',
				title: 'Pages feel heavy on mobile networks',
				summary: 'Images, fonts, and scripts are trimmed so Largest Contentful Paint and interaction stay inside targets your marketing can defend.',
			},
			{
				id: 'web-message-drift',
				title: 'Visitors cannot tell what you sell',
				summary: 'Messaging workshops turn into a sitemap and hero copy ops and sales agree on—before design comps multiply.',
			},
			{
				id: 'web-form-black-hole',
				title: 'Form fills vanish or spam the inbox',
				summary: 'Routing, CRM hooks, and bot checks are wired so every lead lands with source context—not a generic notification email.',
			},
			{
				id: 'web-cms-fear',
				title: 'Marketing is afraid to edit the site',
				summary: 'CMS fields, preview, and a short training session so updates do not need a developer every week.',
			},
			{
				id: 'web-no-baseline',
				title: 'Nobody knows what changed after launch',
				summary: 'Analytics, Search Console, and speed baselines are set on go-live day so you can measure the next campaign honestly.',
			},
		],
		faqs: [
			{
				q: 'Next.js or WordPress?',
				a: 'Next.js when speed, custom layouts, and tight engineering matter. A CMS when non-technical editors need daily control. We recommend one path in the discovery call.',
			},
			{
				q: 'Do you write the copy?',
				a: 'We structure pages and tighten drafts you provide. Full copywriting is a separate line item if you want it.',
			},
			{
				q: 'How long does a marketing site take?',
				a: 'A focused multi-page site is often six to ten weeks from kickoff—faster when content and approvals are ready.',
			},
			{
				q: 'Will you host it?',
				a: 'We deploy to your Vercel, AWS, or host of choice and document DNS and env vars so your ops team owns uptime.',
			},
			{
				q: 'Can you redesign without losing SEO?',
				a: 'We map URLs, redirects, and metadata before cutover so you do not wake up to a traffic cliff.',
			},
		],
	},
	'web-application-development': {
		meta: {
			navTitle: 'Web Application Development',
			seoTitle: 'Web Application Development | Shipping Labs',
			metaDescription:
				'Customer portals, ops dashboards, and SaaS products that replace spreadsheets and manual work. Launch one workflow first, then expand.',
		},
		hero: {
			eyebrow: 'WEB APPLICATION DEVELOPMENT',
			h1: 'Web apps that run the work, not slide decks.',
			lede:
				'We build logged-in products—portals, ops dashboards, customer accounts—with roles, audit trails, and deployments your engineering team can operate.',
			sub: 'Start with the workflow that hurts most. We prove it in staging before you bet the whole roadmap.',
		},
		problemsEyebrow: 'APP RISK',
		problemsH2: 'Why internal tools fail in production',
		problems: [
			{
				id: 'wa-role-mess',
				title: 'Everyone sees everything—or nothing works',
				summary: 'Roles and permissions are modeled on your org chart with test users for each hat before go-live.',
			},
			{
				id: 'wa-integration-ghost',
				title: 'The UI exists but data is still manual',
				summary: 'APIs, webhooks, and sync jobs connect to ERP, CRM, or payment systems with error queues ops can see.',
			},
			{
				id: 'wa-deploy-friday',
				title: 'Releases scare the ops team',
				summary: 'CI/CD, staging mirrors, and rollback steps are documented so Friday deploys are optional, not forbidden.',
			},
			{
				id: 'wa-perf-creep',
				title: 'Lists and reports slow down every quarter',
				summary: 'Pagination, indexing, and background jobs are planned when tables grow—not after users complain.',
			},
			{
				id: 'wa-vendor-trap',
				title: 'You cannot hire because the stack is weird',
				summary: 'Mainstream frameworks and clean code, so adding features—or growing your own team—stays fast and affordable.',
			},
		],
		faqs: [
			{
				q: 'How is this different from a marketing website?',
				a: 'Authenticated users, persistent data, integrations, and release discipline. Marketing sites sell. Web apps operate the business.',
			},
			{
				q: 'What stack do you use?',
				a: 'Commonly Next.js, Node or similar APIs, PostgreSQL. We match your team skills when you have a preference.',
			},
			{
				q: 'Can you join an existing codebase?',
				a: 'After a short audit we tell you if we can extend it safely or if a controlled rewrite is cheaper long term.',
			},
			{
				q: 'Who owns the code?',
				a: 'You do, in your Git org, from day one.',
			},
			{
				q: 'Do you provide ongoing support?',
				a: 'Yes with a defined backlog—incidents, small features, dependency updates—not vague “hours in a bucket.”',
			},
			{
				q: 'How do you estimate?',
				a: 'A clear plan with weekly demos. Changes are priced before we build them—never buried in hourly drift.',
			},
		],
	},
	'custom-web-development': {
		meta: {
			navTitle: 'Custom Web Development',
			seoTitle: 'Custom Web Development | Shipping Labs',
			metaDescription:
				'Bespoke sites and portals shaped around your process—integrations, data model, and UX your packaged tool cannot match. Scope locked before build.',
		},
		hero: {
			eyebrow: 'CUSTOM WEB DEVELOPMENT',
			h1: 'Custom web when off-the-shelf will not fit.',
			lede:
				'We build around your approvals, supplier rules, and customer journeys—portals, configurators, and internal tools that SaaS products keep forcing you to bend around.',
			sub: 'Tell us where the workaround lives today. We cut scope to what pays back first.',
		},
		problemsEyebrow: 'WORKAROUND COST',
		problemsH2: 'Signs you have outgrown templates',
		problems: [
			{
				id: 'cweb-sheet-ops',
				title: 'Critical work still lives in spreadsheets',
				summary: 'We replace the sheet with validated forms, history, and exports—without losing the flexibility ops relied on.',
			},
			{
				id: 'cweb-saas-duct',
				title: 'Five SaaS tools stitched with Zapier',
				summary: 'One surface for your team with integrations behind it so data has a single owner and fewer sync failures.',
			},
			{
				id: 'cweb-brand-rules',
				title: 'Partners need a portal with your rules',
				summary: 'Dealer, vendor, or franchise flows with branding, pricing logic, and audit logs your legal team can review.',
			},
			{
				id: 'cweb-scope-fear',
				title: 'Custom projects never finish',
				summary: 'Fixed phases with demoable outcomes each month—you see working software before the next slice is funded.',
			},
			{
				id: 'cweb-maintain-blur',
				title: 'Nobody knows who fixes it after launch',
				summary: 'Documentation, env access, and an optional support lane so you are not stuck with one vendor forever.',
			},
		],
		faqs: [
			{
				q: 'When is custom worth it?',
				a: 'When the process is your advantage, compliance is tight, or SaaS fees plus workarounds cost more than owning the software.',
			},
			{
				q: 'How do you stop scope creep?',
				a: 'Written backlog, change orders, and a named product owner on your side who can say no.',
			},
			{
				q: 'Can we start with an MVP?',
				a: 'Yes. We prefer one department or one region live first, then expand with lessons from real usage.',
			},
			{
				q: 'Do you sign NDAs?',
				a: 'On request. We work least-privilege and keep secrets in your vaults when possible.',
			},
			{
				q: 'What do you hand over?',
				a: 'Repo, infra notes, test suite, and a walkthrough with your technical and ops leads.',
			},
		],
	},
	'landing-pages': {
		meta: {
			navTitle: 'Landing Pages',
			seoTitle: 'Landing Page Design & Development | Shipping Labs',
			metaDescription:
				'Campaign landing pages with message match, mobile speed, form routing, and analytics—plus templates marketing can reuse.',
		},
		hero: {
			eyebrow: 'LANDING PAGES',
			h1: 'Landing pages that match the ad—and convert on mobile.',
			lede:
				'We build focused URLs for paid media, launches, and experiments—fast LCP, honest tracking, and forms your sales team recognises.',
			sub: 'Tell us the campaign and success metric. We align copy, speed, and pixels before the flight goes live.',
		},
		problemsEyebrow: 'CAMPAIGN FRICTION',
		problemsH2: 'Where spend leaks before the form',
		problems: [
			{
				id: 'lp-message-mismatch',
				title: 'The ad promises one thing, the page another',
				summary: 'Headline, offer, and CTA echo the creative—no generic homepage bait-and-switch.',
			},
			{
				id: 'lp-slow-mobile',
				title: 'Mobile scores kill quality rank',
				summary: 'Asset discipline and script budget tuned on throttled networks—not only office Wi‑Fi.',
			},
			{
				id: 'lp-tracking-broken',
				title: 'Leads show up without source',
				summary: 'UTMs, events, and CRM fields tested in staging before media spend switches on.',
			},
			{
				id: 'lp-dev-queue',
				title: 'Every new page waits on engineering',
				summary: 'Templates or CMS blocks so marketing clones the next flight without a two-week ticket.',
			},
			{
				id: 'lp-no-learn',
				title: 'Tests run but winners disappear',
				summary: 'Documented variants, analytics readouts, and a backlog of what to try next—not one-off hacks.',
			},
		],
		faqs: [
			{
				q: 'How fast can a landing page go live?',
				a: 'A single focused page is often two to four weeks from signed brief—assuming creative and legal approvals move on your side.',
			},
			{
				q: 'Do you work inside our existing site?',
				a: 'Yes. We build on your stack or ship a standalone URL with DNS and tracking documented either way.',
			},
			{
				q: 'Can you fix a page without redesigning the whole site?',
				a: 'Often. Speed, form, and tracking rescues are a defined scope when the rest of the site can stay as-is.',
			},
			{
				q: 'Do you run A/B tests?',
				a: 'We build variants and wire measurement; ongoing test cadence can be a separate retainer with a monthly backlog.',
			},
			{
				q: 'What do we need to provide?',
				a: 'Offer, audience, success metric, brand assets, and access to ads, analytics, and CRM for QA.',
			},
		],
	},
	'digital-marketing': {
		meta: {
			navTitle: 'Digital Marketing',
			seoTitle: 'Digital Marketing | Shipping Labs',
			metaDescription:
				'Channel plans tied to leads and revenue—landing pages, tracking, and monthly numbers your leadership can audit. No vanity dashboards.',
		},
		hero: {
			eyebrow: 'DIGITAL MARKETING',
			h1: 'Marketing measured on pipeline, not impressions.',
			lede:
				'We connect SEO, paid search, social, and landing pages to conversion tracking your finance team trusts—then iterate on what actually fills the calendar.',
			sub: 'Pick the leak below. We fix tracking and offer clarity before scaling spend.',
		},
		problemsEyebrow: 'REVENUE LEAKS',
		problemsH2: 'Where spend disappears without leads',
		problems: [
			{
				id: 'dm-tracking-blind',
				title: 'Ads run but SQL does not know source',
				summary: 'UTMs, form values, and CRM fields align so sales sees which campaign booked the meeting.',
			},
			{
				id: 'dm-landing-mismatch',
				title: 'Clicks land on a generic homepage',
				summary: 'Purpose-built pages per offer with one action, speed, and copy matched to the ad or keyword.',
			},
			{
				id: 'dm-channel-spray',
				title: 'Every channel is “kind of on”',
				summary: 'We pick two or three channels with proof of fit for your deal size—not a twelve-tactic slide that never executes.',
			},
			{
				id: 'dm-report-vanity',
				title: 'Monthly decks show likes, not meetings',
				summary: 'Reports tie to cost per lead, qualified rate, and revenue influenced—with notes on what we changed and why.',
			},
			{
				id: 'dm-site-gap',
				title: 'Traffic hits a slow or confusing site',
				summary: 'We flag UX and speed fixes with dev when needed so campaigns are not pouring into a broken bucket.',
			},
		],
		faqs: [
			{
				q: 'Do you guarantee lead volume?',
				a: 'No. We guarantee honest tracking, clear tests, and documented work. Markets move—we adjust with you.',
			},
			{
				q: 'Do you also build the website?',
				a: 'Yes when landing pages or speed fixes are the bottleneck. We coordinate so creative and code ship together.',
			},
			{
				q: 'What does the first 90 days look like?',
				a: 'Audit, tracking fix, one or two channels live, baseline report, then scale or cut based on numbers.',
			},
			{
				q: 'Minimum engagement?',
				a: 'We quote retainers after audit. Small pilots are possible when tracking and one channel are the whole job.',
			},
			{
				q: 'Who owns ad accounts?',
				a: 'You do. We get scoped access and document billing and permissions.',
			},
		],
	},
	'seo-services': {
		meta: {
			navTitle: 'SEO Services',
			seoTitle: 'SEO Services | Shipping Labs',
			metaDescription:
				'Technical SEO, intent-led pages, and internal linking that earn enquiries—not ranking promises. Audit first, 90-day plan you can execute.',
		},
		hero: {
			eyebrow: 'SEO SERVICES',
			h1: 'SEO that turns search into qualified enquiries.',
			lede:
				'We fix crawl and speed issues, map keywords to pages that match buyer intent, and measure leads—not just positions on a chart.',
			sub: 'Start with the technical or content gap that blocks everything else.',
		},
		problemsEyebrow: 'SEARCH GAPS',
		problemsH2: 'Why organic traffic stalls',
		problems: [
			{
				id: 'seo-crawl-mess',
				title: 'Google cannot reliably crawl the site',
				summary: 'Indexation, canonicals, and sitemap errors get cleared so new pages actually enter search results.',
			},
			{
				id: 'seo-intent-miss',
				title: 'Pages rank for the wrong searches',
				summary: 'Keyword-to-page map tied to services you want to sell—not blog fluff that attracts students.',
			},
			{
				id: 'seo-thin-service',
				title: 'Service pages are one paragraph deep',
				summary: 'On-page structure, FAQs, and proof blocks that answer what buyers ask before they call.',
			},
			{
				id: 'seo-local-blind',
				title: 'Local buyers never see you in map packs',
				summary: 'Location signals, GBP hygiene, and landing patterns for the cities you actually serve.',
			},
			{
				id: 'seo-no-loop',
				title: 'Nobody closes the loop on what worked',
				summary: 'Search Console, analytics, and lead tags reviewed monthly with a short “do next” list.',
			},
		],
		faqs: [
			{
				q: 'Do you guarantee rankings?',
				a: 'No. We guarantee technical fixes, transparent reporting, and recommendations grounded in your market.',
			},
			{
				q: 'Can you SEO a site you did not build?',
				a: 'Yes. Audit comes first—we tell you what dev work is required versus content alone.',
			},
			{
				q: 'Do you write content?',
				a: 'Briefs, outlines, and edits yes. Full production is scoped separately when you want volume.',
			},
			{
				q: 'How long until we see movement?',
				a: 'Technical wins can show in weeks. Competitive terms take quarters— we set expectations in the 90-day plan.',
			},
			{
				q: 'How do you work with our dev team?',
				a: 'Tickets with repro steps and acceptance criteria—not vague “make it faster” notes.',
			},
		],
	},
	'social-media-marketing': {
		meta: {
			navTitle: 'Social Media Marketing',
			seoTitle: 'Social Media Marketing | Shipping Labs',
			metaDescription:
				'LinkedIn, Instagram, and paid social with a content rhythm ops can sustain—community replies scoped, enquiries tracked. Channel fit before volume.',
		},
		hero: {
			eyebrow: 'SOCIAL MEDIA MARKETING',
			h1: 'Social that builds trust and surfaces enquiries.',
			lede:
				'We choose networks where your buyers actually scroll, set a realistic posting rhythm, and tie profile traffic to forms and DMs your sales team answers.',
			sub: 'Pick the friction below. We simplify before we scale creative.',
		},
		problemsEyebrow: 'CHANNEL FRICTION',
		problemsH2: 'Why social feels busy but empty',
		problems: [
			{
				id: 'smm-wrong-network',
				title: 'You post where your buyers are not',
				summary: 'Channel choice follows deal size and industry—B2B depth on LinkedIn versus impulse on Meta when that is true.',
			},
			{
				id: 'smm-inconsistent',
				title: 'Bursts of posts then silence',
				summary: 'A sustainable calendar with batch production so founders are not filming at midnight every week.',
			},
			{
				id: 'smm-dm-pile',
				title: 'DMs and comments sit unanswered',
				summary: 'Reply rules, macros, and escalation to sales when someone asks for pricing or a call.',
			},
			{
				id: 'smm-creative-random',
				title: 'Creative does not match the offer',
				summary: 'Templates and hooks aligned to one offer per quarter so followers know what to do next.',
			},
			{
				id: 'smm-boost-blind',
				title: 'Boosted posts burn budget with no lead tag',
				summary: 'Paid social uses landing URLs and pixels so boosted reach shows up in CRM—not only in-platform charts.',
			},
		],
		faqs: [
			{
				q: 'Which networks do you handle?',
				a: 'Usually LinkedIn and Instagram for B2B services, Meta and YouTube when consumer creative wins. We say no when a channel is a poor fit.',
			},
			{
				q: 'Do you post every day?',
				a: 'Only if quality holds. We agree frequency up front—consistency beats arbitrary daily volume.',
			},
			{
				q: 'Organic or paid?',
				a: 'Often both: organic for trust, paid for reach on proven posts. Budget is yours—we recommend caps.',
			},
			{
				q: 'What do you need from us?',
				a: 'Brand assets, product access, and someone who can approve copy within a few days.',
			},
			{
				q: 'How do you report?',
				a: 'Reach, clicks, enquiries, and notable conversations—not follower counts alone.',
			},
		],
	},
	'content-marketing': {
		meta: {
			navTitle: 'Content Marketing',
			seoTitle: 'Content Marketing | Shipping Labs',
			metaDescription:
				'Buyer guides, comparison pages, and case stories on your site—mapped to search intent and sales objections. Editorial calendar ops can maintain.',
		},
		hero: {
			eyebrow: 'CONTENT MARKETING',
			h1: 'Content that answers buyers before sales calls.',
			lede:
				'We plan topics from sales objections and search intent, publish on your marketing site as durable pages, and measure which pieces feed qualified leads.',
			sub: 'Name the knowledge gap below. We prioritize pages that shorten the sales cycle.',
		},
		problemsEyebrow: 'CONTENT GAPS',
		problemsH2: 'When blogs do not move pipeline',
		problems: [
			{
				id: 'cm-topics-random',
				title: 'Topics come from brainstorms, not search or deals',
				summary: 'Topic map built from win-loss notes, support themes, and keyword gaps your closers recognize.',
			},
			{
				id: 'cm-voice-drift',
				title: 'Writers sound generic, not like your team',
				summary: 'Voice guide, interview snippets, and SME review so technical buyers trust the page.',
			},
			{
				id: 'cm-buried-site',
				title: 'Good pieces live only in a blog graveyard',
				summary: 'Pages linked from service hubs and internal CTAs so discovery is not left to RSS.',
			},
			{
				id: 'cm-no-proof',
				title: 'Claims lack numbers or customer context',
				summary: 'Case blocks and worked examples—even anonymized—so procurement has something to forward.',
			},
			{
				id: 'cm-stale',
				title: 'Pages age while product changes',
				summary: 'Refresh queue with owners and dates so pricing and feature copy does not lie quietly.',
			},
		],
		faqs: [
			{
				q: 'Where does content live?',
				a: 'On your marketing site as structured pages unless you decide otherwise. No mandatory WordPress blog.',
			},
			{
				q: 'Do you write in our voice?',
				a: 'Yes—with your inputs. We do not publish without an approver on your side.',
			},
			{
				q: 'How many pieces in month one?',
				a: 'Often two to four substantial pages after strategy—not thirty thin posts.',
			},
			{
				q: 'Do you handle design?',
				a: 'Layouts fit your existing site system. Custom illustrations are scoped when needed.',
			},
			{
				q: 'How do you measure success?',
				a: 'Assisted leads, time on page for ICP segments, and rankings for target intents—not word count.',
			},
		],
	},
	'cloud-services': {
		meta: {
			navTitle: 'Cloud Services',
			seoTitle: 'Cloud Services | Shipping Labs',
			metaDescription:
				'AWS, Azure, and GCP architecture, IaC, and observability in accounts you own. Security baselines and runbooks your ops team can run day to day.',
		},
		hero: {
			eyebrow: 'CLOUD SERVICES',
			h1: 'Cloud setup your team can operate and afford.',
			lede:
				'We design environments, infrastructure as code, and monitoring in your cloud accounts—so deploys are repeatable and bills do not surprise finance.',
			sub: 'Point at the pain below. We stabilize before we optimize.',
		},
		problemsEyebrow: 'CLOUD OPS',
		problemsH2: 'What breaks reliability and budget',
		problems: [
			{
				id: 'cs-account-sprawl',
				title: 'Resources spread with no naming or ownership',
				summary: 'Landing zone patterns, tags, and guardrails so every env has an owner and a purpose.',
			},
			{
				id: 'cs-manual-deploy',
				title: 'Deploys are SSH and hope',
				summary: 'IaC pipelines with peer review so production changes are traceable and reversible.',
			},
			{
				id: 'cs-bill-shock',
				title: 'Monthly cloud bill keeps climbing unexplained',
				summary: 'Right-sizing, idle resource cleanup, and budgets with alerts before finance escalates.',
			},
			{
				id: 'cs-blind-incident',
				title: 'Outages start with “is it us or them?”',
				summary: 'Logs, metrics, and traces wired to on-call playbooks—not a inbox full of customer complaints first.',
			},
			{
				id: 'cs-secret-mess',
				title: 'Keys and secrets live in chat logs',
				summary: 'Secret stores, rotation notes, and least-privilege IAM documented for audits.',
			},
		],
		faqs: [
			{
				q: 'Which cloud providers?',
				a: 'AWS, Azure, and Google Cloud. We recommend one primary unless compliance forces split.',
			},
			{
				q: 'Who owns the account?',
				a: 'You should. We work inside your org with scoped roles.',
			},
			{
				q: 'Do you offer 24/7 managed ops?',
				a: 'Defined on-call packages when needed—not generic “managed cloud” without SLAs.',
			},
			{
				q: 'Can you fix an existing messy account?',
				a: 'After a read-only review we propose cleanup waves that do not take production down.',
			},
			{
				q: 'What do you deliver?',
				a: 'Architecture diagram, IaC repos, monitoring dashboards, and runbooks for common failures.',
			},
		],
	},
	'cloud-migration': {
		meta: {
			navTitle: 'Cloud Migration',
			seoTitle: 'Cloud Migration | Shipping Labs',
			metaDescription:
				'Move apps and data to AWS, Azure, or GCP with dependency maps, rehearsal cutovers, and rollback your ops team rehearses—not surprise weekend outages.',
		},
		hero: {
			eyebrow: 'CLOUD MIGRATION',
			h1: 'Cloud migration planned around business hours.',
			lede:
				'We map dependencies, migrate in waves, and rehearse cutovers with data checks—so production moves when ops signs off, not when a calendar date looks bold.',
			sub: 'Tell us what cannot go down. We sequence the move around that.',
		},
		problemsEyebrow: 'MIGRATION RISK',
		problemsH2: 'What causes failed cutovers',
		problems: [
			{
				id: 'cmig-unknown-deps',
				title: 'Hidden integrations break on move night',
				summary: 'Dependency inventory includes batch jobs, VPN paths, and forgotten cron—not only the main app.',
			},
			{
				id: 'cmig-data-drift',
				title: 'Data counts do not match after copy',
				summary: 'Checksums and row counts at each wave with a rollback window if validation fails.',
			},
			{
				id: 'cmig-dns-panic',
				title: 'DNS and TLS cutover is untested',
				summary: 'Rehearsal cutovers in lower envs with TTL planning so rollback is a known button.',
			},
			{
				id: 'cmig-lift-wrong',
				title: 'Lift-and-shift doubled cost without benefit',
				summary: 'Target architecture decisions upfront—sometimes refactor one service before moving the herd.',
			},
			{
				id: 'cmig-no-runbook',
				title: 'On-call has no playbook the Monday after',
				summary: 'Runbooks, access, and vendor contacts handed to your ops lead before we leave the war room.',
			},
		],
		faqs: [
			{
				q: 'How much downtime should we plan?',
				a: 'Often minutes to a few hours for rehearsed cutovers. We quote per system after discovery.',
			},
			{
				q: 'Lift-and-shift or refactor?',
				a: 'Depends on age and cost. We document tradeoffs—you choose per wave.',
			},
			{
				q: 'What do you need from us?',
				a: 'Access, maintenance windows, and a named decision maker for go/no-go.',
			},
			{
				q: 'Will our bill drop after migration?',
				a: 'Sometimes. We include a cost review after move—savings often need right-sizing in month two.',
			},
			{
				q: 'Can you migrate databases with near-zero loss?',
				a: 'We use replication and cutover patterns suited to your RPO. Exact method follows audit.',
			},
		],
	},
	'cloud-consulting': {
		meta: {
			navTitle: 'Cloud Consulting',
			seoTitle: 'Cloud Consulting | Shipping Labs',
			metaDescription:
				'Architecture reviews and cloud roadmaps that end in decisions—cost, risk, and sequenced next steps—not decks that sit in email. Independent advice.',
		},
		hero: {
			eyebrow: 'CLOUD CONSULTING',
			h1: 'Cloud consulting that ends in decisions.',
			lede:
				'We review accounts, architecture, and spend—then hand you a prioritized plan your engineering and finance leads can execute or hand to us to implement.',
			sub: 'Bring the question that keeps coming up in leadership meetings. We answer with evidence.',
		},
		problemsEyebrow: 'DECISION BLOCKERS',
		problemsH2: 'Why cloud strategy stalls',
		problems: [
			{
				id: 'cc-slide-deck',
				title: 'Strategy decks never become a backlog',
				summary: 'Deliverables are sequenced work items with owners—not fifty slides of options.',
			},
			{
				id: 'cc-vendor-bias',
				title: 'Advice sounds like a reseller pitch',
				summary: 'We are paid for the review—not hidden rebates. Recommendations name tradeoffs openly.',
			},
			{
				id: 'cc-cost-opaque',
				title: 'Finance cannot forecast cloud spend',
				summary: 'Cost model with growth scenarios and the top ten drivers finance can challenge.',
			},
			{
				id: 'cc-compliance-gap',
				title: 'Auditors ask questions nobody can answer',
				summary: 'Gap notes against your framework—SOC, HIPAA, or internal policy—with remediation order.',
			},
			{
				id: 'cc-talent-gap',
				title: 'Team lacks skills for the target state',
				summary: 'Training and hiring notes paired with architecture so the plan is buildable.',
			},
		],
		faqs: [
			{
				q: 'How long does a review take?',
				a: 'Typical architecture and cost review is two to four weeks depending on account size and access.',
			},
			{
				q: 'Do you need admin access?',
				a: 'Read-only is enough for most reviews. Write access only when we agree on scoped tasks.',
			},
			{
				q: 'Will you implement what you recommend?',
				a: 'Optional. The review stands alone if you want your team or another vendor to execute.',
			},
			{
				q: 'Multi-cloud advice?',
				a: 'We explain when multi-cloud helps and when it is expensive complexity—no default “use everything.”',
			},
			{
				q: 'What format is the output?',
				a: 'Written report, architecture diagrams, and a backlog-ready summary your PM can import.',
			},
		],
	},
	'qa-testing': {
		meta: {
			navTitle: 'QA and Software Testing',
			seoTitle: 'QA and Software Testing | Shipping Labs',
			metaDescription:
				'Test strategy, manual exploration, and regression before release—web, mobile, and API—with a go/no-go note ops and engineering both trust.',
		},
		hero: {
			eyebrow: 'QA & SOFTWARE TESTING',
			h1: 'QA that protects every release.',
			lede:
				'We plan tests around how your users actually work, run regression before deploy, and give a clear release recommendation—not a spreadsheet nobody reads.',
			sub: 'Name the quality gap below. We start where outages would hurt most.',
		},
		problemsEyebrow: 'RELEASE RISK',
		problemsH2: 'Why bugs reach customers',
		problems: [
			{
				id: 'qa-no-strategy',
				title: 'Testing is whatever someone has time for',
				summary: 'Risk-based test plan with critical paths signed by product and ops before the first sprint ends.',
			},
			{
				id: 'qa-env-drift',
				title: 'Staging does not look like production',
				summary: 'Env parity checklist so tests reflect real integrations, flags, and data shapes.',
			},
			{
				id: 'qa-regression-skip',
				title: 'Hotfixes ship without retesting neighbors',
				summary: 'Regression packs run on a schedule and on every release candidate—not only the changed line.',
			},
			{
				id: 'qa-bug-chaos',
				title: 'Defects live in Slack, not a system',
				summary: 'Severities, repro steps, and owners in your tracker so nothing disappears in thread history.',
			},
			{
				id: 'qa-release-guess',
				title: 'Go-live is a gut call',
				summary: 'Written go/no-go with open severity-one and two lists so leadership decides with facts.',
			},
		],
		faqs: [
			{
				q: 'Manual or automated?',
				a: 'Both when it pays off. Exploratory and release gates manual. Repeat checks automated in your CI.',
			},
			{
				q: 'When should QA join a project?',
				a: 'At requirements—cheaper than after build. We still help mid-flight when launches are stuck.',
			},
			{
				q: 'Which tools?',
				a: 'Playwright, Cypress, Postman, and your tracker. We fit your stack when possible.',
			},
			{
				q: 'Can you work with our developers?',
				a: 'Yes. We report bugs engineers can reproduce on the first try.',
			},
			{
				q: 'How do you charge?',
				a: 'Fixed scope per release or monthly engagement with defined test coverage—not vague hourly buckets.',
			},
		],
	},
	'automation-testing': {
		meta: {
			navTitle: 'Automation Testing',
			seoTitle: 'Automation Testing | Shipping Labs',
			metaDescription:
				'Playwright, Cypress, and API suites in your CI—stable selectors, flake fixes, and tests that fail for real bugs. Maintainable code your team owns.',
		},
		hero: {
			eyebrow: 'AUTOMATION TESTING',
			h1: 'Automation that runs on every build.',
			lede:
				'We automate the paths that break often—checkout, login, core APIs—and wire them into CI so failures block deploys instead of surprising users.',
			sub: 'Pick the reliability problem below. We automate what hurts, not everything.',
		},
		problemsEyebrow: 'CI TRUST',
		problemsH2: 'Why automated suites get ignored',
		problems: [
			{
				id: 'at-flake-fatigue',
				title: 'Red builds that rerun-and-pray',
				summary: 'We hunt flake—waits, data, env—and stabilize before adding more tests.',
			},
			{
				id: 'at-brittle-selectors',
				title: 'UI tests break on every CSS tweak',
				summary: 'Selectors and page objects aligned with how frontend actually ships.',
			},
			{
				id: 'at-slow-pipeline',
				title: 'Suite takes longer than the deploy',
				summary: 'Parallel runs, smoke versus full tiers, and API checks where UI is overkill.',
			},
			{
				id: 'at-no-owner',
				title: 'Nobody maintains tests after consultants leave',
				summary: 'Docs, patterns, and handover so your engineers extend suites without fear.',
			},
			{
				id: 'at-wrong-layer',
				title: 'Everything is end-to-end browser tests',
				summary: 'API and contract tests cover logic. UI covers critical journeys only.',
			},
		],
		faqs: [
			{
				q: 'Playwright or Cypress?',
				a: 'Depends on browsers, mobile web, and team skill. We pick together after a short spike.',
			},
			{
				q: 'Can you add tests to a repo with none?',
				a: 'Yes. We start with smoke on critical paths, then widen coverage by risk.',
			},
			{
				q: 'How do you reduce flake?',
				a: 'Deterministic data, isolated accounts, and retries only where truly needed—with root-cause tickets.',
			},
			{
				q: 'Do you run tests in our CI?',
				a: 'We configure GitHub Actions, GitLab, or Jenkins in your org—you own the pipeline.',
			},
			{
				q: 'What is not worth automating?',
				a: 'One-off experiments, volatile third-party UIs, and areas better served by monitoring—we say so upfront.',
			},
		],
	},
	'performance-testing': {
		meta: {
			navTitle: 'Performance Testing',
			seoTitle: 'Performance Testing | Shipping Labs',
			metaDescription:
				'Load and stress tests with k6 or JMeter before traffic spikes—bottleneck report your engineers can fix, with optional retest after changes.',
		},
		hero: {
			eyebrow: 'PERFORMANCE TESTING',
			h1: 'Performance testing before traffic spikes hit.',
			lede:
				'We simulate realistic load on web and APIs, find bottlenecks in app and infra, and hand engineers a prioritized fix list—not only a graph from a tool.',
			sub: 'Tell us the event or growth curve you fear. We test against that story.',
		},
		problemsEyebrow: 'SCALE SURPRISES',
		problemsH2: 'What breaks under real load',
		problems: [
			{
				id: 'pt-no-baseline',
				title: 'Nobody knows current capacity',
				summary: 'Baseline run with agreed concurrency and error budgets before we call a target “safe.”',
			},
			{
				id: 'pt-unreal-scenario',
				title: 'Tests use one login and fake data',
				summary: 'Scenarios mirror production mix—reads, writes, spikes at checkout or payroll.',
			},
			{
				id: 'pt-env-fake',
				title: 'Results from a laptop-sized env',
				summary: 'We flag when staging cannot represent prod and what minimum parity we need.',
			},
			{
				id: 'pt-blame-circle',
				title: 'App and infra teams argue without data',
				summary: 'Evidence split by DB, app tier, and network so fixes have an owner.',
			},
			{
				id: 'pt-fix-unverified',
				title: 'Optimizations ship without retest',
				summary: 'Optional verification run after changes so improvements are proven, not assumed.',
			},
		],
		faqs: [
			{
				q: 'When in the project should we test?',
				a: 'Before big launches, marketing spikes, or major refactors—not the night before go-live if avoidable.',
			},
			{
				q: 'Can you test APIs only?',
				a: 'Yes. Often the fastest way to find backend limits without brittle browser load.',
			},
			{
				q: 'Do you need production access?',
				a: 'Usually not. Staging with production-like data volume is preferred. Prod tests only with strict guardrails.',
			},
			{
				q: 'Which tools?',
				a: 'k6 and JMeter commonly. We use what fits your CI and team comfort.',
			},
			{
				q: 'What deliverable do we get?',
				a: 'Scenario doc, results, bottleneck analysis, and recommended fixes in priority order.',
			},
		],
	},
	'mobile-app-testing': {
		meta: {
			navTitle: 'Mobile App Testing',
			seoTitle: 'Mobile App Testing | Shipping Labs',
			metaDescription:
				'iOS and Android testing on real devices—functional, interruption, and store readiness—with a release recommendation before you submit.',
		},
		hero: {
			eyebrow: 'MOBILE APP TESTING',
			h1: 'Mobile testing on the devices users actually own.',
			lede:
				'We test Android and iOS builds on real hardware and OS versions your analytics show—calls, notifications, offline, and store rules included.',
			sub: 'Flag the risk below. We cover devices and flows before review or a big campaign.',
		},
		problemsEyebrow: 'DEVICE REALITY',
		problemsH2: 'What store review and users catch',
		problems: [
			{
				id: 'mat-os-long-tail',
				title: 'Crashes only on older OS versions',
				summary: 'Coverage follows your analytics long tail—not only the latest iPhone on Wi‑Fi.',
			},
			{
				id: 'mat-interrupt',
				title: 'Calls and notifications break active tasks',
				summary: 'Interruption, background, and low-memory cases scripted like a commuter’s day.',
			},
			{
				id: 'mat-store-policy',
				title: 'Review fails on privacy or login rules',
				summary: 'Checklist against current store guidelines before you upload the binary.',
			},
			{
				id: 'mat-beta-chaos',
				title: 'TestFlight feedback never becomes tickets',
				summary: 'Structured beta notes with severities tied to builds so dev has repro steps.',
			},
			{
				id: 'mat-automation-gap',
				title: 'No automated smoke on new builds',
				summary: 'Appium smoke on critical paths in CI when it pays off—scoped to stability first.',
			},
		],
		faqs: [
			{
				q: 'Real devices or emulators?',
				a: 'Both. Emulators for speed, real devices for sensors, push, and store-like behavior.',
			},
			{
				q: 'Can you test our TestFlight or internal track?',
				a: 'Yes. We need build access and test accounts with realistic roles.',
			},
			{
				q: 'Do you automate mobile tests?',
				a: 'When suites are stable. We start manual on new apps, automate smoke as flows settle.',
			},
			{
				q: 'What if review already failed?',
				a: 'We reproduce, document for store resubmission, and retest the fixed build.',
			},
			{
				q: 'How do you report?',
				a: 'Device matrix, cases run, defects with media, and ship/no-ship guidance.',
			},
		],
	},
	'security-testing': {
		meta: {
			navTitle: 'Security Testing',
			seoTitle: 'Security Testing | Shipping Labs',
			metaDescription:
				'Web, API, mobile, and cloud security testing with clear severity findings and fix guidance—scoped rules of engagement before we touch your env.',
		},
		hero: {
			eyebrow: 'SECURITY TESTING',
			h1: 'Security testing before attackers find the gap.',
			lede:
				'We test apps and APIs within agreed rules—manual and automated—then report findings your engineering team can fix with severity, repro, and retest options.',
			sub: 'Share the compliance or customer pressure below. We scope testing to match.',
		},
		problemsEyebrow: 'EXPOSURE',
		problemsH2: 'Weaknesses teams discover too late',
		problems: [
			{
				id: 'st-auth-hole',
				title: 'Broken access control on APIs',
				summary: 'Role hopping and IDOR checks on real endpoints—not only login page scans.',
			},
			{
				id: 'st-data-leak',
				title: 'Sensitive fields visible in responses',
				summary: 'We trace PII and tokens through APIs, logs, and error pages your support sees.',
			},
			{
				id: 'st-config-drift',
				title: 'Cloud buckets and headers misconfigured',
				summary: 'Cloud and app config reviewed against baselines with fixes ranked by exploitability.',
			},
			{
				id: 'st-scan-only',
				title: 'Automated scans with no human follow-up',
				summary: 'Manual testing on auth flows and business logic scanners miss.',
			},
			{
				id: 'st-fix-chase',
				title: 'Findings sit open when customers ask for proof',
				summary: 'Retest of closed issues and a customer-ready summary when you need to show progress.',
			},
		],
		faqs: [
			{
				q: 'How is this different from a full VAPT audit?',
				a: 'Security testing is scoped engineering assurance. Formal VAPT or compliance audits may need broader evidence—we tell you which you need.',
			},
			{
				q: 'Do you test production?',
				a: 'Staging preferred. Production only with written rules, windows, and rate limits.',
			},
			{
				q: 'How are findings shared?',
				a: 'Encrypted report with severity, steps, and fix hints. Sensitive details stay off email.',
			},
			{
				q: 'Will you exploit findings beyond proof?',
				a: 'No. We demonstrate impact within scope and stop.',
			},
			{
				q: 'Can you retest after fixes?',
				a: 'Yes. Retest is scoped per finding set so you can close customer questionnaires.',
			},
			{
				q: 'How long does testing take?',
				a: 'Depends on app size and auth complexity. We quote after a short scoping call.',
			},
		],
	},
};