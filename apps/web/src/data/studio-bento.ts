export type DeliveryBentoId = 'product-ui' | 'micro' | 'seo' | 'strategy' | 'full-stack';

export type StudioBentoItem = {
	id: DeliveryBentoId;
	title: string;
	summary: string;
	/** Described on hover for screen readers; drives art transition only. */
	hoverSummary: string;
	wide?: boolean;
};

/** Homepage bento — matches what Shipping Labs actually ships. */
export const studioBentoTiles: StudioBentoItem[] = [
	{
		id: 'product-ui',
		title: 'Mobile, web & product UI',
		summary:
			'Authenticated apps, marketing sites, and dashboards—research, flows, and Figma your engineers can build from.',
		hoverSummary:
			'Component library, responsive breakpoints, and a post-build review so sprint one matches design intent.',
	},
	{
		id: 'micro',
		title: 'AI features & automation',
		summary:
			'Chatbots, search over your docs, and workflow automations on data you control—not generic demos.',
		hoverSummary:
			'Approved sources, handoff to a human, and logs your ops team can audit after go-live.',
	},
	{
		id: 'seo',
		title: 'SEO & digital growth',
		summary:
			'Technical crawl health, intent pages, and campaigns wired to forms and CRM—not vanity traffic.',
		hoverSummary:
			'UTM discipline, conversion paths, and a scorecard your marketing team can run weekly.',
	},
	{
		id: 'strategy',
		title: 'Scope before code',
		summary:
			'A written first version: what ships, what waits, milestones, and repos you own from day one.',
		hoverSummary:
			'Live walkthrough of flows and risks before anyone bills build hours.',
	},
	{
		id: 'full-stack',
		wide: true,
		title: 'Launch, handoff & support',
		summary:
			'Staging, production, PocketBase or your stack, runbooks, and optional maintenance after ship day.',
		hoverSummary:
			'Deploy checklist green, monitoring hooks, and a handover session your team can replay.',
	},
];

export const studioBentoTrustLine = '';