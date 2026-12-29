import type { ServiceJourneyStep } from '@/data/catalog/flagships/service-experience-types';
import type { StudioBentoItem } from '@/data/studio-bento';

export type ClusterTemplateKey =
	| 'ai'
	| 'design'
	| 'enterprise'
	| 'web'
	| 'engineering'
	| 'growth'
	| 'cloud'
	| 'qa';

const ENGINEERING_JOURNEY: ServiceJourneyStep[] = [
	{
		title: 'Scope the job',
		summary:
			'We agree the business result, the systems involved, and who decides when something looks wrong—so the build aims at one clear win.',
	},
	{
		title: 'Design the first slice',
		summary:
			'Flows, screens, or APIs for the smallest useful version. Your operators review while it is still cheap to change.',
	},
	{
		title: 'Build and connect',
		summary:
			'We build the working product and connect it to the tools you already use, with a staging version you can click through every week.',
	},
	{
		title: 'Test like a real week',
		summary:
			'We run scenarios that match how your team works—not only happy paths. Fixes land before production traffic hits.',
	},
	{
		title: 'Launch and grow',
		wide: true,
		summary:
			'We take it live, train your team, and keep improving it from real usage—so the software keeps paying for itself after launch.',
	},
];

const DESIGN_JOURNEY: ServiceJourneyStep[] = [
	{
		title: 'Learn how work actually happens',
		summary: 'Interviews, shadowing, and existing data—not assumptions. We document pain before pixels.',
	},
	{
		title: 'Map flows and information',
		summary: 'Journeys, states, and content structure your team can sign off before visual polish eats the budget.',
	},
	{
		title: 'Design and prototype',
		summary: 'Figma (or your system) with components engineering can build. Clickable paths for the riskiest decisions.',
	},
	{
		title: 'Test with real users',
		summary: 'Short rounds with customers or staff. We fold findings into the system—not a report that sits in a folder.',
	},
	{
		title: 'Hand to engineering',
		wide: true,
		summary: 'Specs, tokens, and pairing sessions so build matches intent. Optional support through the first release.',
	},
];

const GROWTH_JOURNEY: ServiceJourneyStep[] = [
	{
		title: 'Align on the business job',
		summary: 'What launch, pipeline, or product metric this work supports—written in one sentence everyone agrees on.',
	},
	{
		title: 'Audit what exists',
		summary: 'Site, analytics, content, and channels. We note gaps without selling you a channel you do not need.',
	},
	{
		title: 'Plan and produce',
		summary: 'A calendar, owners, and assets tied to search or campaign reality—not vanity volume.',
	},
	{
		title: 'Ship and measure',
		summary: 'Tags, dashboards, and baselines so you can see movement. We fix what breaks in the first weeks.',
	},
	{
		title: 'Iterate or hand off',
		wide: true,
		summary: 'Playbooks and access for your team, or continued execution with clear monthly scope.',
	},
];

const CLOUD_JOURNEY: ServiceJourneyStep[] = [
	{
		title: 'Understand the estate',
		summary: 'Accounts, workloads, data paths, and who owns what. Access and cost reality on the table early.',
	},
	{
		title: 'Choose the target shape',
		summary: 'Architecture, regions, and guardrails—documented before migration or build starts.',
	},
	{
		title: 'Build or move in slices',
		summary: 'Phased cutovers with rollback. No big-bang unless the risk is explicitly accepted in writing.',
	},
	{
		title: 'Validate and observe',
		summary: 'Checks on performance, security, and alerts. Your operators know what “healthy” looks like.',
	},
	{
		title: 'Operate and optimize',
		wide: true,
		summary: 'Runbooks, cost review rhythm, and optional managed support—you keep the keys.',
	},
];

const QA_JOURNEY: ServiceJourneyStep[] = [
	{
		title: 'Define release risk',
		summary: 'What must not break, for whom, and on which devices or browsers. Test scope matches business risk—not everything everywhere.',
	},
	{
		title: 'Design the approach',
		summary: 'Mix of exploratory, automated, and performance checks. Clear entry and exit criteria for go-live.',
	},
	{
		title: 'Execute and log',
		summary: 'Issues with steps to reproduce, severity, and owner. No orphan screenshots without context.',
	},
	{
		title: 'Regression rhythm',
		summary: 'Automation where it pays off. Manual judgement where it does not. Pipelines your team can maintain.',
	},
	{
		title: 'Sign-off and improve',
		wide: true,
		summary: 'A release decision your leads can defend. Retros on what to automate or simplify next time.',
	},
];

