import { showArchivedServiceClustersInUI } from '@/lib/archived-service-clusters';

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
			'Authenticated web apps, marketing sites, dashboards and mobile apps. We research the flows and design them in Figma, with components, states and handoff notes your engineers can build from.',
		hoverSummary:
			'Responsive breakpoints, loading and error states, and a post-build review so the build matches the design.',
	},
	{
		id: 'micro',
		title: 'AI features & automation',
		summary:
			'Chatbots for web, app and WhatsApp, search over your documents, and workflow automation on data you control. Every one answers from approved sources, hands off to a person, and logs what happened.',
		hoverSummary:
			'Approved sources, human approval steps, and audit logs your ops team can check after go-live.',
	},
	{
		id: 'seo',
		title: 'SEO & digital growth',
		summary:
			'Websites and landing pages with titles, metadata, structured data, speed and tracking set up before launch, so enquiries arrive with their source intact.',
		hoverSummary:
			'UTM discipline, conversion paths, and a scorecard your marketing team can run weekly.',
	},
	{
		id: 'strategy',
		title: 'Scope before code',
		summary:
			'A written first version that says what ships, what waits, the milestones and the acceptance criteria. The work lands in a repository you own from day one.',
		hoverSummary:
			'A walkthrough of flows and risks before the build starts.',
	},
	{
		id: 'full-stack',
		wide: true,
		title: 'Launch, handoff & support',
		summary:
			'Staging and production environments, tests on critical paths, runbooks and a handover session. At the end you can run the product without us, and maintenance is available as a separate retainer.',
		hoverSummary:
			'Deploy and rollback steps documented, monitoring in place, and credentials handed to your team.',
	},
];

export const studioBentoTrustLine = '';

/** Home bento — keep a 2×2 grid; when growth pages are archived, rename the SEO tile (same art). */
export function homeStudioBentoTiles(): StudioBentoItem[] {
	return studioBentoTiles.map(tile => {
		if (tile.id !== 'seo' || showArchivedServiceClustersInUI()) return tile;
		return {
			...tile,
			title: 'Technical launch setup',
		};
	});
}