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
			'Web apps, marketing sites, dashboards and mobile apps. We research how your users work and design screens that feel obvious on day one—then build them.',
		hoverSummary:
			'Responsive breakpoints, loading and error states, and a post-build review so the build matches the design.',
	},
	{
		id: 'micro',
		title: 'AI features & automation',
		summary:
			'Chatbots for web, app and WhatsApp, instant search over your documents, and workflow automation that saves your team hours every week. Every one answers from approved sources and brings in a person when it matters.',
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
		title: 'First version, clear cut',
		summary:
			'We agree what the first release must do for your business—one workflow automated, one product slice live, or one modernization phase—before the build expands.',
		hoverSummary:
			'Flows and risks spelled out so v1 is usable, not a wish list.',
	},
	{
		id: 'full-stack',
		wide: true,
		title: 'Go live in production',
		summary:
			'Staging and production environments, tests on critical paths, and launch support so customers and staff can rely on the product from day one.',
		hoverSummary:
			'Deploy and rollback steps documented with monitoring your team can run.',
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