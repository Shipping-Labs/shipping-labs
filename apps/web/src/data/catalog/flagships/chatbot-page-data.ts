import type { ServiceProblem } from '@/data/catalog/flagships/service-experience-types';

export type ChatbotOffering = ServiceProblem & {
	index: string;
	detail: string;
};

/** Service lines — left tabs with interactive artifacts on the right. */
export const CHATBOT_OFFERINGS: ChatbotOffering[] = [
	{
		index: '01',
		id: 'consulting',
		title: 'Chatbot development consulting',
		summary: 'Clear goals, realistic scope, and a roadmap before anyone writes integration code.',
		detail:
			'We help you approach chatbot work with honest expectations: which use cases are worth automating, which models and stacks fit (classic NLP, retrieval, or LLMs), and what timeline and budget look like. You leave with a practical implementation plan tied to business outcomes—not a slide deck that ignores ops and content gaps.',
	},
	{
		index: '02',
		id: 'architecture',
		title: 'Chatbot architectural design',
		summary: 'Production-ready layouts for support, knowledge access, and internal automation.',
		detail:
			'We design scalable, integration-friendly architectures for omnichannel bots, enterprise knowledge, and internal Q&A. Blueprints cover components, conversation flows, APIs, and third-party systems—including where the LLM sits, how data access is controlled, performance targets, and security so the system can run reliably after launch.',
	},
	{
		index: '03',
		id: 'customization',
		title: 'Chatbot customization and enhancement',
		summary: 'Upgrade what you already run—UI, logic, NLP, or generative layers—without a full rebuild.',
		detail:
			'For rule-based or AI bots already in market, we adjust interfaces, conversation logic, locales, and integrations to match new products and policies. We can plug in stronger NLP or generative models where it helps, so you extend the investment you have instead of starting from zero.',
	},
	{
		index: '04',
		id: 'generative',
		title: 'Generative AI chatbot development',
		summary: 'Context-aware assistants over your structured and unstructured business data.',
		detail:
			'We build generative chatbots that understand context, answer in natural language, and stay inside approved data boundaries. Our engineers work with leading model families you choose—hosted or private—to reduce time spent hunting for answers and improve experiences for customers and staff alike.',
	},
	{
		index: '05',
		id: 'testing',
		title: 'Chatbot testing and deployment',
		summary: 'Accuracy, safety, and launch readiness tested before real traffic depends on the bot.',
		detail:
			'We test and harden bots for production: response quality, consistency across scenarios, and safe behavior under edge cases. That includes hallucination risk, prompt abuse, data exposure, permissions, and non-compliant outputs—plus staging pilots, monitoring, and rollback your team can execute on go-live.',
	},
	{
		index: '06',
		id: 'maintenance',
		title: 'Chatbot maintenance and support',
		summary: 'Keep assistants accurate, secure, and available after launch.',
		detail:
			'We help teams keep chatbots running around the clock: performance tuning, security and compliance fixes, flow updates from customer feedback, and refreshing models or knowledge when products change. Ongoing support protects the lifespan of what you shipped and keeps service uninterrupted for users.',
	},
];

export const CHATBOT_BUSINESS_BENEFITS = [
	{
		id: 'efficiency',
		title: 'Higher efficiency',
		body: 'Bots run when your team is offline, handle parallel conversations, and take repetition off agents so people focus on exceptions.',
	},
	{
		id: 'satisfaction',
		title: 'Better customer satisfaction',
		body: 'Context-aware replies, consistent tone, and multilingual support where you need it—without making customers repeat their story.',
	},
	{
		id: 'sales',
		title: 'More qualified pipeline',
		body: 'Capture intent in chat, ask the fields sales needs, and route fit leads into your CRM instead of a shared inbox pile.',
	},
	{
		id: 'cost',
		title: 'Controlled support cost',
		body: 'Deflect clear-tier questions while keeping handoff paths for high-stakes cases—without pretending automation replaces every role.',
	},
	{
		id: 'scale',
		title: 'Scale without long queues',
		body: 'Absorb spikes in volume with bots on defined jobs; humans stay on the threads that need judgment or policy calls.',
	},
	{
		id: 'insights',
		title: 'Data you can act on',
		body: 'Intents, handoff reasons, and content gaps from real conversations—not vanity message counts in a dashboard nobody opens.',
	},
];

export const CHATBOT_SOLUTION_TYPES = [
	{
		title: 'Customer support chatbot',
		body: '24/7 answers on policies and order status, with escalation when the bot is unsure or the issue is sensitive.',
	},
	{
		title: 'Knowledge base assistant',
		body: 'Answers pulled from your docs and internal systems so staff and customers stop searching five places for one fact.',
	},
	{
		title: 'Generative AI assistant',
		body: 'LLM-backed conversations with citations and guardrails—built for production, not a demo-only prompt.',
	},
	{
		title: 'Social and messaging bots',
		body: 'WhatsApp, web, in-app, and other channels you choose—with one knowledge base behind them where it makes sense.',
	},
	{
		title: 'Marketplace assistants',
		body: 'Seller and buyer questions on listings, shipping, and returns—scoped so the bot does not over-promise.',
	},
	{
		title: 'HR, CRM, ERP, and ops bots',
		body: 'Internal Q&A on process, tickets, and records inside the tools your teams already live in.',
	},
	{
		title: 'Lead qualification bots',
		body: 'Forms and chat flows that score fit and push structured data to sales—not another unqualified MQL dump.',
	},
	{
		title: 'Multilingual bots',
		body: 'Languages and locales you specify, tested on real phrases—not machine translation alone on day one.',
	},
	{
		title: 'Hospitality and concierge flows',
		body: 'Guest requests, bookings, and property FAQs with handoff to staff for anything the bot should not decide alone.',
	},
];