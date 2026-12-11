import type { ServiceJourneyStep } from '@/data/catalog/flagships/service-experience-types';
import type { StudioBentoItem } from '@/data/studio-bento';

export const CHATBOT_JOURNEY_STEPS: ServiceJourneyStep[] = [
	{
		title: 'Pick channel and job',
		summary:
			'Website, WhatsApp, or in-app—one workflow first. We map content sources, escalation rules, and who owns answers when the bot is unsure.',
	},
	{
		title: 'Train on approved content',
		summary:
			'We connect guides, macros, and policies—not the open web. Test phrases from real tickets and chats before customers see it.',
	},
	{
		title: 'Wire handoff and CRM',
		summary:
			'When a human must decide, the thread lands in your helpdesk or CRM with full history. Lead capture fields match what sales needs.',
	},
	{
		title: 'Pilot with operators',
		summary:
			'Your support or success team runs it for a week. We tune wording, thresholds, and logging from their feedback—not only engineering tests.',
	},
	{
		title: 'Launch and maintain',
		wide: true,
		summary:
			'Go-live with analytics on resolution and handoff. You update sources when policies change—or we stay on for content and quality reviews.',
	},
];

export const MVP_JOURNEY_STEPS: ServiceJourneyStep[] = [
	{
		title: 'Scope workshop',
		summary:
			'We write v1 in and out with you—core job, first paying user, and what waits. Everyone signs before design or code starts.',
	},
	{
		title: 'Prototype if it de-risks',
		summary:
			'Clickable flows for the riskiest screens or investor conversations—not a substitute for production build.',
	},
	{
		title: 'Build in your repo',
		summary:
			'Auth, billing, and core workflow in staging early. Tests on paths that cannot break in a demo or on launch day.',
	},
	{
		title: 'Launch rehearsal',
		summary:
			'Seed data, offline cases, and a script for what is stubbed. Founders and ops run the demo before outsiders see it.',
	},
	{
		title: 'Ship and learn',
		wide: true,
		summary:
			'Production deploy with analytics on activation. v1.1 backlog from real usage—not features guessed in month one.',
	},
];

export const CHATBOT_DELIVERY_BENTO: StudioBentoItem[] = [
	{
		id: 'product-ui',
		title: 'Conversation UI',
		summary: 'Web widget, in-app chat, and WhatsApp templates that match your brand.',
		hoverSummary: 'Handoff states and source citations visible to users when you want them.',
	},
	{
		id: 'micro',
		title: 'Knowledge and guardrails',
		summary: 'Approved sources, blocked topics, and escalation paths documented.',
		hoverSummary: 'Refresh process when policies or SKUs change.',
	},
	{
		id: 'seo',
		title: 'Help content on the site',
		summary: 'Public FAQs and onboarding copy aligned with what the bot says.',
		hoverSummary: 'Fewer contradictions between marketing and support.',
	},
	{
		id: 'strategy',
		title: 'Analytics on resolution',
		summary: 'Handoff rate, top intents, and content gaps—not vanity message counts.',
		hoverSummary: 'Weekly readout your ops lead can act on.',
	},
	{
		id: 'full-stack',
		wide: true,
		title: 'Integrations and ownership',
		summary: 'CRM, helpdesk, and webhooks in your accounts. You own the bot config and code.',
		hoverSummary: 'Optional support for content updates and quality reviews.',
	},
];

export const MVP_DELIVERY_BENTO: StudioBentoItem[] = [
	{
		id: 'strategy',
		title: 'Written v1 scope',
		summary: 'In/out lists and success metric on one page stakeholders sign.',
		hoverSummary: 'Cuts feature creep before sprint one.',
	},
	{
		id: 'product-ui',
		title: 'Product surfaces',
		summary: 'Web or mobile screens for the core job—not every future module.',
		hoverSummary: 'Design system basics so v1.1 does not look like a different product.',
	},
	{
		id: 'micro',
		title: 'Auth and billing in v1',
		summary: 'Real accounts and checkout when revenue is part of the test.',
		hoverSummary: 'Stripe or your processor—webhooks tested in staging.',
	},
	{
		id: 'seo',
		title: 'Launch analytics',
		summary: 'Activation, retention, and funnel events wired before go-live.',
		hoverSummary: 'Dashboard your founders open in week one.',
	},
	{
		id: 'full-stack',
		wide: true,
		title: 'Repo, CI, and handover',
		summary: 'Production deploy, tests on critical paths, runbook for your team.',
		hoverSummary: 'Iterate with us or in-house—code is yours either way.',
	},
];