function bentoEngineering(): StudioBentoItem[] {
	return [
		{
			id: 'strategy',
			title: 'Discovery that sticks',
			summary: 'The goal, the people involved, and the risks agreed early—so the first release solves a real problem.',
			hoverSummary: 'A short plan your business and tech leads both agree on.',
		},
		{
			id: 'product-ui',
			title: 'Product UI your team runs',
			summary: 'Screens and states that match real workflows—not demo chrome.',
			hoverSummary: 'Designed around the tasks your team does every day.',
		},
		{
			id: 'micro',
			title: 'Connected to your tools',
			summary: 'Accounting, CRM, WhatsApp and payments kept in sync—with alerts if anything fails.',
			hoverSummary: 'No more copying data between systems by hand.',
		},
		{
			id: 'seo',
			title: 'Results you can see',
			summary: 'Dashboards that show hours saved, errors caught and work moving faster.',
			hoverSummary: 'So you know the software is paying for itself.',
		},
		{
			id: 'full-stack',
			wide: true,
			title: 'Live, monitored, improving',
			summary: 'Launched to real users, watched closely, and improved after go-live.',
			hoverSummary: 'Ongoing support and new features when you need them.',
		},
	];
}

function bentoDesign(): StudioBentoItem[] {
	return [
		{
			id: 'strategy',
			title: 'Research that grounds design',
			summary: 'Who does what today, and where they stall.',
			hoverSummary: 'Artifacts engineers can trace back to decisions.',
		},
		{
			id: 'product-ui',
			title: 'UI systems, not one-offs',
			summary: 'Components, spacing, and tokens that scale.',
			hoverSummary: 'Figma libraries aligned to your stack.',
		},
		{
			id: 'micro',
			title: 'Prototypes for hard calls',
			summary: 'Clickable flows before build commitments.',
			hoverSummary: 'Test with users or investors when it matters.',
		},
		{
			id: 'seo',
			title: 'CX across touchpoints',
			summary: 'Web, app, email, and support aligned.',
			hoverSummary: 'Journey maps ops can actually use.',
		},
		{
			id: 'full-stack',
			wide: true,
			title: 'Build-ready delivery',
			summary: 'Specs and pairing through implementation.',
			hoverSummary: 'We stay until the first release matches design intent.',
		},
	];
}

function bentoGrowth(): StudioBentoItem[] {
	return [
		{
			id: 'seo',
			title: 'Technical SEO foundations',
			summary: 'Crawl, speed, and structure fixes that matter.',
			hoverSummary: 'No ranking promises—measurable setup.',
		},
		{
			id: 'strategy',
			title: 'Content with a job',
			summary: 'Pages and emails tied to intent and sales path.',
			hoverSummary: 'Editorial calendar your team can run.',
		},
		{
			id: 'product-ui',
			title: 'Landing and campaign pages',
			summary: 'Fast, measurable, easy to extend.',
			hoverSummary: 'Built in your stack or ours—with handover.',
		},
		{
			id: 'micro',
			title: 'Analytics you trust',
			summary: 'Events, dashboards, and owners named.',
			hoverSummary: 'We debug tracking before scaling spend.',
		},
		{
			id: 'full-stack',
			wide: true,
			title: 'Execute and report',
			summary: 'Monthly rhythm with what changed and why.',
			hoverSummary: 'Stop or continue based on numbers—not habit.',
		},
	];
}

function bentoCloud(): StudioBentoItem[] {
	return [
		{
			id: 'strategy',
			title: 'Architecture reviews',
			summary: 'Cost, security, and resilience on paper first.',
			hoverSummary: 'Recommendations you can implement in phases.',
		},
		{
			id: 'micro',
			title: 'IaC and pipelines',
			summary: 'Terraform, GitHub Actions, or your chosen toolchain.',
			hoverSummary: 'Modules your team extends—not black boxes.',
		},
		{
			id: 'full-stack',
			title: 'Migration runbooks',
			summary: 'Cutover steps, rollback, and comms templates.',
			hoverSummary: 'Practice runs before the real switch.',
		},
		{
			id: 'product-ui',
			title: 'Observability',
			summary: 'Logs, metrics, and alerts that wake the right person.',
			hoverSummary: 'Dashboards ops actually open.',
		},
		{
			id: 'full-stack',
			wide: true,
			title: 'Lower bills, steady ops',
			summary: 'Billing guardrails, cost reviews, and alerts before problems hit customers.',
			hoverSummary: 'Cloud spend you can predict and explain.',
		},
	];
}

