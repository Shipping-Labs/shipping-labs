import type { ServiceJourneyStep } from '@/data/catalog/flagships/service-experience-types';
import type { StudioBentoItem } from '@/data/studio-bento';

export const WEB_MOBILE_FLAGSHIP_SLUGS = new Set([
	'mobile-app-development',
	'website-development',
	'web-application-development',
	'landing-pages',
]);

export type WebMobileOffering = {
	id: string;
	index: string;
	title: string;
	detail: string;
};

export type WebMobileTypeCell = {
	title: string;
	body: string;
};

export type WebMobilePageData = {
	offeringsEyebrow: string;
	offeringsH2: string;
	offeringsLede: string;
	offerings: WebMobileOffering[];
	typesEyebrow: string;
	typesH2: string;
	typesAccent?: string;
	types: WebMobileTypeCell[];
	processSteps: { index: string; label: string }[];
	outcomeHeadline: string;
	outcomeLede: string;
	outcomePoints: readonly string[];
	handoffHeadline: string;
	handoffLede: string;
	handoffPillars: readonly { title: string; body: string }[];
	journeyEyebrow: string;
	journeyH2: string;
	journeyLede: string;
	journeySteps: ServiceJourneyStep[];
	deliveryBento: StudioBentoItem[];
};

const SHARED_HANDOFF_PILLARS = [
	{
		title: 'Live with real users',
		body: 'Launched on proper hosting and app stores, with analytics showing who signs up, buys, and comes back.',
	},
	{
		title: 'Easy to grow',
		body: 'Built on mainstream technology, so adding features next quarter is fast and affordable—not a rebuild.',
	},
	{
		title: 'Measurable baselines',
		body: 'Speed, conversion, or crash baselines captured at launch so the next change has a reference.',
	},
	{
		title: 'Support after launch',
		body: 'Fixes, improvements, and new features on a simple monthly plan when you need them.',
	},
] as const;

