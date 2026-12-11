export type AssistantScenarioId = 'onboarding' | 'product' | 'billing' | 'chatbot-knowledge';

export type DocSource = { label: string; detail?: string };

export type ConversationBeat =
	| {
			role: 'bot';
			text: string;
			quickReplies?: string[];
			sources?: DocSource[];
			footnote?: string;
			/** Show “reading your docs” before this reply */
			fromDocs?: boolean;
	  }
	| {
			role: 'user';
			text: string;
			/** Matches a quick-reply label — demo plays a chip tap */
			pickedQuickReply?: string;
	  };

export type AssistantScenario = {
	id: AssistantScenarioId;
	label: string;
	tabHint: string;
	sessionTitle: string;
	userName: string;
	userInitials: string;
	script: ConversationBeat[];
};

export const productAssistantScenarios: AssistantScenario[] = [
	{
		id: 'onboarding',
		label: 'Onboarding',
		tabHint: 'New signup',
		sessionTitle: 'Getting set up',
		userName: 'Maya',
		userInitials: 'M',
		script: [
			{
				role: 'bot',
				text: 'Hi — I can walk you through setup or answer product questions. Pick one or type below.',
				quickReplies: ['Hi', 'See pricing', 'Onboard me'],
			},
			{ role: 'user', text: 'Onboard me', pickedQuickReply: 'Onboard me' },
			{
				role: 'bot',
				text: 'Great. Where do you sell today — Shopify, WooCommerce, or something else?',
			},
			{ role: 'user', text: 'Shopify — we’re on Basic' },
			{
				role: 'bot',
				text: 'Thanks. Roughly how many products should we import?',
			},
			{ role: 'user', text: 'About 400, mostly apparel' },
			{
				role: 'bot',
				text: 'Perfect. Next step: open Settings → Connections → Shopify and tap Import catalog. We sync products first, then orders. I also emailed your day-one checklist.',
				fromDocs: true,
				sources: [
					{ label: 'Quick start guide', detail: 'Connect Shopify' },
					{ label: 'Onboarding checklist', detail: 'Day 1' },
				],
				footnote: 'Same steps your success team would cover on a kickoff call.',
			},
		],
	},
	{
		id: 'product',
		label: 'Product Q&A',
		tabHint: 'Plans & limits',
		sessionTitle: 'Before they buy',
		userName: 'James',
		userInitials: 'J',
		script: [
			{ role: 'user', text: 'Does the Pro plan include weekend phone support?' },
			{
				role: 'bot',
				text: 'Pro includes weekend chat and email with a four-hour target. Phone support is Business and above — weekdays, 9–6 in your time zone.',
				fromDocs: true,
				sources: [
					{ label: 'Plan comparison', detail: 'Support hours' },
					{ label: 'Service schedule', detail: '§4.2' },
				],
				footnote: 'Pulls from your pricing and policy pages, not a generic script.',
			},
		],
	},
	{
		id: 'billing',
		label: 'Billing help',
		tabHint: 'Self-serve',
		sessionTitle: 'Fewer inbox pings',
		userName: 'Priya',
		userInitials: 'P',
		script: [
			{ role: 'user', text: 'Our last invoice looks higher than usual — can you explain?' },
			{
				role: 'bot',
				text: 'Your seat count went from 12 to 18 on the 3rd — that’s the main change. I can send a line-by-line breakdown or loop in billing if something still looks off.',
				fromDocs: true,
				sources: [
					{ label: 'Billing FAQ', detail: 'Seat changes' },
					{ label: 'Invoice #8842', detail: 'Usage summary' },
				],
				footnote: 'Deflects repeat questions before they become support tickets.',
			},
		],
	},
	{
		id: 'chatbot-knowledge',
		label: 'Policy Q&A',
		tabHint: 'Grounded answers',
		sessionTitle: 'Grounded on your docs',
		userName: 'Alex',
		userInitials: 'A',
		script: [
			{ role: 'user', text: 'What’s our refund window for annual plans?' },
			{
				role: 'bot',
				text: 'Annual plans are refundable within 14 days of purchase if usage stayed under the fair-use threshold—see Billing Policy v3.',
				fromDocs: true,
				sources: [{ label: 'Internal billing policy', detail: 'Updated Oct 2025' }],
				footnote: 'Low-confidence questions escalate to your team with the thread attached.',
			},
		],
	},
];