function bentoQa(): StudioBentoItem[] {
	return [
		{
			id: 'strategy',
			title: 'Test strategy',
			summary: 'Scope matched to release risk and audience.',
			hoverSummary: 'Written plan before execution starts.',
		},
		{
			id: 'micro',
			title: 'Automation that lasts',
			summary: 'Playwright, API, and component tests where ROI is clear.',
			hoverSummary: 'Pipelines your devs maintain.',
		},
		{
			id: 'product-ui',
			title: 'Device and browser matrix',
			summary: 'Real devices when it matters—not only emulators.',
			hoverSummary: 'Including awkward network and permission cases.',
		},
		{
			id: 'strategy',
			title: 'Performance and security',
			summary: 'Load tests and scoped assessments with fixes prioritized.',
			hoverSummary: 'Actionable issues—not fear decks.',
		},
		{
			id: 'full-stack',
			wide: true,
			title: 'Release sign-off',
			summary: 'Go/no-go your leads can defend to the business.',
			hoverSummary: 'Retro notes for the next cycle.',
		},
	];
}

const READINESS_DEFAULT = {
	h2: 'What makes the first call useful.',
	body:
		'Bring the outcome in one sentence, who owns the decision, and what systems or data we would touch. If access or budget is still unclear, say so—we will tell you what to sort out first. No automated scorecard.',
};

export function clusterKeyFromLabel(cluster?: string): ClusterTemplateKey {
	switch (cluster) {
		case 'AI and Data':
			return 'ai';
		case 'Design and Experience':
			return 'design';
		case 'Modernization':
		case 'ERP and CRM':
			return 'enterprise';
		case 'Mobile and Web':
			return 'web';
		case 'Software Engineering':
			return 'engineering';
		case 'Digital Growth':
			return 'growth';
		case 'Cloud and DevOps':
			return 'cloud';
		case 'Quality and Security':
			return 'qa';
		default:
			return 'engineering';
	}
}

export function clusterTemplate(key: ClusterTemplateKey) {
	const journeyMap = {
		ai: ENGINEERING_JOURNEY,
		design: DESIGN_JOURNEY,
		enterprise: ENGINEERING_JOURNEY,
		web: ENGINEERING_JOURNEY,
		engineering: ENGINEERING_JOURNEY,
		growth: GROWTH_JOURNEY,
		cloud: CLOUD_JOURNEY,
		qa: QA_JOURNEY,
	};

	const bentoMap = {
		ai: bentoEngineering(),
		design: bentoDesign(),
		enterprise: bentoEngineering(),
		web: bentoEngineering(),
		engineering: bentoEngineering(),
		growth: bentoGrowth(),
		cloud: bentoCloud(),
		qa: bentoQa(),
	};

	const journeyLede: Record<ClusterTemplateKey, string> = {
		ai: 'From one painful workflow to an automation running every day—with people in control when it matters.',
		design: 'From research to build-ready design—without throwaway mockups.',
		enterprise: 'From legacy reality to a system your ops team can run.',
		web: 'From first sketch to a live web or mobile product your customers use.',
		engineering: 'From a business problem to software your team relies on every day.',
		growth: 'From baseline to measured execution—not vanity metrics.',
		cloud: 'From estate map to environments you can operate.',
		qa: 'From risk list to a release decision you can defend.',
	};

	return {
		journey: {
			eyebrow: 'FROM FIRST CALL TO LIVE',
			h2: 'How we deliver',
			lede: journeyLede[key],
			steps: journeyMap[key],
		},
		deliveryBento: bentoMap[key],
		readiness: READINESS_DEFAULT,
		finalCta: {
			h2: 'Tell us the result you want. We will show you the fastest way to get there.',
			p: 'Book a call when you are ready—or ask a question first if something is still fuzzy.',
		},
	};
}