export const WEB_MOBILE_PAGE_DATA: Record<string, WebMobilePageData> = {
	'mobile-app-development': {
		offeringsEyebrow: 'WHAT WE BUILD',
		offeringsH2: 'Mobile products around real field and customer jobs',
		offeringsLede:
			'Native or cross-platform when the tradeoff is written first—offline, device APIs, push, and releases your ops team can run.',
		offerings: [
			{
				id: 'consumer',
				index: '01',
				title: 'Customer-facing apps',
				detail:
					'Self-service, bookings, and account tasks with auth, payments when needed, and support paths that do not dead-end in a web view.',
			},
			{
				id: 'field',
				index: '02',
				title: 'Field and operations',
				detail:
					'Capture, checklists, signatures, and photo uploads with offline queues and sync rules tested on real networks.',
			},
			{
				id: 'b2b',
				index: '03',
				title: 'B2B and partner apps',
				detail:
					'Role-based access, branded experiences, and integrations back to ERP or CRM without exporting CSVs at night.',
			},
			{
				id: 'legacy-mobile',
				index: '04',
				title: 'Rebuild or rescue',
				detail:
					'Audit of an existing app—signing, backend contracts, store status—and a plan to fix or replace without losing users.',
			},
			{
				id: 'companion',
				index: '05',
				title: 'Companion to your web product',
				detail:
					'Focused mobile workflows that extend a portal or SaaS—you do not rebuild the entire platform on a phone.',
			},
		],
		typesEyebrow: 'DELIVERY FOCUS',
		typesH2: 'Built for stores, devices, and the team that supports them',
		typesAccent: 'mobile',
		types: [
			{ title: 'iOS and Android release path', body: 'TestFlight, internal tracks, store listings, and review fixes before submission.' },
			{ title: 'Offline-first when it matters', body: 'Queues, conflict rules, and recovery—not “error: no connection” on the floor.' },
			{ title: 'Push and in-app messaging', body: 'Event-driven notifications with opt-in flows legal and marketing can sign.' },
			{ title: 'Device QA matrix', body: 'OS versions and screen sizes your users carry—not only the latest demo device.' },
			{ title: 'Crash and performance monitoring', body: 'Symbols, dashboards, and alert routing to the right owner.' },
			{ title: 'APIs you already have', body: 'Reuse backend services; add mobile-friendly endpoints where payloads were wrong.' },
		],
		processSteps: [
			{ index: '01', label: 'Scope' },
			{ index: '02', label: 'Design' },
			{ index: '03', label: 'Build' },
			{ index: '04', label: 'Ship' },
		],
		outcomeHeadline: 'An app customers keep opening—and you keep improving',
		outcomeLede: 'Store-ready builds, smooth releases, and crash monitoring—not a demo that stalls at v1.',
		outcomePoints: [
			'Users on supported OS versions with a tested upgrade path',
			'Offline and sync behaviour your field team trusts',
			'Push and deep links tied to real backend events',
			'Ratings and reviews that grow with every release',
		],
		handoffHeadline: 'From prototype to an app your customers keep opening',
		handoffLede:
			'We choose stack based on device needs, release cadence, and who maintains it—not a default framework slide.',
		handoffPillars: SHARED_HANDOFF_PILLARS,
		journeyEyebrow: 'FROM IDEA TO STORE',
		journeyH2: 'How we ship mobile apps',
		journeyLede: 'A focused first release, device-ready builds, staged rollout, and a team trained to run it.',
		journeySteps: [
			{
				title: 'Define the first release',
				summary:
					'One workflow, supported devices, and integrations—agreed before design exploration eats the budget.',
			},
			{
				title: 'Design for thumbs and glare',
				summary: 'Flows and components in Figma with states for offline, errors, and permissions—not only happy paths.',
			},
			{
				title: 'Build with staging backends',
				summary: 'Feature flags, test accounts, and CI producing signed builds your QA can install without us.',
			},
			{
				title: 'Harden and submit',
				summary: 'Privacy labels, crash fixes, performance passes, and store assets reviewed with your marketing.',
			},
			{
				title: 'Launch and monitor',
				wide: true,
				summary: 'Phased rollout, crash dashboards, and fast fixes—then new features driven by what users actually do.',
			},
		],
		deliveryBento: [
			{
				id: 'product-ui',
				title: 'Store-ready binaries',
				summary: 'Signed builds, listing copy, and screenshots aligned with brand.',
				hoverSummary: 'Review feedback handled before customers see a broken v1.',
			},
			{
				id: 'micro',
				title: 'Offline and sync',
				summary: 'Queues and conflict handling documented for support.',
				hoverSummary: 'Test scripts for airplane mode and flaky LTE.',
			},
			{
				id: 'strategy',
				title: 'Release channels',
				summary: 'Internal, beta, and production tracks with owners.',
				hoverSummary: 'Your team can ship a hotfix without a vendor gate.',
			},
			{
				id: 'seo',
				title: 'Analytics and crashes',
				summary: 'Events that map to business actions—not vanity taps.',
				hoverSummary: 'Crash symbols and alerting wired to the right Slack or PagerDuty.',
			},
			{
				id: 'full-stack',
				wide: true,
				title: 'Backend contracts',
				summary: 'APIs, auth, and webhooks in your environments with test users.',
				hoverSummary: 'Mobile-specific payloads where the web API was too heavy.',
			},
		],
	},
	'website-development': {
		offeringsEyebrow: 'WHAT WE BUILD',
		offeringsH2: 'Marketing sites that sales and search can defend',
		offeringsLede:
			'Sitemaps tied to conversion paths—service pages, proof, forms, and CMS fields marketing can actually edit.',
		offerings: [
			{
				id: 'corporate',
				index: '01',
				title: 'Corporate and brand sites',
				detail:
					'Multi-page presence with clear service hierarchy, leadership proof, and contact flows routed to CRM.',
			},
			{
				id: 'replatform',
				index: '02',
				title: 'Redesigns and replatforms',
				detail:
					'URL maps, redirects, and metadata preserved so launch day is not a traffic cliff.',
			},
			{
				id: 'cms',
				index: '03',
				title: 'CMS you control',
				detail:
					'Sanity, WordPress, or headless—preview, roles, and a training session so edits do not need a developer.',
			},
			{
				id: 'perf',
				index: '04',
				title: 'Performance and Core Web Vitals',
				detail:
					'Image pipelines, font strategy, and script budget tuned for mobile networks your buyers use.',
			},
			{
				id: 'local',
				index: '05',
				title: 'Multi-location and local SEO',
				detail:
					'Location templates, structured data, and landing patterns for the cities you actually serve.',
			},
		],
		typesEyebrow: 'SITE OUTCOMES',
		typesH2: 'What a proper website engagement includes',
		typesAccent: 'website',
		types: [
			{ title: 'Messaging and sitemap workshop', body: 'Agreed page list and hero copy before high-fi design multiplies.' },
			{ title: 'Design system basics', body: 'Components that survive page two—not one-off Figma artboards.' },
			{ title: 'On-page SEO structure', body: 'Titles, meta, headings, and internal links—not a plugin checklist only.' },
			{ title: 'Forms and CRM routing', body: 'Source tracking, spam handling, and notifications sales recognises.' },
			{ title: 'Analytics and Search Console', body: 'Baselines on go-live so the next campaign has a before/after.' },
			{ title: 'Accessibility and compliance', body: 'Contrast, focus, and forms that work with keyboards and screen readers.' },
		],
		processSteps: [
			{ index: '01', label: 'Discover' },
			{ index: '02', label: 'Design' },
			{ index: '03', label: 'Build' },
			{ index: '04', label: 'Launch' },
		],
		outcomeHeadline: 'A site that loads fast and turns visits into conversations',
		outcomeLede: 'Clear offer, credible proof, tracked leads—and editors who are not afraid to publish.',
		outcomePoints: [
			'Core Web Vitals and mobile speed you can show stakeholders',
			'Sitemap and copy ops and sales aligned on',
			'Forms and CRM hooks with source context intact',
			'CMS training and docs so updates do not stall on dev queue',
		],
		handoffHeadline: 'From brief to a site your marketing team runs',
		handoffLede:
			'Next.js or CMS—we pick for speed, editorial control, and who maintains it after launch, not for hype.',
		handoffPillars: SHARED_HANDOFF_PILLARS,
		journeyEyebrow: 'FROM SITEMAP TO LIVE',
		journeyH2: 'How we build business websites',
		journeyLede: 'Structure and messaging first, then design, build, SEO checks, and measured launch.',
		journeySteps: [
			{
				title: 'Align offer and sitemap',
				summary: 'Pages, proof, and conversion paths documented—stakeholders sign before visual exploration.',
			},
			{
				title: 'Design key templates',
				summary: 'Home, service, and contact patterns in a system engineering can implement pixel-accurate.',
			},
			{
				title: 'Build and integrate',
				summary: 'CMS or Next.js, forms, analytics, and redirects staged on your hosting.',
			},
			{
				title: 'SEO and speed pass',
				summary: 'Metadata, sitemaps, structured data, and performance budget signed off pre-launch.',
			},
			{
				title: 'Launch and train',
				wide: true,
				summary: 'Go-live checklist, editor training, and a short hypercare window for content fixes.',
			},
		],
		deliveryBento: [
			{
				id: 'strategy',
				title: 'Signed sitemap',
				summary: 'Page list, goals, and owners—not a surprise page count at invoice time.',
				hoverSummary: 'Messaging doc ops and sales can point to.',
			},
			{
				id: 'product-ui',
				title: 'Designed templates',
				summary: 'Figma + built pages for core journeys.',
				hoverSummary: 'Responsive behaviour specified, not guessed in CSS.',
			},
			{
				id: 'seo',
				title: 'SEO pack',
				summary: 'Titles, redirects, sitemap, and Search Console set up so Google finds you from day one.',
				hoverSummary: 'Migration crawl compared when replatforming.',
			},
			{
				id: 'micro',
				title: 'CMS or content layer',
				summary: 'Fields, preview, and roles for editors.',
				hoverSummary: 'Short Loom or live training included.',
			},
			{
				id: 'full-stack',
				wide: true,
				title: 'Hosting and CI',
				summary: 'Deploy pipeline, env vars, and DNS notes in your accounts.',
				hoverSummary: 'Fast, secure hosting with uptime monitoring.',
			},
		],
	},
	'web-application-development': {
		offeringsEyebrow: 'WHAT WE BUILD',
		offeringsH2: 'Logged-in products that run operations',
		offeringsLede:
			'Portals, dashboards, and SaaS-style apps with roles, audit trails, and deployments your engineering team can operate.',
		offerings: [
			{
				id: 'portal',
				index: '01',
				title: 'Customer and partner portals',
				detail: 'Accounts, orders, documents, and support—permissions modelled on how your org actually sells and serves.',
			},
			{
				id: 'internal',
				index: '02',
				title: 'Internal ops tools',
				detail: 'Replace spreadsheets with validated workflows, history, and exports finance and compliance can audit.',
			},
			{
				id: 'saas',
				index: '03',
				title: 'SaaS MVP and v1',
				detail: 'Auth, billing, onboarding, and admin—scoped to prove retention before you fund every roadmap item.',
			},
			{
				id: 'integrate',
				index: '04',
				title: 'Integration-heavy apps',
				detail: 'ERP, CRM, payments, and webhooks with visible error queues—not silent failures overnight.',
			},
			{
				id: 'extend',
				index: '05',
				title: 'Extend existing products',
				detail: 'New modules on a codebase we audit first—extend safely or isolate behind APIs when needed.',
			},
		],
		typesEyebrow: 'APP DISCIPLINE',
		typesH2: 'Production habits baked in from sprint one',
		typesAccent: 'webapp',
		types: [
			{ title: 'Role-based access', body: 'Test users for each hat; no “everyone is admin” shortcuts.' },
			{ title: 'API-first integrations', body: 'Contracts, retries, and dead-letter visibility for ops.' },
			{ title: 'CI/CD and staging', body: 'Parity environments and rollback steps documented.' },
			{ title: 'Data model clarity', body: 'Migrations, indexing, and pagination before tables hurt.' },
			{ title: 'Observability', body: 'Logs and alerts tied to business workflows—not only server CPU.' },
			{ title: 'Readable mainstream stack', body: 'Popular frameworks, so growing your team later is easy.' },
		],
		processSteps: [
			{ index: '01', label: 'Discover' },
			{ index: '02', label: 'Architect' },
			{ index: '03', label: 'Build' },
			{ index: '04', label: 'Operate' },
		],
		outcomeHeadline: 'Software that survives real users and real Mondays',
		outcomeLede: 'Tested before launch, integrations that alert you when something breaks, and room to grow.',
		outcomePoints: [
			'Permissions and audit behaviour tested before go-live',
			'Integrations with queues ops can see and replay',
			'Deploy and rollback runbooks—not forbidden Friday releases',
			'Dashboards that show how the business is running, in real time',
		],
		handoffHeadline: 'From spreadsheet chaos to a system of record',
		handoffLede:
			'We align stack with your team\'s skills and long-term ownership—usually modern web APIs and Postgres, adapted to what you already run.',
		handoffPillars: SHARED_HANDOFF_PILLARS,
		journeyEyebrow: 'FROM WORKFLOW TO PRODUCT',
		journeyH2: 'How we ship web applications',
		journeyLede: 'One painful workflow first, proved in staging, then expanded release by release.',
		journeySteps: [
			{
				title: 'Model the workflow',
				summary: 'Roles, steps, integrations, and edge cases mapped with your team before the build starts.',
			},
			{
				title: 'Architect and spike',
				summary: 'Auth, data model, and riskiest integration proven in a thin vertical slice.',
			},
			{
				title: 'Iterate in production-like staging',
				summary: 'Demos on real data shapes; regressions caught in CI on critical paths.',
			},
			{
				title: 'Operational readiness',
				summary: 'Monitoring, backups, on-call notes, and support playbooks for launch week.',
			},
			{
				title: 'Launch and expand',
				wide: true,
				summary: 'Go live with your team, then add the next workflow once the first one is paying off.',
			},
		],
		deliveryBento: [
			{
				id: 'strategy',
				title: 'A clear first release',
				summary: 'One workflow, one success metric, launched fast.',
				hoverSummary: 'Changes priced upfront—no silent overruns.',
			},
			{
				id: 'product-ui',
				title: 'Product UI',
				summary: 'Dashboards and flows for the core job.',
				hoverSummary: 'Accessible components and loading/error states specified.',
			},
			{
				id: 'micro',
				title: 'Auth and roles',
				summary: 'Models, tests, and admin tooling for access changes.',
				hoverSummary: 'SSO when enterprise buyers require it.',
			},
			{
				id: 'seo',
				title: 'Integrations',
				summary: 'Webhooks and sync jobs with failure visibility.',
				hoverSummary: 'Sandbox credentials and replay tools for support.',
			},
			{
				id: 'full-stack',
				wide: true,
				title: 'CI/CD and ops',
				summary: 'Pipelines, environments, and infra-as-code in your accounts.',
				hoverSummary: 'Rollback tested—not theoretical.',
			},
		],
	},
	'custom-web-development': {
		offeringsEyebrow: 'WHAT WE BUILD',
		offeringsH2: 'Bespoke web when templates and SaaS duct tape fail',
		offeringsLede:
			'Portals, configurators, and internal tools shaped around your approvals, pricing rules, and partner journeys.',
		offerings: [
			{
				id: 'portal-custom',
				index: '01',
				title: 'Partner and vendor portals',
				detail: 'Dealer, franchise, or supplier flows with branding, entitlements, and logs legal can review.',
			},
			{
				id: 'configurator',
				index: '02',
				title: 'Configurators and guided selling',
				detail: 'Rules engines and quotes that match how sales actually prices—not a generic cart hack.',
			},
			{
				id: 'ops-replace',
				index: '03',
				title: 'Operational replacements',
				detail: 'Kill the spreadsheet and the Access DB—with migration and training for the team that lived in them.',
			},
			{
				id: 'unify',
				index: '04',
				title: 'Unify SaaS sprawl',
				detail: 'One surface for staff with integrations behind it so data has a single owner.',
			},
			{
				id: 'phased',
				index: '05',
				title: 'Phased custom programs',
				detail: 'Monthly demoable outcomes—fund the next slice only after the last one is in production.',
			},
		],
		typesEyebrow: 'WHEN CUSTOM WINS',
		typesH2: 'Signs the engagement is worth bespoke build',
		typesAccent: 'custom',
		types: [
			{ title: 'Process is the moat', body: 'Workflows that differentiate you—not commodity CRUD.' },
			{ title: 'Compliance and audit', body: 'Trails, approvals, and data residency requirements packaged SaaS cannot meet.' },
			{ title: 'Economics of ownership', body: 'License + integration cost exceeds building for a 3-year horizon.' },
			{ title: 'Partner experience', body: 'External users need your rules, SLAs, and branding end-to-end.' },
			{ title: 'Change control', body: 'Written backlog, product owner on your side, change orders priced clearly.' },
			{ title: 'Exit strategy', body: 'Documentation and stack choices so you are not permanently vendor-locked.' },
		],
		processSteps: [
			{ index: '01', label: 'Assess' },
			{ index: '02', label: 'Phase' },
			{ index: '03', label: 'Deliver' },
			{ index: '04', label: 'Transfer' },
		],
		outcomeHeadline: 'Custom software that finishes—and stays maintainable',
		outcomeLede: 'Phased funding, demoable months, and engineering choices your team can carry after us.',
		outcomePoints: [
			'Spreadsheet-critical workflows replaced with validated apps',
			'Integrations behind one surface instead of five Zapier bridges',
			'Monthly milestones with working software—not slide decks',
			'Handover that includes tests, docs, and optional support lane',
		],
		handoffHeadline: 'Built around your process—not a product roadmap',
		handoffLede:
			'We document business rules as we build so custom does not mean only the agency understands it.',
		handoffPillars: SHARED_HANDOFF_PILLARS,
		journeyEyebrow: 'FROM WORKAROUND TO OWNED SOFTWARE',
		journeyH2: 'How we run custom web programs',
		journeyLede: 'Assessment, phased roadmap, incremental delivery, and transfer when each phase earns the next.',
		journeySteps: [
			{
				title: 'Find the expensive workaround',
				summary: 'Interviews and shadowing—where time, risk, and revenue leak today.',
			},
			{
				title: 'Phase zero and architecture',
				summary: 'Thin vertical slice, integration map, and written phases with demo dates.',
			},
			{
				title: 'Deliver in slices',
				summary: 'Each phase shippable to a real user group; feedback before the next tranche is funded.',
			},
			{
				title: 'Harden and compliance',
				summary: 'Security review, performance, and audit behaviours before wider rollout.',
			},
			{
				title: 'Transfer ownership',
				wide: true,
				summary: 'Repo access, pairing, and support options—your team runs the roadmap.',
			},
		],
		deliveryBento: [
			{
				id: 'strategy',
				title: 'Phase roadmap',
				summary: 'Funded slices with demo definitions.',
				hoverSummary: 'Stop/continue decisions at each gate.',
			},
			{
				id: 'product-ui',
				title: 'Bespoke UX',
				summary: 'Flows that match approvals and edge cases you already know.',
				hoverSummary: 'Prototypes for the riskiest decisions early.',
			},
			{
				id: 'micro',
				title: 'Rules and calculations',
				summary: 'Pricing, eligibility, and compliance encoded with tests.',
				hoverSummary: 'Compared against legacy outputs before cutover.',
			},
			{
				id: 'seo',
				title: 'Integration hub',
				summary: 'CRM, ERP, payments—single ownership of sync.',
				hoverSummary: 'Failure alerts to ops, not silent drift.',
			},
			{
				id: 'full-stack',
				wide: true,
				title: 'Transfer package',
				summary: 'Tests, docs, env access, pairing sessions.',
				hoverSummary: 'Optional retainers tied to a backlog.',
			},
		],
	},
	'landing-pages': {
		offeringsEyebrow: 'CAMPAIGN PAGES',
		offeringsH2: 'Landing pages that match the ad—and convert on mobile',
		offeringsLede:
			'Focused URLs for campaigns, launches, and experiments: fast LCP, clear CTA, tracking your finance team can audit.',
		offerings: [
			{
				id: 'campaign',
				index: '01',
				title: 'Paid campaign pages',
				detail:
					'Message match from ad to headline to form—UTM discipline and conversion events wired to Ads and CRM.',
			},
			{
				id: 'launch',
				index: '02',
				title: 'Product and launch pages',
				detail:
					'Single-offer storytelling with proof, FAQ, and waitlist or checkout—timed to your release calendar.',
			},
			{
				id: 'template',
				index: '03',
				title: 'Template systems',
				detail:
					'Reusable blocks in your CMS or component library so marketing ships the next campaign without a dev sprint.',
			},
			{
				id: 'cro',
				index: '04',
				title: 'CRO and experiment support',
				detail:
					'Hypotheses, variant builds, and analytics readouts—keep winners, kill losers, document learnings.',
			},
			{
				id: 'speed',
				index: '05',
				title: 'Speed and form fixes',
				detail:
					'Rescue pages that score poorly on mobile—trim assets, fix forms, and align pixels without rebuilding the whole site.',
			},
		],
		typesEyebrow: 'PAGE QUALITY',
		typesH2: 'What every landing engagement targets',
		typesAccent: 'landing',
		types: [
			{ title: 'Message match', body: 'Headline and offer echo the campaign—no bait-and-switch.' },
			{ title: 'Mobile-first layout', body: 'Thumb-friendly CTA, readable type, no hero carousels that hide the button.' },
			{ title: 'Sub-3s perceived load', body: 'Image discipline, font subsetting, and script budget on real throttled networks.' },
			{ title: 'Tracking integrity', body: 'Pixels, events, and hidden fields mapped to CRM objects—not duplicate leads.' },
			{ title: 'Accessibility', body: 'Forms and contrast that work for every visitor—and ad platform policies.' },
			{ title: 'Reusable for marketing', body: 'Templates your team can clone, so the next campaign page is not a ticket to engineering.' },
		],
		processSteps: [
			{ index: '01', label: 'Brief' },
			{ index: '02', label: 'Design' },
			{ index: '03', label: 'Build' },
			{ index: '04', label: 'Measure' },
		],
		outcomeHeadline: 'Pages that earn their media spend',
		outcomeLede: 'Faster mobile experiences, honest tracking, and a path for marketing to run the next test.',
		outcomePoints: [
			'Message match from ad creative through thank-you page',
			'Core Web Vitals and speed scores defensible in a deck',
			'Events and leads attributed with source data intact',
			'Templates or clones for the next campaign without rework',
		],
		handoffHeadline: 'Campaign URLs that marketing can run again',
		handoffLede:
			'We plug into your current site or ship a standalone page—always with tracking and forms that feed your CRM.',
		handoffPillars: SHARED_HANDOFF_PILLARS,
		journeyEyebrow: 'FROM BRIEF TO LIVE URL',
		journeyH2: 'How we ship landing pages',
		journeyLede: 'Tight brief, fast design, build with tracking QA, launch before the media flight.',
		journeySteps: [
			{
				title: 'Brief and measurement',
				summary: 'Audience, offer, success metric, and tracking plan—signed before design starts.',
			},
			{
				title: 'Wireframe to visual',
				summary: 'One scroll narrative with CTA hierarchy; variant notes if testing headlines.',
			},
			{
				title: 'Build and tracking QA',
				summary: 'Forms, pixels, events, and speed budget; test leads in staging CRM.',
			},
			{
				title: 'Launch alignment',
				summary: 'DNS, CDN, and ad URL checklist with marketing—go-live timed to campaigns.',
			},
			{
				title: 'Readout and iterate',
				wide: true,
				summary: 'Early conversion readout and a backlog for tests—not a hit-and-forget deploy.',
			},
		],
		deliveryBento: [
			{
				id: 'strategy',
				title: 'Campaign brief',
				summary: 'Offer, audience, metric, and tracking map.',
				hoverSummary: 'Shared doc marketing and dev reference.',
			},
			{
				id: 'product-ui',
				title: 'Designed page',
				summary: 'Mobile-first layout with proof and FAQ blocks.',
				hoverSummary: 'Variant-ready when testing copy.',
			},
			{
				id: 'micro',
				title: 'Forms and CRM',
				summary: 'Routing, spam control, and hidden fields.',
				hoverSummary: 'Test submissions verified before spend.',
			},
			{
				id: 'seo',
				title: 'Analytics pack',
				summary: 'Events, pixels, and UTM conventions documented.',
				hoverSummary: 'Matches finance reporting fields.',
			},
			{
				id: 'full-stack',
				wide: true,
				title: 'Template or clone',
				summary: 'Reusable blocks for the next launch.',
				hoverSummary: 'Optional experiment backlog after week one.',
			},
		],
	},
};

export function getWebMobilePageData(slug: string): WebMobilePageData | undefined {
	return WEB_MOBILE_PAGE_DATA[slug];
}