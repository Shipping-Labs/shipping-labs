import type { ServiceJourneyStep } from '@/data/catalog/flagships/service-experience-types';
import type { StudioBentoItem } from '@/data/studio-bento';

export type DesignResearchTab = {
	id: string;
	title: string;
	lede: string;
	activities: string[];
	deliverable: string;
};

export type DesignExperienceData = {
	heroSub: string;
	researchEyebrow: string;
	researchH2: string;
	researchLede: string;
	researchTabs: DesignResearchTab[];
	deliverablesEyebrow: string;
	deliverablesH2: string;
	deliverables: Array<{ title: string; detail: string }>;
	studioEyebrow: string;
	studioH2: string;
	studioLede: string;
	journeySteps: ServiceJourneyStep[];
	deliveryBento: StudioBentoItem[];
};

const DESIGN_BENTO_BASE: StudioBentoItem[] = [
	{
		id: 'strategy',
		title: 'Research that grounds design',
		summary: 'Interviews, analytics, and ticket themes—not assumptions in a brief.',
		hoverSummary: 'Written findings your eng and ops leads can cite.',
	},
	{
		id: 'product-ui',
		title: 'Flows and screens',
		summary: 'States, edge cases, and component rules in Figma.',
		hoverSummary: 'Specs developers do not have to guess at.',
	},
	{
		id: 'micro',
		title: 'Prototype when it teaches',
		summary: 'Clickable paths for the decisions that are expensive to code wrong.',
		hoverSummary: 'Matched fidelity to the question you need answered.',
	},
	{
		id: 'seo',
		title: 'Handoff to build',
		summary: 'Pairing sessions and a review pass after the first implementation.',
		hoverSummary: 'Design intent survives sprint one.',
	},
	{
		id: 'full-stack',
		wide: true,
		title: 'Measure and iterate',
		summary: 'What to watch after launch and how to feed learning back into the system.',
		hoverSummary: 'Optional ongoing design support with scoped jobs.',
	},
];

