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
			'Go-live with analytics on what the bot resolved and what it passed to people. We keep answers fresh as your policies and products change.',
	},
];

export const MVP_JOURNEY_STEPS: ServiceJourneyStep[] = [
	{
		title: 'Plan the first version',
		summary:
			'We pick the core job, the first paying user, and what can wait—so v1 launches in 2–3 weeks, not quarters.',
	},
	{
		title: 'Clickable prototype in week 1',
		summary:
			'Tap through the key screens before we build—test the idea with users or investors while changes are still cheap.',
	},
	{
		title: 'Build the real product',
		summary:
			'Sign-up, payments and the core flow come first, with a version you can click every week. Key paths are tested before launch.',
	},
	{
		title: 'Launch rehearsal',
		summary:
			'We rehearse launch day and the investor demo with realistic data and edge cases—so your first users do not find the bugs.',
	},
	{
		title: 'Ship and learn',
		wide: true,
		summary:
			'Go live with analytics from day one. What we build next is decided by real usage—not features guessed in month one.',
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
		title: 'Connected to your tools',
		summary: 'Connected to your CRM, helpdesk, and WhatsApp—so every conversation lands where your team already works.',
		hoverSummary: 'Optional support for content updates and quality reviews.',
	},
];

export const MVP_DELIVERY_BENTO: StudioBentoItem[] = [
	{
		id: 'strategy',
		title: 'A v1 that actually ships',
		summary: 'One core job, one success metric, and a clear list of what waits for v2.',
		hoverSummary: 'Stops feature creep before the build starts.',
	},
	{
		id: 'product-ui',
		title: 'Product surfaces',
		summary: 'Web or mobile screens for the core job—not every future module.',
		hoverSummary: 'Design system basics so v1.1 does not look like a different product.',
	},
	{
		id: 'micro',
		title: 'Accounts and payments in v1',
		summary: 'Real accounts and checkout when revenue is part of the test.',
		hoverSummary: 'Razorpay, Stripe or your preferred gateway—tested before launch.',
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
		title: 'Live and ready to grow',
		summary: 'Production launch, tests on critical paths, and a team ready to build v1.1.',
		hoverSummary: 'Keep growing with us, or build your own team around it.',
	},
];