import type { CatalogFaq } from '@/data/catalog';

export const aiDevelopmentMeta = {
	navTitle: 'AI Development',
	seoTitle: 'AI Development Services | Shipping Labs',
	metaDescription:
		'Custom AI features and products on your data — scoped in writing, built for production, code in your repo. No magic demos that die in staging.',
};

export const aiDevelopmentHero = {
	eyebrow: 'AI & DATA',
	h1: 'AI that ships in your product — not in a slide deck.',
	lede:
		'We design and build AI features people actually use: search, classification, drafting, forecasting — wired into your app with tests, access control, and a bill you can explain to finance.',
	sub:
		'If the only proof is a notebook, we will say so. If the data is messy, we start there. You keep the repository.',
};

export const aiCapabilities = [
	{
		id: 'product',
		label: 'AI product builds',
		prompt: 'We need a new product with AI at the core — where do we start?',
		answer:
			'We map the decision the model supports, pick the smallest model that clears your bar, and ship APIs plus an admin path so your team can run it without calling us for every tweak.',
	},
	{
		id: 'integrate',
		label: 'Feature integration',
		prompt: 'Can we add summarization inside our existing app?',
		answer:
			'Yes — usually behind a feature flag, with logging and spend caps. We integrate with your auth and release process instead of bolting on a second product.',
	},
	{
		id: 'predict',
		label: 'Predictive models',
		prompt: 'We have years of records — can we predict churn or demand?',
		answer:
			'Sometimes. We audit labels and leakage first. If the signal is real, we train and surface scores where planners already work — not in a dashboard nobody opens.',
	},
	{
		id: 'automate',
		label: 'Process automation',
		prompt: 'Can AI read documents and route tickets?',
		answer:
			'For structured-ish docs, often yes — with human review on edge cases. We automate the boring pass; humans keep judgement calls.',
	},
	{
		id: 'gen',
		label: 'Generative features',
		prompt: 'Drafting from our own content — without hallucinating our brand?',
		answer:
			'Ground responses in your corpus, add guardrails, and log prompts. We treat “sounds plausible” as a failure mode, not a feature.',
	},
];

export const aiBento = [
	{
		num: '01',
		title: 'Scope the decision',
		body: 'Name the user, the action, and what “good enough” means — before anyone says “fine-tune.”',
	},
	{
		num: '02',
		title: 'Prototype on real rows',
		body: 'A thin vertical slice on production-shaped data. If it fails, we fail cheap.',
	},
	{
		num: '03',
		title: 'Production wiring',
		body: 'APIs, queues, fallbacks, observability — the unglamorous work demos skip.',
	},
	{
		num: '04',
		title: 'Run without surprise bills',
		body: 'Token spend, batch jobs, and GPU hours show up in plain language — not on the invoice as a mystery.',
	},
];

export const aiStages = [
	{
		code: 'discover',
		title: 'Discovery',
		body: 'Problem, metric, constraints. NDA before sensitive data moves.',
		next: 'out → data_audit()',
	},
	{
		code: 'audit',
		title: 'Data audit',
		body: 'Quality, access, labels. Gaps become a checklist — not a blame session.',
		next: 'out → prototype()',
	},
	{
		code: 'proto',
		title: 'Prototype',
		body: 'Working model on your sample. Go / no-go with evidence.',
		next: 'out → production_build()',
	},
	{
		code: 'ship',
		title: 'Production build',
		body: 'Integrations, tests, monitoring. Staging you can click through.',
		next: 'out → operate()',
	},
	{
		code: 'run',
		title: 'Operate',
		body: 'Drift, regressions, small improvements — under a support mode you choose.',
		next: 'out → handover_or_retain()',
	},
];

export const aiPromises = [
	{
		check: 'Built to deploy',
		meaning: 'Repos, env vars, and CI hooks are part of delivery — not a separate “DevOps phase” we invent later.',
	},
	{
		check: 'You own the work',
		meaning: 'Code, prompts, and pipelines land in accounts you control. We are not a hostage situation.',
	},
	{
		check: 'Honest feasibility',
		meaning: 'If the data cannot support the story yet, we will tell you what to collect — and what cheaper option might work today.',
	},
	{
		check: 'Humans in the loop',
		meaning: 'High-stakes calls stay reviewable. Automation handles volume; people keep authority.',
	},
];