export const DESIGN_EXPERIENCE_BY_SLUG: Record<string, DesignExperienceData> = {
	'ui-ux-design': {
		heroSub: 'We start with research and flows—then Figma your team can build from without a translation layer.',
		researchEyebrow: 'RESEARCH & STRUCTURE',
		researchH2: 'How we learn before we open Figma',
		researchLede: 'Pick a phase. Each one ends in an artifact engineering and product can use—not a deck that stalls in email.',
		researchTabs: [
			{
				id: 'discovery',
				title: 'Discovery interviews',
				lede: 'Talk to the people who run the product every day and the customers who struggle on screen one.',
				activities: ['Stakeholder and operator interviews', 'Review existing analytics and support tags', 'Audit current UI and tech constraints'],
				deliverable: 'Problem statement + success metric',
			},
			{
				id: 'ia',
				title: 'Information architecture',
				lede: 'Name the objects, states, and navigation model before visual polish eats the timeline.',
				activities: ['Core flows on paper or FigJam', 'Content inventory for forms and tables', 'Permission and role matrix'],
				deliverable: 'Site map + critical user flows',
			},
			{
				id: 'usability',
				title: 'Usability tests',
				lede: 'Watch five real sessions on wireframes or mid-fidelity—not opinions in a conference room.',
				activities: ['Task scenarios from real jobs', 'Moderated or async tests', 'Severity-tagged findings'],
				deliverable: 'Prioritised fix list',
			},
			{
				id: 'system',
				title: 'UI system',
				lede: 'Components, tokens, and states that map to your stack—not a generic kit nobody adopts.',
				activities: ['Type, colour, spacing scale', 'Buttons, inputs, tables, empty states', 'Dark/light or density variants if needed'],
				deliverable: 'Figma library + dev notes',
			},
			{
				id: 'handoff',
				title: 'Build handoff',
				lede: 'Developers get specs, not screenshots they have to measure by hand.',
				activities: ['Redlines and export guidance', 'Walkthrough with engineering lead', 'Post-build UI review pass'],
				deliverable: 'Ready-for-sprint Figma file',
			},
		],
		deliverablesEyebrow: 'WHAT SHIPS',
		deliverablesH2: 'Deliverables your eng team expects',
		deliverables: [
			{ title: 'Research summary', detail: 'Who we talked to, what blocked them, and what we will not solve in v1.' },
			{ title: 'User flows', detail: 'Happy path + errors, empty states, and role differences.' },
			{ title: 'High-fidelity UI', detail: 'Screens tied to components in the library.' },
			{ title: 'Interactive prototype', detail: 'Key paths for QA and stakeholder sign-off.' },
			{ title: 'Handoff notes', detail: 'Spacing, motion, and responsive behaviour in writing.' },
		],
		studioEyebrow: 'IN THE FILE',
		studioH2: 'What a build-ready screen looks like',
		studioLede: 'States your developers should not discover in production for the first time.',
		journeySteps: [
			{ title: 'Align on outcomes', summary: 'Metric, audience, and constraints in one page before wires.' },
			{ title: 'Research and map', summary: 'Flows and IA signed by product and ops.' },
			{ title: 'Design and prototype', summary: 'Visual UI + clickable paths for risky decisions.' },
			{ title: 'Test and refine', summary: 'Usability fixes folded into the system—not a separate report.' },
			{ title: 'Hand off and review', wide: true, summary: 'Engineering build with a scheduled design QA pass.' },
		],
		deliveryBento: DESIGN_BENTO_BASE,
	},
	'product-design-prototyping': {
		heroSub: 'Prototype the v1 story—investors, users, and engineers align on the same clickable truth.',
		researchEyebrow: 'LEARN FAST',
		researchH2: 'Research beats an expensive wrong build',
		researchLede: 'Each phase answers one decision: scope, risk, or narrative—not all three at once.',
		researchTabs: [
			{
				id: 'framing',
				title: 'Product framing',
				lede: 'Write the job, anti-goals, and what v1 must prove before pixels move.',
				activities: ['Problem interview notes', 'Competitive skim—not a 100-slide teardown', 'v1 / v2 cut in writing'],
				deliverable: 'One-page product brief',
			},
			{
				id: 'flows',
				title: 'Flow mapping',
				lede: 'Every screen in the demo path exists for a reason on the critical path.',
				activities: ['Story map for the hero journey', 'Stub vs real data marked clearly', 'Edge case list for demo day'],
				deliverable: 'Annotated flow diagram',
			},
			{
				id: 'prototype',
				title: 'Clickable prototype',
				lede: 'Mid or high fidelity on paths that need belief—not every settings screen.',
				activities: ['Figma prototype with realistic copy', 'Mobile + desktop when both matter', 'Versioned for feedback rounds'],
				deliverable: 'Share link + change log',
			},
			{
				id: 'test',
				title: 'User validation',
				lede: 'Five sessions surface where people hesitate before engineers bill for the same lesson.',
				activities: ['Task scripts from the brief', 'Recordings and timestamps', 'Scope impact notes for build'],
				deliverable: 'Go / pivot / cut recommendations',
			},
			{
				id: 'spec',
				title: 'Build specification',
				lede: 'Prototype becomes the contract for MVP or custom build—stubs documented honestly.',
				activities: ['Component inventory from prototype', 'API/data assumptions flagged', 'Estimate input for engineering'],
				deliverable: 'Build-ready spec package',
			},
		],
		deliverablesEyebrow: 'PROTOTYPE PACKAGE',
		deliverablesH2: 'What you take into build or fundraise',
		deliverables: [
			{ title: 'Clickable prototype', detail: 'Investor- or user-ready paths with realistic copy.' },
			{ title: 'Scope document', detail: 'In / out for engineering estimate.' },
			{ title: 'Test findings', detail: 'What to fix before code, what can wait.' },
			{ title: 'Demo script', detail: 'What is real, stubbed, or seeded for the room.' },
			{ title: 'Visual language', detail: 'Enough UI system to avoid reinventing every screen in build.' },
		],
		studioEyebrow: 'CLICK THROUGH',
		studioH2: 'Prototype fidelity that matches the decision',
		studioLede: 'From wireframe learnings to polished demo flows—without pretending it is production.',
		journeySteps: [
			{ title: 'Frame v1', summary: 'Brief, metrics, and cuts everyone signs.' },
			{ title: 'Map and sketch', summary: 'Flows for the hero journey only.' },
			{ title: 'Prototype', summary: 'Clickable Figma with reviewed copy.' },
			{ title: 'Test', summary: 'User or stakeholder sessions with logged changes.' },
			{ title: 'Spec for build', wide: true, summary: 'Hand to engineering or to us for MVP execution.' },
		],
		deliveryBento: DESIGN_BENTO_BASE,
	},
	'customer-experience-design': {
		heroSub: 'Map the full journey—then prioritise fixes ops, product, and marketing can ship together.',
		researchEyebrow: 'JOURNEY RESEARCH',
		researchH2: 'How we map experience across channels',
		researchLede: 'CX work spans product, support, email, and billing. Each phase ties to an ops-owned output.',
		researchTabs: [
			{
				id: 'synth',
				title: 'Evidence synthesis',
				lede: 'Tickets, NPS verbatims, sales notes, and analytics on one timeline—not three conflicting stories.',
				activities: ['Theme tagging on support data', 'Stakeholder input sessions', 'Baseline journey sketch'],
				deliverable: 'Journey hypothesis map',
			},
			{
				id: 'workshop',
				title: 'Cross-functional workshop',
				lede: 'Sales, support, product, and finance in the room—facilitated, documented, decision-oriented.',
				activities: ['Journey mapping wall', 'Pain voting by customer impact', 'Owner assignment per stage'],
				deliverable: 'Signed journey map v1',
			},
			{
				id: 'moments',
				title: 'Moment design',
				lede: 'Critical moments that drive churn or delight—onboarding, billing, failure, renewal.',
				activities: ['Service blueprint layers', 'Copy and notification drafts', 'Policy alignment check'],
				deliverable: 'Moment specs + copy deck',
			},
			{
				id: 'metrics',
				title: 'Measurement plan',
				lede: 'One north-star per journey leg—not a dashboard nobody owns.',
				activities: ['Event and survey recommendations', 'Ops playbook for each metric', 'Review cadence proposal'],
				deliverable: 'CX scorecard draft',
			},
			{
				id: 'backlog',
				title: 'Implementation backlog',
				lede: 'Prioritised fixes with effort bands—product, process, and content separated honestly.',
				activities: ['Quick wins vs structural fixes', 'Cross-team dependency map', '90-day roadmap slice'],
				deliverable: 'Prioritised backlog',
			},
		],
		deliverablesEyebrow: 'CX OUTPUTS',
		deliverablesH2: 'Artifacts ops can run—not shelfware',
		deliverables: [
			{ title: 'Journey map', detail: 'Stages, emotions, channels, and owners.' },
			{ title: 'Service blueprint', detail: 'Front-stage and back-stage handoffs.' },
			{ title: 'Moment playbooks', detail: 'Copy, triggers, and escalation for key events.' },
			{ title: 'Measurement plan', detail: 'Metrics, owners, and review rhythm.' },
			{ title: 'Prioritised backlog', detail: 'Product, process, and content fixes ranked.' },
		],
		studioEyebrow: 'ON THE WALL',
		studioH2: 'Journey map to backlog',
		studioLede: 'From customer stages to owned fixes your teams can schedule next sprint.',
		journeySteps: [
			{ title: 'Listen across teams', summary: 'Evidence from support, sales, product, and billing.' },
			{ title: 'Map together', summary: 'Facilitated workshop with owners named.' },
			{ title: 'Design moments', summary: 'Copy, notifications, and policies aligned.' },
			{ title: 'Prioritise fixes', summary: 'Backlog by impact and dependency.' },
			{ title: 'Support rollout', wide: true, summary: 'Optional pairing as product and ops ship changes.' },
		],
		deliveryBento: DESIGN_BENTO_BASE,
	},
	'branding-logo-design': {
		heroSub: 'Positioning, logo, and rules that work on product, site, and deck—not only on a PDF.',
		researchEyebrow: 'POSITIONING',
		researchH2: 'How we anchor the brand before marks',
		researchLede: 'Brand work fails when visuals ship before anyone agrees what the company promises.',
		researchTabs: [
			{
				id: 'position',
				title: 'Positioning workshop',
				lede: 'Who you serve, what you refuse to do, and how you sound when it is not a sales call.',
				activities: ['Stakeholder interviews', 'Competitive white space sketch', 'Tone principles'],
				deliverable: 'Positioning one-pager',
			},
			{
				id: 'naming',
				title: 'Naming (when needed)',
				lede: 'Shortlists, domain checks, and trademark pre-screen—not a hundred random words.',
				activities: ['Criteria workshop', 'Filtered shortlist', 'Legal-friendly export'],
				deliverable: 'Name recommendation or retain current',
			},
			{
				id: 'concepts',
				title: 'Visual concepts',
				lede: 'Limited directions with rationale—logo, colour, type—tied to positioning.',
				activities: ['2–3 concept boards', 'Consolidated feedback round', 'Refinement on chosen route'],
				deliverable: 'Approved concept direction',
			},
			{
				id: 'system',
				title: 'Brand system',
				lede: 'Rules that survive app icons, slides, and social—not one hero slide.',
				activities: ['Logo clear space and misuse', 'Colour and type scale', 'Photography or illustration tone'],
				deliverable: 'Brand guidelines (compact)',
			},
			{
				id: 'apply',
				title: 'Product applications',
				lede: 'Show the brand on UI chrome, marketing hero, and app store assets.',
				activities: ['App icon and favicon set', 'UI colour integration notes', 'Deck and one-pager templates'],
				deliverable: 'Export-ready asset kit',
			},
		],
		deliverablesEyebrow: 'BRAND KIT',
		deliverablesH2: 'Files teams actually open after launch week',
		deliverables: [
			{ title: 'Logo suite', detail: 'Vector, reverse, and favicon sizes.' },
			{ title: 'Colour and type', detail: 'Hex, RGB, and font licensing notes.' },
			{ title: 'Usage rules', detail: 'Clear space, misuse, and co-brand basics.' },
			{ title: 'UI integration', detail: 'How brand flexes inside product chrome.' },
			{ title: 'Template examples', detail: 'Deck, social, and landing starters.' },
		],
		studioEyebrow: 'ON BRAND',
		studioH2: 'How identity shows up on product',
		studioLede: 'Logo, colour, and type constrained so dashboards stay readable.',
		journeySteps: [
			{ title: 'Position', summary: 'Promise, audience, and tone on one page.' },
			{ title: 'Concept', summary: 'Directions with feedback consolidated.' },
			{ title: 'Refine system', summary: 'Logo, colour, type locked.' },
			{ title: 'Apply', summary: 'Product, marketing, and sales templates.' },
			{ title: 'Handoff', wide: true, summary: 'Asset kit and rules your vendors can use.' },
		],
		deliveryBento: DESIGN_BENTO_BASE,
	},
};

export const DESIGN_SERVICE_SLUGS = new Set(Object.keys(DESIGN_EXPERIENCE_BY_SLUG));