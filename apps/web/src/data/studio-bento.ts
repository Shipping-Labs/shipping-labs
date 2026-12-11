export type DeliveryBentoId = 'product-ui' | 'micro' | 'seo' | 'strategy' | 'full-stack';

export type StudioBentoItem = {
	id: DeliveryBentoId;
	title: string;
	summary: string;
	/** Described on hover for screen readers; drives art transition only. */
	hoverSummary: string;
	wide?: boolean;
};

/** Studio bento — homepage & marketing (titles match reference template). */
export const studioBentoTiles: StudioBentoItem[] = [
	{
		id: 'product-ui',
		title: 'Web and app design & development',
		summary:
			'From idea to wireframes to design, we handle the full path at a pace that keeps momentum—not chaos.',
		hoverSummary:
			'Production UI in your stack with components and handoff your engineers can extend after launch.',
	},
	{
		id: 'micro',
		title: 'Microinteractions and 3D',
		summary:
			'We specialize in microinteractions and 3D to make your website and product feel responsive and premium.',
		hoverSummary:
			'Motion tied to real states—success, loading, handoff—so it guides people instead of decorating the screen.',
	},
	{
		id: 'seo',
		title: 'Copywriting and SEO',
		summary:
			'We help you get found on Google and cited on AI platforms like ChatGPT and Perplexity—with copy people actually read.',
		hoverSummary:
			'Structured pages, FAQs, and metadata shaped for search and AI overviews without sounding robotic.',
	},
	{
		id: 'strategy',
		title: 'Consultation and strategy',
		summary:
			'We help with your existing site or product on design strategy, flow, and the optimizations that move conversion.',
		hoverSummary:
			'Live walkthroughs on what to fix before build, what to measure after, and what to defer.',
	},
	{
		id: 'full-stack',
		wide: true,
		title: 'Anything and everything web',
		summary:
			'Deployments, hosting, maintenance, revisions, design systems, and everything else in between—we stay through ship day.',
		hoverSummary:
			'Monitoring, security patches, and a maintenance rhythm so the product stays healthy after launch.',
	},
];

export const studioBentoTrustLine = 'Trusted by 100+ companies worldwide';