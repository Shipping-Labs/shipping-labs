import type { CatalogPage } from '@/data/catalog';

/** Live catalog pages merged at build time (not in services.json import blob yet). */
export const FLAGSHIP_EXTRA_SERVICES: CatalogPage[] = [
	{
		path: '/services/landing-pages',
		slug: 'landing-pages',
		kind: 'service',
		cluster: 'Mobile and Web',
		clusterAnchor: '/services#mobile-and-web',
		navTitle: 'Landing Pages',
		h1: 'Landing pages that match the ad—and convert on mobile.',
		angle: 'Campaign URLs with tracking your finance team can audit—fast builds, template systems, and CRO support.',
		seoTitle: 'Landing Page Design & Development | Shipping Labs',
		metaDescription:
			'Campaign landing pages with message match, mobile speed, form routing, and analytics—plus templates marketing can reuse.',
		internalLinks: [
			'/services/website-development',
			'/services/seo-services',
			'/services/digital-marketing',
			'/contact',
			'/services',
		],
		overview:
			'Focused URLs for paid media, launches, and experiments—not your whole marketing site rebuilt for every flight.',
		experienceId: 'catalog-standard',
		contentSource: 'shipping-labs',
	},
];