export const aiFieldNotes = [
	{
		id: 'partner',
		title: 'How to pick an AI partner without getting dazzled',
		body: [
			'Ask what happens when the model is wrong in production — not just what accuracy looked like in a notebook.',
			'Ask who owns retraining, spend monitoring, and incident response after launch.',
			'Ask for a written scope that names out-of-scope items. Magic disappears when “also classify images” shows up on week six.',
		],
		prompt: '→ What metric would make us comfortable shipping this to real users?',
	},
	{
		id: 'custom',
		title: 'Custom build vs. hosted APIs',
		body: [
			'Hosted models are fast to try and often the right first move.',
			'Custom training earns its keep when you need tighter control, private deployment, or features off-the-shelf tools cannot reach.',
			'We mix both without ideology — the goal is a feature that survives legal and finance review.',
		],
		prompt: '→ Where must data stay, and what happens to cost if usage doubles?',
	},
	{
		id: 'stall',
		title: 'Why AI pilots stall',
		body: [
			'Pilots stall when no one owns the business metric, when data access takes longer than modeling, or when security meets the project for the first time at go-live.',
			'We pull security, ops, and domain folks in early enough to be annoying — which is earlier than you think.',
		],
		prompt: '→ Who signs off when the model disagrees with a human?',
	},
];

export const aiScenarios = [
	{
		slug: 'forecast',
		title: 'Demand forecasting',
		cmd: 'shipping-labs run --scenario demand-forecast',
		body: 'Scores weekly demand per SKU so planners stop guessing in spreadsheets — with a backtest you can argue about in a meeting.',
	},
	{
		slug: 'triage',
		title: 'Claims triage',
		cmd: 'shipping-labs run --scenario claims-triage',
		body: 'Routes straight-through approvals and flags exceptions for humans — not the other way around.',
	},
	{
		slug: 'extract',
		title: 'Invoice extraction',
		cmd: 'shipping-labs run --scenario invoice-extract',
		body: 'Pulls line items into your ERP-shaped JSON, with confidence thresholds instead of silent lies.',
	},
	{
		slug: 'churn',
		title: 'Churn signals',
		cmd: 'shipping-labs run --scenario churn-signal',
		body: 'Surfaces accounts that need a conversation while your CS team still has time to have one.',
	},
	{
		slug: 'vision',
		title: 'Visual QA',
		cmd: 'shipping-labs run --scenario visual-qa',
		body: 'Catches defect patterns on a line where humans are tired and cameras are not.',
	},
];

export const aiStack = [
	'Python',
	'FastAPI',
	'PostgreSQL',
	'PyTorch / TensorFlow',
	'Hugging Face',
	'LangChain',
	'Node.js',
	'React',
	'Docker',
	'AWS / GCP / Azure',
];

export const aiPairings = [
	{ to: '/services/machine-learning-development', label: 'Machine Learning Development', tag: 'AI & DATA' },
	{ to: '/services/generative-ai-development', label: 'Generative AI Development', tag: 'AI & DATA' },
	{ to: '/services/rag-development', label: 'RAG Development', tag: 'AI & DATA' },
	{ to: '/services/ai-consulting', label: 'AI Consulting', tag: 'STRATEGY' },
	{ to: '/calculators/ai-roi-calculator', label: 'AI ROI calculator', tag: 'TOOL' },
];

export const aiFaqs: CatalogFaq[] = [
	{
		q: 'How much does AI development cost?',
		a: 'It depends on scope, data readiness, integrations, and how production-hardened the first release must be. We give planning bands on /pricing; a written scope turns a band into a quote — not the other way around.',
	},
	{
		q: 'How long until we see something real?',
		a: 'A focused prototype is usually weeks, not quarters — if data access does not become a side quest. We milestone so you see working software early.',
	},
	{
		q: 'Do we need perfect data?',
		a: 'No — but we need honest data. Many features start with pre-trained models plus a modest evaluation set. Custom models need enough trustworthy history; we tell you which camp you are in before a big build.',
	},
	{
		q: 'How do you handle privacy?',
		a: 'NDA on request, least-privilege access, and deployment options that keep sensitive payloads in your cloud. We do not ship your records to third-party APIs without an explicit decision.',
	},
	{
		q: 'What happens after launch?',
		a: 'You can run it yourself, retain us for monitoring and iteration, or mix both. Support mode is spelled out in the scope — not assumed.',
	},
];