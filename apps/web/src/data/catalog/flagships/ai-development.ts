import type { CatalogFaq } from '@/data/catalog';

export const aiDevelopmentMeta = {
	navTitle: 'AI Development',
	seoTitle: 'AI Development Services | Shipping Labs',
	metaDescription:
		'Custom AI for business teams: answers from your documents, automation for repetitive work, and features your customers actually use — scoped clearly and delivered in your accounts.',
};

export const aiDevelopmentHero = {
	eyebrow: 'AI DEVELOPMENT',
	h1: 'AI that ships in your product — not in a slide deck.',
	lede:
		'We build AI features for operators and product teams: drafting replies from your material, sorting work into queues, surfacing forecasts, and handing everything over in accounts you control.',
	sub: 'If a pilot would not survive your real data or approvals, we will say that upfront.',
};

export type ProblemId = 'invoices' | 'claims' | 'demand' | 'answers' | 'churn';

export const aiProblems: Array<{
	id: ProblemId;
	title: string;
	summary: string;
}> = [
	{ id: 'invoices', title: 'Invoices take hours to re-type', summary: 'Line items land in your system instead of a spreadsheet marathon.' },
	{ id: 'claims', title: 'Claims pile up in the inbox', summary: 'Straightforward cases move quickly; exceptions get a human pair of eyes.' },
	{ id: 'demand', title: 'Forecasts live in guesswork', summary: 'Demand curves your planners can challenge in a meeting, not magic numbers.' },
	{ id: 'answers', title: 'Staff answer the same questions', summary: 'Answers grounded in your policies and product material — with review before send.' },
	{ id: 'churn', title: 'At-risk accounts surface too late', summary: 'Signals while your team can still make a call, not after renewal day.' },
];

export const aiJourneySteps = [
	{
		title: 'Written brief',
		customerGets: 'A one-page scope: who uses it, what “good” looks like, and what is out of bounds.',
	},
	{
		title: 'Data checklist',
		customerGets: 'A plain list of what we need from you, what we can start without, and who approves access.',
	},
	{
		title: 'Clickable prototype',
		customerGets: 'A working sample on your data so leaders can click through before major spend.',
	},
	{
		title: 'Live feature',
		customerGets: 'The feature in your app with approvals, logging, and a rollback plan.',
	},
	{
		title: 'Health review',
		customerGets: 'A recurring check on quality, cost, and whether the feature still earns its keep.',
	},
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

export const aiEditorial = [
	{
		id: 'pick-partner',
		question: 'How do I choose a team without getting sold a demo?',
		paragraphs: [
			'Ask what happens when the feature is wrong in front of a customer — not just how accurate a test looked in a lab.',
			'Ask who monitors cost and quality after launch, and what you receive at handover.',
			'Ask for a written scope with an explicit “not included” list so scope creep shows up early.',
		],
	},
	{
		id: 'build-vs-buy',
		question: 'Should we customize or use an off-the-shelf tool?',
		paragraphs: [
			'Off-the-shelf wins when your problem looks like everyone else’s and speed matters more than fine control.',
			'Custom work earns its place when the decision depends on your data, your approvals, or how the feature sits inside your product.',
			'Many engagements blend both: buy the heavy lifting, customize where you differentiate.',
		],
	},
	{
		id: 'pilots-stall',
		question: 'Why do AI pilots stall before go-live?',
		paragraphs: [
			'No owner for the business metric, slow data access, or security seeing the project for the first time at launch.',
			'Fixing that is boring project management: name the owner, agree review steps, and pilot on data that looks like Tuesday — not a cleaned spreadsheet from last year.',
		],
	},
];

export const aiToolGroups = [
	{
		benefit: 'Understands your documents and data',
		tools: ['Python', 'Hugging Face', 'LangChain', 'PostgreSQL'],
	},
	{
		benefit: 'Fits inside your product',
		tools: ['React', 'Node.js', 'FastAPI'],
	},
	{
		benefit: 'Runs in your environment',
		tools: ['Docker', 'AWS', 'Google Cloud', 'Azure'],
	},
];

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
		'AI fit check (from /services/ai-development):',
		`Suggestion: ${suggestion}`,
		'',
		'My answers:',
		...aiFitQuestions.map(q => `- ${q.prompt} → ${answers[q.id] ?? '—'}`),
	];
	return lines.join('\n');
}