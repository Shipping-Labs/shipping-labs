import type { ServiceJourneyStep } from '@/data/catalog/flagships/service-experience-types';
import type { StudioBentoItem } from '@/data/studio-bento';

export const DIGITAL_GROWTH_FLAGSHIP_SLUGS = new Set([
	'digital-marketing',
	'seo-services',
	'social-media-marketing',
	'content-marketing',
]);

export type DigitalGrowthOffering = {
	id: string;
	index: string;
	title: string;
	detail: string;
};

export type DigitalGrowthPageData = {
	heroVisual: 'funnel' | 'serp' | 'social' | 'editorial';
	offeringsEyebrow: string;
	offeringsH2: string;
	offeringsLede: string;
	offerings: DigitalGrowthOffering[];
	typesEyebrow: string;
	typesH2: string;
	types: { title: string; body: string }[];
	processSteps: { index: string; label: string }[];
	pulseMetrics: { label: string; from: string; to: string }[];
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

const HANDOFF = [
	{
		title: 'Accounts you control',
		body: 'Ads, analytics, Search Console, and social profiles stay in your org—we document access and billing.',
	},
	{
		title: 'Tracking spec that matches live tags',
		body: 'UTMs, events, and CRM fields written down so the next agency is not reverse-engineering GTM.',
	},
	{
		title: 'Baselines before scale',
		body: 'Cost per lead, qualified rate, and assisted revenue captured so tests have a before state.',
	},
	{
		title: 'A retainer or exit plan',
		body: 'Monthly backlog with owners—or a clean handoff pack if you take execution in-house.',
	},
] as const;

const DM_BENTO: StudioBentoItem[] = [
	{
		id: 'audit',
		title: 'Tracking audit',
		summary: 'Tags, pixels, and form fields mapped to CRM objects.',
		hoverSummary: 'Fix blind spend before raising budget.',
	},
	{
		id: 'channels',
		title: 'Channel plan',
		summary: 'Two or three bets with budgets and success metrics.',
		hoverSummary: 'No twelve-tactic slide that never ships.',
	},
	{
		id: 'creative',
		title: 'Landing + creative',
		summary: 'Message-matched pages and ad variants in one sprint.',
		hoverSummary: 'Dev coordinated when speed is the leak.',
	},
	{
		id: 'report',
		title: 'Pipeline report',
		summary: 'CPL, SQL rate, and influenced revenue—not vanity charts.',
		hoverSummary: 'Notes on what we changed and why.',
	},
	{
		id: 'iterate',
		wide: true,
		title: 'Iterate or cut',
		summary: 'Scale winners, kill losers, document learnings for leadership.',
		hoverSummary: 'Finance can audit the numbers.',
	},
];

export const DIGITAL_GROWTH_PAGE_DATA: Record<string, DigitalGrowthPageData> = {
	'digital-marketing': {
		heroVisual: 'funnel',
		offeringsEyebrow: 'CHANNEL EXECUTION',
		offeringsH2: 'Campaigns wired to pipeline—not vanity charts',
		offeringsLede:
			'Paid search, social, landing pages, and reporting your sales and finance teams can audit. Pick a lane below and watch how we run it.',
		offerings: [
			{
				id: 'paid',
				index: '01',
				title: 'Paid search & social',
				detail: 'Search and social ads with UTMs, match-type discipline, and landing URLs per offer—not one generic homepage.',
			},
			{
				id: 'funnel',
				index: '02',
				title: 'Funnels & landing pages',
				detail: 'Single-action pages, thank-you events, and speed fixes so spend is not poured into a broken bucket.',
			},
			{
				id: 'analytics',
				index: '03',
				title: 'Attribution & analytics',
				detail: 'GTM/GA4, CRM source fields, and dashboards that tie spend to qualified meetings.',
			},
			{
				id: 'email',
				index: '04',
				title: 'Lifecycle & nurture',
				detail: 'Email flows triggered from CRM stages—not batch blasts nobody measures.',
			},
			{
				id: 'retainer',
				index: '05',
				title: 'Monthly growth retainer',
				detail: 'Prioritized test backlog, creative refreshes, and a report leadership actually reads.',
			},
		],
		typesEyebrow: 'GROWTH DISCIPLINE',
		typesH2: 'What proper digital marketing includes',
		types: [
			{ title: 'Honest tracking first', body: 'Fix tags and CRM routing before scaling budget.' },
			{ title: 'Offer-level landing pages', body: 'One promise, one CTA, mobile-fast.' },
			{ title: 'Channel fit over volume', body: 'Fewer channels executed well.' },
			{ title: 'Creative testing rhythm', body: 'Hypotheses, variants, and kill rules.' },
			{ title: 'Sales-visible reporting', body: 'Source on every SQL—not deck fluff.' },
			{ title: 'Dev when the site leaks', body: 'We coordinate speed and UX fixes.' },
		],
		processSteps: [
			{ index: '01', label: 'Audit' },
			{ index: '02', label: 'Track' },
			{ index: '03', label: 'Launch' },
			{ index: '04', label: 'Report' },
		],
		pulseMetrics: [
			{ label: 'Cost / qualified lead', from: '$284', to: '$142' },
			{ label: 'Source-tagged SQL', from: '38%', to: '91%' },
			{ label: 'Landing LCP (mobile)', from: '4.2s', to: '1.9s' },
		],
		outcomeHeadline: 'Spend you can defend in a board deck',
		outcomeLede: 'Leads arrive with context, pages match ads, and monthly numbers tie to pipeline.',
		outcomePoints: [
			'Tracking spec your RevOps team signs off',
			'Landing pages per offer with measured conversion',
			'Channel plan with caps and kill criteria',
			'Reports tied to CPL and influenced revenue',
		],
		handoffHeadline: 'From leaky spend to accountable growth',
		handoffLede: 'We fix measurement, ship pages, run tests—and leave accounts and docs in your hands.',
		handoffPillars: HANDOFF,
		journeyEyebrow: 'FROM AUDIT TO SCALE',
		journeyH2: 'How we run digital marketing',
		journeyLede: 'Audit tracking, launch focused channels, report on pipeline impact, then iterate with data.',
		journeySteps: [
			{ title: 'Audit & baseline', summary: 'Tags, forms, CRM fields, and current CPL documented.' },
			{ title: 'Fix attribution', summary: 'UTMs, events, and hidden fields aligned to sales views.' },
			{ title: 'Launch focused tests', summary: 'One or two channels with matched landing pages.' },
			{ title: 'Report on pipeline', summary: 'Qualified leads and influenced revenue—not impressions.' },
			{
				title: 'Scale or cut',
				wide: true,
				summary: 'Double down on winners with leadership-visible notes each month.',
			},
		],
		deliveryBento: DM_BENTO,
	},
	'seo-services': {
		heroVisual: 'serp',
		offeringsEyebrow: 'ORGANIC GROWTH',
		offeringsH2: 'Search visibility that feeds enquiries',
		offeringsLede:
			'Technical fixes, intent-led pages, and reporting on leads—not ranking screenshots alone.',
		offerings: [
			{
				id: 'technical',
				index: '01',
				title: 'Technical SEO',
				detail: 'Crawl, indexation, canonicals, sitemaps, and Core Web Vitals blockers cleared first.',
			},
			{
				id: 'intent',
				index: '02',
				title: 'Intent & keyword map',
				detail: 'Keywords mapped to service pages you want to sell—not blog traffic that never converts.',
			},
			{
				id: 'onpage',
				index: '03',
				title: 'On-page & internal links',
				detail: 'Headings, FAQs, proof blocks, and hub links that answer buyer questions.',
			},
			{
				id: 'local',
				index: '04',
				title: 'Local & maps',
				detail: 'Location templates, GBP hygiene, and map-pack signals for cities you serve.',
			},
			{
				id: 'report',
				index: '05',
				title: 'Search Console loop',
				detail: 'Monthly review of queries, clicks, and lead tags with a short do-next list.',
			},
		],
		typesEyebrow: 'SEO HABITS',
		typesH2: 'What a serious SEO engagement covers',
		types: [
			{ title: 'Crawl before content', body: 'Fix indexation so new pages can rank.' },
			{ title: 'Buyer intent pages', body: 'Service hubs—not generic blogs.' },
			{ title: 'Dev-ready tickets', body: 'Repro steps for speed and schema fixes.' },
			{ title: 'Internal linking system', body: 'Hubs, breadcrumbs, and contextual links.' },
			{ title: 'Lead-tagged measurement', body: 'Forms and calls tied to landing URLs.' },
			{ title: '90-day honest roadmap', body: 'No ranking guarantees—clear priorities.' },
		],
		processSteps: [
			{ index: '01', label: 'Crawl' },
			{ index: '02', label: 'Map' },
			{ index: '03', label: 'Ship' },
			{ index: '04', label: 'Measure' },
		],
		pulseMetrics: [
			{ label: 'Indexed service URLs', from: '12', to: '48' },
			{ label: 'Organic qualified leads', from: '4/mo', to: '19/mo' },
			{ label: 'CWV pass (mobile)', from: '42%', to: '88%' },
		],
		outcomeHeadline: 'Organic traffic you can tie to revenue',
		outcomeLede: 'Technical health, intent pages, and a monthly loop your team can keep running.',
		outcomePoints: [
			'Crawl and speed issues fixed with dev tickets',
			'Keyword-to-page map aligned to services',
			'On-page structure sales recognizes',
			'Search Console + lead reporting together',
		],
		handoffHeadline: 'SEO your dev and marketing share',
		handoffLede: 'Clear specs, prioritized backlog, and measurement—not a one-time audit PDF.',
		handoffPillars: HANDOFF,
		journeyEyebrow: 'FROM CRAWL TO CONVERSIONS',
		journeyH2: 'How we run SEO',
		journeyLede: 'Technical foundation, intent pages, internal links, then monthly measurement on leads.',
		journeySteps: [
			{ title: 'Technical audit', summary: 'Crawl errors, speed, and indexation fixed first.' },
			{ title: 'Intent map', summary: 'Keywords tied to pages that close deals.' },
			{ title: 'On-page upgrades', summary: 'Structure, FAQs, proof, and internal links.' },
			{ title: 'Ship with dev', summary: 'Tickets with acceptance criteria—not vague notes.' },
			{ title: 'Monthly loop', wide: true, summary: 'Queries, rankings, and qualified leads reviewed together.' },
		],
		deliveryBento: [
			{ id: 'crawl', title: 'Crawl report', summary: 'Indexation and redirect issues prioritized.' },
			{ id: 'map', title: 'Keyword map', summary: 'Service pages tied to buyer intent.' },
			{ id: 'onpage', title: 'On-page pack', summary: 'Titles, FAQs, and internal link plan.' },
			{ id: 'local', title: 'Local kit', summary: 'GBP + location templates when relevant.' },
			{
				id: 'loop',
				wide: true,
				title: 'Monthly SEO loop',
				summary: 'Search Console, leads, and next actions documented.',
			},
		],
	},
	'social-media-marketing': {
		heroVisual: 'social',
		offeringsEyebrow: 'SOCIAL EXECUTION',
		offeringsH2: 'Channels where buyers actually scroll',
		offeringsLede:
			'Rhythm, creative, community replies, and paid boost—with enquiries tracked beyond in-app charts.',
		offerings: [
			{
				id: 'linkedin',
				index: '01',
				title: 'LinkedIn depth',
				detail: 'Founder-led and company posts with one offer per quarter—CTAs to landing pages, not link dumps.',
			},
			{
				id: 'visual',
				index: '02',
				title: 'Visual channels',
				detail: 'Instagram or Meta when creative and offer fit—not every network because it exists.',
			},
			{
				id: 'calendar',
				index: '03',
				title: 'Content calendar',
				detail: 'Batch production and approval windows so posting is not a midnight panic.',
			},
			{
				id: 'community',
				index: '04',
				title: 'Replies & DMs',
				detail: 'Macros, escalation to sales, and SLAs when someone asks for pricing.',
			},
			{
				id: 'paid-social',
				index: '05',
				title: 'Paid social boost',
				detail: 'Pixels, landing URLs, and CRM tags on boosted posts—not vanity reach.',
			},
		],
		typesEyebrow: 'SOCIAL DISCIPLINE',
		typesH2: 'What sustainable social marketing includes',
		types: [
			{ title: 'Channel fit first', body: 'B2B depth vs impulse creative—chosen deliberately.' },
			{ title: 'Sustainable cadence', body: 'Quality beats arbitrary daily volume.' },
			{ title: 'Offer-aligned creative', body: 'Templates hooks buyers recognize.' },
			{ title: 'Community ownership', body: 'Replies routed—not left in notifications.' },
			{ title: 'Tracked boosts', body: 'Paid posts tie to landing and CRM.' },
			{ title: 'Reporting on enquiries', body: 'DMs and clicks that became meetings.' },
		],
		processSteps: [
			{ index: '01', label: 'Fit' },
			{ index: '02', label: 'Plan' },
			{ index: '03', label: 'Produce' },
			{ index: '04', label: 'Measure' },
		],
		pulseMetrics: [
			{ label: 'Profile → landing clicks', from: '0.4%', to: '2.1%' },
			{ label: 'DMs answered < 4h', from: '31%', to: '94%' },
			{ label: 'Tagged social SQL', from: '0', to: '11/mo' },
		],
		outcomeHeadline: 'Social that surfaces real conversations',
		outcomeLede: 'Consistent posts, answered DMs, and boosts that show up in CRM—not only in-app charts.',
		outcomePoints: [
			'Channel plan matched to deal size',
			'Calendar ops can actually maintain',
			'Reply playbooks sales trusts',
			'Paid social with landing + pixel QA',
		],
		handoffHeadline: 'From random posts to a social system',
		handoffLede: 'Templates, calendar, and tracking—plus optional retainer for creative and community.',
		handoffPillars: HANDOFF,
		journeyEyebrow: 'FROM CHANNEL FIT TO ENQUIRIES',
		journeyH2: 'How we run social marketing',
		journeyLede: 'Pick networks, plan rhythm, produce in batches, measure enquiries.',
		journeySteps: [
			{ title: 'Channel fit', summary: 'Where buyers scroll for your price point.' },
			{ title: 'Calendar & templates', summary: 'Batch creative with approval SLAs.' },
			{ title: 'Publish & engage', summary: 'Replies and DMs with escalation rules.' },
			{ title: 'Boost with tracking', summary: 'Landing URLs and pixels verified.' },
			{ title: 'Report enquiries', wide: true, summary: 'Clicks, DMs, and meetings—not follower counts alone.' },
		],
		deliveryBento: [
			{ id: 'strategy', title: 'Channel plan', summary: 'Networks, cadence, and offer focus.' },
			{ id: 'templates', title: 'Creative templates', summary: 'Hooks, layouts, and brand guardrails.' },
			{ id: 'calendar', title: 'Editorial calendar', summary: 'Batch slots and approval owners.' },
			{ id: 'community', title: 'Reply playbook', summary: 'Macros and sales escalation.' },
			{ id: 'paid', wide: true, title: 'Boost kit', summary: 'Pixels, UTMs, and landing QA checklist.' },
		],
	},
	'content-marketing': {
		heroVisual: 'editorial',
		offeringsEyebrow: 'EDITORIAL ENGINE',
		offeringsH2: 'Pages that shorten the sales cycle',
		offeringsLede:
			'Guides, comparisons, and case stories mapped to objections and search intent—linked from service hubs, not buried in a blog graveyard.',
		offerings: [
			{
				id: 'guides',
				index: '01',
				title: 'Buyer guides',
				detail: 'Long-form pages from win-loss and support themes—with SME review built in.',
			},
			{
				id: 'compare',
				index: '02',
				title: 'Comparison & alternatives',
				detail: 'Honest comparison pages procurement forwards without a call first.',
			},
			{
				id: 'cases',
				index: '03',
				title: 'Case stories',
				detail: 'Outcome blocks with numbers—even anonymized—linked from service pages.',
			},
			{
				id: 'hub',
				index: '04',
				title: 'Content hubs',
				detail: 'Topic clusters with internal links so discovery is not left to RSS.',
			},
			{
				id: 'refresh',
				index: '05',
				title: 'Refresh queue',
				detail: 'Owners and dates so pricing and feature copy does not lie quietly.',
			},
		],
		typesEyebrow: 'CONTENT DISCIPLINE',
		typesH2: 'What content marketing that moves pipeline includes',
		types: [
			{ title: 'Topics from deals', body: 'Win-loss and support drive the map.' },
			{ title: 'Voice your buyers trust', body: 'SME review—not generic AI tone.' },
			{ title: 'Hub-linked discovery', body: 'Service pages point to proof.' },
			{ title: 'Structured on-site pages', body: 'Durable URLs—not Medium posts.' },
			{ title: 'Measured assists', body: 'Leads influenced by content path.' },
			{ title: 'Refresh ownership', body: 'Stale pages flagged on a schedule.' },
		],
		processSteps: [
			{ index: '01', label: 'Map' },
			{ index: '02', label: 'Draft' },
			{ index: '03', label: 'Publish' },
			{ index: '04', label: 'Measure' },
		],
		pulseMetrics: [
			{ label: 'Assisted qualified leads', from: '2/mo', to: '14/mo' },
			{ label: 'Hub-linked assets', from: '6', to: '28' },
			{ label: 'Avg. time on ICP pages', from: '0:42', to: '2:18' },
		],
		outcomeHeadline: 'Content sales forwards before calls',
		outcomeLede: 'Pages mapped to objections, linked from hubs, and measured on assisted pipeline.',
		outcomePoints: [
			'Topic map from deals and search gaps',
			'Voice guide and SME review workflow',
			'Case and comparison pages with proof',
			'Refresh queue with named owners',
		],
		handoffHeadline: 'From brainstorms to an editorial system',
		handoffLede: 'Calendar, templates, and measurement—your team can keep publishing without us.',
		handoffPillars: HANDOFF,
		journeyEyebrow: 'FROM TOPICS TO ASSISTS',
		journeyH2: 'How we run content marketing',
		journeyLede: 'Topic map, drafts with review, publish on-site, measure assists monthly.',
		journeySteps: [
			{ title: 'Topic map', summary: 'Objections, keywords, and hub gaps prioritized.' },
			{ title: 'Draft & review', summary: 'Outlines, SME calls, voice guide applied.' },
			{ title: 'Publish on-site', summary: 'Structured pages linked from services.' },
			{ title: 'Promote internally', summary: 'Sales snippets and hub CTAs—not orphan posts.' },
			{ title: 'Measure assists', wide: true, summary: 'Leads and engagement on ICP segments.' },
		],
		deliveryBento: [
			{ id: 'map', title: 'Topic map', summary: 'Priority pages with intent and owner.' },
			{ id: 'voice', title: 'Voice guide', summary: 'Samples and words to avoid.' },
			{ id: 'pages', title: 'Published pages', summary: 'Guides, cases, comparisons live on-site.' },
			{ id: 'hub', title: 'Hub links', summary: 'Service CTAs into content clusters.' },
			{ id: 'refresh', wide: true, title: 'Refresh queue', summary: 'Dates and owners for stale URLs.' },
		],
	},
};

export function getDigitalGrowthPageData(slug: string): DigitalGrowthPageData | undefined {
	return DIGITAL_GROWTH_PAGE_DATA[slug];
}