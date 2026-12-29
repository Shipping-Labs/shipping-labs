import type { CatalogFaq } from '@/data/catalog';
import type { ServiceProblem } from '../service-experience-types';

export type ServiceSlugCopy = {
	meta: { navTitle: string; seoTitle: string; metaDescription: string };
	hero: { eyebrow: string; h1: string; lede: string; sub: string };
	problemsEyebrow: string;
	problemsH2: string;
	problems: ServiceProblem[];
	faqs: CatalogFaq[];
};

export const AI_CLUSTER_COPY: Record<string, ServiceSlugCopy> = {
	'ai-chatbot-development': {
		meta: {
			navTitle: 'AI Chatbot Development',
			seoTitle: 'AI Chatbot Development | Shipping Labs',
			metaDescription:
				'Web, app, and WhatsApp chatbots that answer customer questions 24/7, capture qualified leads, and pass tricky conversations to your team. Built by Shipping Labs.',
		},
		hero: {
			eyebrow: 'AI CHATBOT DEVELOPMENT',
			h1: 'Chatbots that resolve questions and capture the right leads.',
			lede:
				'We build bots for your site, product, and WhatsApp that answer from content you approve, route tricky threads to a person, and record what was said.',
			sub: 'Pick one channel and one job first. We show a working flow on your content before you scale languages or features.',
		},
		problemsEyebrow: 'WHERE CONVERSATIONS PILE UP',
		problemsH2: 'Tap a problem. See what we would build.',
		problems: [
			{
				id: 'repeat-questions',
				title: 'The same onboarding questions hit email every week',
				summary: 'A site or in-app assistant answers from your guides and policies—with source links your team can verify.',
			},
			{
				id: 'after-hours',
				title: 'After-hours messages sit until Monday',
				summary: 'The bot handles clear cases overnight, captures contact details, and opens a ticket when someone must decide.',
			},
			{
				id: 'handoff',
				title: 'Customers loop when the bot cannot help',
				summary: 'Conversation design with explicit handoff to your helpdesk or CRM—full thread attached, no “please repeat everything.”',
			},
			{
				id: 'channels',
				title: 'Chat lives on web, WhatsApp, and email separately',
				summary: 'One knowledge base and routing rules across channels so ops sees a single queue and history.',
			},
			{
				id: 'leads',
				title: 'Visitors chat but never become qualified leads',
				summary: 'The bot asks the few questions sales needs, scores fit, and creates or updates the record in your CRM.',
			},
		],
		faqs: [
			{
				q: 'Is this a chatbot or an AI agent?',
				a: 'Usually we start with a bounded chatbot—a defined job, approved sources, and a human handoff. Agents with tools come later if the workflow needs them.',
			},
			{
				q: 'Which channel should we launch first?',
				a: 'Where the volume and pain are highest—often website onboarding or WhatsApp for support. We help you pick one and prove it before adding channels.',
			},
			{
				q: 'What happens when the bot is unsure?',
				a: 'It says so, escalates with context, or collects details for a person. We design those paths before go-live—not as an afterthought.',
			},
			{
				q: 'Can you support more than English?',
				a: 'Yes when your content exists in those languages. We align tone and terminology with your team and test on real phrases customers use.',
			},
			{
				q: 'Who updates answers when policies change?',
				a: 'Your team updates the source content and the bot picks it up. We set up who edits, who approves, and can manage updates for you if you prefer.',
			},
			{
				q: 'How do you price chatbot work?',
				a: 'By channels, integrations, and how ready your content is. After a short free call you get a clear price—no surprise invoice at the end.',
			},
		],
	},
	'ai-integration': {
		meta: {
			navTitle: 'AI Integration',
			seoTitle: 'AI Integration Services | Shipping Labs',
			metaDescription:
				'Wire LLMs, prediction, or automation into your CRM, ERP, or product—with clear permissions, monitoring, and a rollback plan. Scoped first by Shipping Labs.',
		},
		hero: {
			eyebrow: 'AI INTEGRATION',
			h1: 'Add AI to the systems you already run.',
			lede:
				'We connect models and automation into your CRM, ERP, internal apps, and customer-facing products—with APIs, identity, and logging your ops team can trust.',
			sub: 'We map one integration path first, prove it in a sandbox, then wire production with a rollback your team can run.',
		},
		problemsEyebrow: 'WHY AI STAYS IN A PILOT FOLDER',
		problemsH2: 'Tap a problem. See what we would build.',
		problems: [
			{
				id: 'crm-copy-paste',
				title: 'Sales still copies AI output into the CRM by hand',
				summary: 'Summaries, next steps, and fields write back to the right record—with permissions that match how your reps already work.',
			},
			{
				id: 'erp-blind',
				title: 'Finance cannot see what the model decided',
				summary: 'Audit logs, approval steps, and exports so billing and compliance can reconstruct each automated decision.',
			},
			{
				id: 'permissions',
				title: 'The integration sees data people should not access',
				summary: 'Identity-aware calls—each user or role only reaches the rows and documents your policies allow.',
			},
			{
				id: 'monitoring',
				title: 'Model calls run in production with no cost or quality watch',
				summary: 'Dashboards for latency, spend, and error rates—with alerts before a bad deploy becomes a customer incident.',
			},
			{
				id: 'rollback',
				title: 'Nobody knows how to turn the AI integration off',
				summary: 'A documented kill switch, feature flags, and a fallback path so ops can revert without an emergency call.',
			},
		],
		faqs: [
			{
				q: 'Can you work with our current CRM or ERP?',
				a: 'Usually yes—we start with your APIs, webhooks, and sandbox access. If something is blocked, we tell you what IT must open before build week.',
			},
			{
				q: 'Will integration require downtime?',
				a: 'Often no—we ship behind flags and test beside live traffic. When a cutover needs a window, we spell out timing and rollback in the scope.',
			},
			{
				q: 'Who maintains the integration after launch?',
				a: 'Your team can own it with our handover docs, or we stay on for updates when vendors or models change. Both options are written into the plan.',
			},
			{
				q: 'How do you handle data residency?',
				a: 'We follow your cloud region and retention rules—models and storage in your tenant when required, with least-privilege access throughout.',
			},
			{
				q: 'What does a first integration typically include?',
				a: 'One system pair, one clear workflow, monitoring, and rollback. We resist the “connect everything” brief until that first path is stable.',
			},
		],
	},
	'software-product-engineering': {
		meta: {
			navTitle: 'Software Product Engineering',
			seoTitle: 'Software Product Engineering | Shipping Labs',
			metaDescription:
				'Product engineering after launch—architecture, quality gates, releases, and a roadmap you can keep shipping without rework. Senior team at Shipping Labs.',
		},
		hero: {
			eyebrow: 'SOFTWARE PRODUCT ENGINEERING',
			h1: 'Engineering for a product that has to keep shipping.',
			lede:
				'We help teams that already have users—tightening architecture, release discipline, and the cadence between design and engineering so each sprint ships something real.',
			sub: 'We review how you build today, agree the next slice of the roadmap, and embed with your stack—not a parallel codebase.',
		},
		problemsEyebrow: 'WHAT BREAKS AFTER V1',
		problemsH2: 'Tap a problem. See what we would build.',
		problems: [
			{
				id: 'releases',
				title: 'Releases slip because checks are manual and tribal',
				summary: 'Quality gates, automated tests on critical paths, and a release checklist your on-call can follow.',
			},
			{
				id: 'debt',
				title: 'Every feature takes longer than the last one',
				summary: 'Targeted refactors and ownership maps so new work does not fight yesterday’s shortcuts.',
			},
			{
				id: 'roadmap-drift',
				title: 'Roadmap promises outpace what engineering can ship',
				summary: 'Sizing rituals and thin vertical slices—stakeholders see progress in production, not slide decks.',
			},
			{
				id: 'observability',
				title: 'Customers report bugs before your dashboard does',
				summary: 'Logging, tracing, and alerts on the flows that matter—tied to how support actually hears about pain.',
			},
			{
				id: 'design-eng-gap',
				title: 'Design and engineering work from different truths',
				summary: 'A shared component library, review cadence, and specs that live next to the code—not in a stale Figma file.',
			},
		],
		faqs: [
			{
				q: 'How is this different from a one-off project?',
				a: 'Product engineering is ongoing—releases, metrics, and roadmap tradeoffs. We embed for a defined season or capacity, not a single milestone and goodbye.',
			},
			{
				q: 'Can you take over an existing codebase?',
				a: 'Yes. We start with an architecture and delivery review, fix the riskiest gaps first, and avoid a rewrite unless the numbers say you must.',
			},
			{
				q: 'What team shape do you provide?',
				a: 'Senior engineers plus tech leadership as needed—aligned to your gaps, whether that is backend, frontend, mobile, or platform.',
			},
			{
				q: 'Do you replace our in-house team?',
				a: 'No—we augment. We pair with your people, document decisions, and leave practices your team can keep without us.',
			},
			{
				q: 'How do you price ongoing engineering?',
				a: 'Dedicated capacity or milestone-based sprints—after a short review we quote a band that matches scope and velocity, not hourly surprise.',
			},
		],
	},
	'custom-software-development': {
		meta: {
			navTitle: 'Custom Software Development',
			seoTitle: 'Custom Software Development | Shipping Labs',
			metaDescription:
				'Custom software built around how your team works—replacing spreadsheets and workarounds, connected to the tools you already use. Shipping Labs, Mumbai.',
		},
		hero: {
			eyebrow: 'CUSTOM SOFTWARE DEVELOPMENT',
			h1: 'Software shaped around your process, not the other way around.',
			lede:
				'We design and build systems for how your team actually works—wired to the tools you already pay for, so work moves faster with fewer mistakes.',
			sub: 'We start with the workflow that costs you the most time, prove the riskiest integration early, and launch something your team uses from day one.',
		},
		problemsEyebrow: 'WHERE SPREADSHEETS STOP WORKING',
		problemsH2: 'Tap a problem. See what we would build.',
		problems: [
			{
				id: 'spreadsheets',
				title: 'Critical operations still live in shared spreadsheets',
				summary: 'A focused app with roles, checks and exports—so the shared sheet stops being the system everyone fears breaking.',
			},
			{
				id: 'workarounds',
				title: 'Off-the-shelf tools force awkward workarounds',
				summary: 'Workflows and fields that match your process, connected to the systems you already rely on.',
			},
			{
				id: 'manual-bridge',
				title: 'Teams export CSVs to move data between systems',
				summary: 'Your systems update each other automatically, with an alert to the right person when something fails.',
			},
			{
				id: 'vendor-lock',
				title: 'Your current software cannot change as fast as you do',
				summary: 'New software built around how you work today, with your existing records moved over and checked.',
			},
			{
				id: 'scope-creep',
				title: 'Custom projects drag on with no clear first release',
				summary: 'A first release in weeks, then planned improvements—so your team uses something real early, not an endless wish list.',
			},
		],
		faqs: [
			{
				q: 'Should we build or buy?',
				a: 'We pressure-test that on your timeline and budget. If buy wins, we say so. If build wins, we name the smallest version worth funding.',
			},
			{
				q: 'How do you keep the project on track?',
				a: 'We agree what the first release must do, demo progress every week, and flag the cost of any change before it happens—no silent additions.',
			},
			{
				q: 'Can it connect to the tools we already use?',
				a: 'Yes. Accounting, CRM, ERP, WhatsApp, payment gateways, spreadsheets—we connect what you rely on so data stops being copied by hand.',
			},
			{
				q: 'Can you extend software we already run?',
				a: 'Often yes. We review what you have, flag the risks, and improve it step by step instead of a risky big-bang replacement.',
			},
			{
				q: 'What does maintenance look like after launch?',
				a: 'We stay on for fixes, improvements, and new features on a monthly plan—or train your team to take over. Most clients keep improving the software as the business grows.',
			},
			{
				q: 'How are projects priced?',
				a: 'A fixed price per phase once the job is clear, or a short paid discovery first when it is still fuzzy. See the pricing page for typical ranges—we confirm an exact price after the first call.',
			},
		],
	},
};