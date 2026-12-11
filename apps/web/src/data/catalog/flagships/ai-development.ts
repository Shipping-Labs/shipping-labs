import type { CatalogFaq } from '@/data/catalog';
import type { StudioBentoItem } from '@/data/studio-bento';

export type { DeliveryBentoId } from '@/data/studio-bento';

/** Canonical service slug — `/services/ai-automation-studio` */
export const AI_AUTOMATION_STUDIO_SLUG = 'ai-automation-studio';

export const aiDevelopmentMeta = {
	navTitle: 'AI & Automation Studio',
	seoTitle: 'AI & Automation Studio | Shipping Labs',
	metaDescription:
		'Custom AI and workflow automation on your data—bills into your books, support across channels, onboarding chat, staff answers from internal docs, and inbound leads routed to sales.',
};

export const aiDevelopmentHero = {
	eyebrow: 'AI & AUTOMATION STUDIO',
	h1: 'Automate the operations work that piles up.',
	lede:
		'We build AI for the repeating jobs in your business—supplier bills into your books, customer messages from email and chat, onboarding questions on your site, staff answers from internal docs, and inbound leads sorted before sales picks them up.',
	sub: 'Pick one problem below. We show what a working version looks like before you scale.',
};

export type ProblemId = 'invoices' | 'claims' | 'answers' | 'knowledge' | 'leads';

export const aiProblems: Array<{
	id: ProblemId;
	title: string;
	summary: string;
}> = [
	{ id: 'invoices', title: 'Invoices take hours to re-type', summary: 'Each line from the bill shows up in your books—your team approves instead of retyping.' },
	{
		id: 'claims',
		title: 'Support messages land everywhere',
		summary:
			'An AI workflow picks up customer messages wherever they land, runs replies and follow-ups, and escalates to the right team when a human must decide.',
	},
	{
		id: 'answers',
		title: 'Onboarding and product questions stack up',
		summary:
			'A chat assistant on your site answers from your guides and policies—faster onboarding, fewer repeat emails, sources your team can check.',
	},
	{
		id: 'knowledge',
		title: 'Staff questions eat senior time',
		summary:
			'Your team asks in Slack or email. AI pulls from handbooks and SOPs, replies with the source link, and escalates when policy is unclear.',
	},
	{
		id: 'leads',
		title: 'Inbound leads sit in a shared inbox',
		summary:
			'Forms and quote requests get read, scored for fit, enriched with what they asked for, and routed to the right rep in your CRM—not left in a pile.',
	},
];

export const aiJourneySteps: Array<{
	title: string;
	summary: string;
	hoverSummary: string;
	wide?: boolean;
}> = [
	{
		title: 'Scope the workflow',
		summary:
			'You choose the workflow you want to automate, from bills and support to site chat, internal answers, or inbound leads. We map your systems, name the owners, and agree what happens when the AI is wrong or unsure before we build.',
		hoverSummary:
			'If owners or data are still unclear, we pause here and write down what must be true first.',
	},
	{
		title: 'Prove it on your data',
		summary:
			'You get a working trial on sample invoices, tickets, guides, or form data from a normal week. The people who run it test the flow every day and we adjust quickly when something breaks in practice.',
		hoverSummary:
			'Real feedback from operators, not a slide deck or demo-only path.',
	},
	{
		title: 'Build into your stack',
		summary:
			'What passed the trial connects to your ERP, CRM, helpdesk, or site with the human approval steps and audit logs your policies need. Code and configuration live in repositories and environments you control.',
		hoverSummary:
			'Documented prompts and rules plus runbooks so your team can operate without guesswork.',
	},
	{
		title: 'Test, then go live',
		summary:
			'We run cases that look like a real operating week inside your environment. You turn it on with escalation paths and rollback steps your ops team can run without calling us first.',
		hoverSummary:
			'Your team gets a go or no-go they can sign, including what was tested and how to roll back.',
	},
	{
		title: 'Operate and improve',
		wide: true,
		summary:
			'You can run the workflow yourselves with the handover package or keep us on to watch answer quality and running cost. We update the system when your process or policies change.',
		hoverSummary:
			'Ongoing help only when there is a defined job, not an open-ended retainer.',
	},
];

/** Ops-focused copy on the AI flagship; same scenes as homepage bento. */
export const aiDeliveryBento: StudioBentoItem[] = [
	{
		id: 'product-ui',
		title: 'Screens inside your product',
		summary: 'Review queues, chat, and admin views that fit how your team already works—not a bolt-on widget.',
		hoverSummary:
			'Wireframes turn into production UI in your repo: components, states, and handoff docs so ops and engineering share one surface.',
	},
	{
		id: 'micro',
		title: 'Workflows people trust',
		summary: 'Approve, edit, escalate, and audit—every AI step has a clear human checkpoint when it matters.',
		hoverSummary:
			'Micro-flows for “AI suggested → human approved → logged” so finance, support, and sales never wonder who signed off.',
	},
	{
		id: 'seo',
		title: 'Answers on your site and in search',
		summary: 'Onboarding chat, help copy, and structured FAQs written for customers—and readable by search and AI overviews.',
		hoverSummary:
			'We shape prompts, source citations, and page copy together so public answers stay accurate and on-brand.',
	},
	{
		id: 'strategy',
		title: 'Consultation and strategy',
		summary: 'We pressure-test the workflow on your real process before models and integrations eat the budget.',
		hoverSummary:
			'Live walkthroughs: which step to automate first, what data you need this week, and what to leave manual.',
	},
	{
		id: 'full-stack',
		wide: true,
		title: 'Ship, host, and keep improving',
		summary:
			'Deploy in your environment, monitor quality and cost, and iterate when the numbers or the policy changes.',
		hoverSummary:
			'Runbooks, rollback, and a maintenance rhythm you choose—so the feature stays in production, not in a pilot folder.',
	},
];

/** Plain guidance before contact — no eyebrow, no quiz. */
export const aiReadinessCopy = {
	h2: 'What makes the first call useful.',
	body:
		'Come with the outcome in one sentence, sample data or an honest note on what blocks access, and a named person who decides when the AI disagrees with your team. If any of that is still fuzzy, say so and we will tell you what to sort out first. No checklist score and no automated verdict.',
};

/** Drop generated art into `journey-visual` when ready — one image per step, ~4:3, dark UI. */
/** Set to public URLs when art exists — see docs/ai-development-art.md */
/** Default (rest) image per step — drop URLs when art exists. */
export const aiJourneyArt: (string | undefined)[] = [undefined, undefined, undefined, undefined, undefined];
/** Hover-state image per step (optional second asset per card). */
export const aiJourneyArtHover: (string | undefined)[] = [undefined, undefined, undefined, undefined, undefined];

export const aiJourneyImagePrompts = [
	'Discovery one-pager on dark desk, indigo metric highlight, cyan accent, abstract illegible text, editorial product photo, 4:3, no logos',
	'Dark laptop with clickable prototype UI, sample rows, indigo primary button, soft cyan glow, no logos, 4:3',
	'Split code editor and live app screen, dark navy UI, indigo focus, engineering desk, no logos, 4:3',
	'Dark deploy dashboard, staging to production arrow, green pass checks, rollback icon abstract, no logos, 4:3',
	'Wide dark dashboard quality and cost trends, subtle marketing panel abstract, 21:9, indigo cyan, no logos',
];

export const aiJourneyImagePromptsHover = [
	'Same scene as discovery but zoomed on “not ready” sticky notes and question marks, warm amber warning accent on dark brief, 4:3, no logos',
	'Prototype share link modal and comment thread UI dark mode, feedback pins on flow steps, cyan highlights, 4:3, no logos',
	'Repository folder structure and exportable model card, documentation sidebar, ownership handed to client icon abstract, 4:3, no logos',
	'Go/no-go checklist signed off, ops runbook page, monitoring alerts quiet green, dark UI, 4:3, no logos',
	'Wide split: left maintenance calendar right campaign/analytics sparkline, optional support rhythm, dark premium 21:9, no logos',
];

export const aiFitQuestions = [
	{
		id: 'outcome',
		prompt: 'Can you name the business outcome you want in one sentence?',
		options: [
			{ value: 'yes', label: 'Yes — we know the metric' },
			{ value: 'partial', label: 'Roughly — still aligning internally' },
			{ value: 'no', label: 'Not yet' },
		],
	},
	{
		id: 'data',
		prompt: 'Can we access sample data that looks like production?',
		options: [
			{ value: 'yes', label: 'Yes, or we can get it quickly' },
			{ value: 'limited', label: 'Some, with privacy limits' },
			{ value: 'no', label: 'Not at the moment' },
		],
	},
	{
		id: 'owner',
		prompt: 'Who signs off when the AI disagrees with a person?',
		options: [
			{ value: 'yes', label: 'We have a named owner' },
			{ value: 'unsure', label: 'We are figuring that out' },
			{ value: 'no', label: 'Nobody yet' },
		],
	},
	{
		id: 'timeline',
		prompt: 'What is your timeline?',
		options: [
			{ value: 'now', label: 'We need movement this quarter' },
			{ value: 'soon', label: 'Planning for the next few months' },
			{ value: 'explore', label: 'Exploring — no hard date' },
		],
	},
] as const;

export const aiWhereNext = [
	{
		goal: 'Add AI to a product you already run',
		links: [
			{ to: '/services/ai-integration', label: 'AI integration' },
			{ to: '/services/generative-ai-development', label: 'Generative AI development' },
			{ to: '/services/rag-development', label: 'Answers from your documents' },
		],
	},
	{
		goal: 'Build something new around AI',
		links: [
			{ to: '/services/machine-learning-development', label: 'Machine learning development' },
			{ to: '/services/ai-consulting', label: 'AI consulting' },
		],
	},
	{
		goal: 'Pressure-test the business case',
		links: [{ to: '/calculators/ai-roi-calculator', label: 'AI ROI calculator (example scenarios)' }],
	},
];

export const aiFaqs: CatalogFaq[] = [
	{
		q: 'How much does AI development cost?',
		a: 'It depends on how much we build, how messy the data is, and how many systems connect. We start with a conversation and a written scope — not a surprise invoice.',
	},
	{
		q: 'How long until we see something real?',
		a: 'A clickable prototype usually comes early. Production depends on approvals and data access more than model training.',
	},
	{
		q: 'Do we need perfect data first?',
		a: 'No — but we need honest data. We tell you what is enough to start and what would waste your budget.',
	},
	{
		q: 'How do you handle privacy?',
		a: 'NDA on request, least-privilege access, and deployment in your cloud when required. We do not move sensitive content without a clear decision.',
	},
	{
		q: 'What happens after launch?',
		a: 'You can run it yourself, keep us for reviews and improvements, or mix both — spelled out in the scope.',
	},
];

export function buildAiFitContactMessage(answers: Record<string, string>, suggestion: string): string {
	const lines = [
		'AI fit check (from /services/ai-automation-studio):',
		`Suggestion: ${suggestion}`,
		'',
		'My answers:',
		...aiFitQuestions.map(q => `- ${q.prompt} → ${answers[q.id] ?? '—'}`),
	];
	return lines.join('\n');
}