import type { Route } from './+types/industries';
import { seo } from '@/lib/seo';
import { industries, socialImageSafe } from '@/data/catalog-routes';
import { CatalogIndexPage } from '@/components/catalog/index-page';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Industries We Serve | Shipping Labs',
			description:
				'Industry software for healthcare, fintech, education, retail, logistics, SaaS and more. Built around regulation, integrations and the way you actually work.',
			image: socialImageSafe,
		},
	);
}

const groups: Array<{ label: string; slugs: string[] }> = [
	{
		label: 'Healthcare & life',
		slugs: ['healthcare', 'healthcare-software', 'telemedicine', 'fitness-wellness'],
	},
	{ label: 'Financial', slugs: ['fintech', 'banking-financial-services', 'insurance'] },
	{
		label: 'Commerce & consumer',
		slugs: ['retail-ecommerce', 'restaurants-food', 'on-demand-services', 'fmcg', 'consumer-electronics', 'social-networking'],
	},
	{
		label: 'Operations',
		slugs: ['logistics-supply-chain', 'manufacturing', 'automotive', 'electric-vehicles', 'construction', 'energy-utilities', 'agriculture'],
	},
	{
		label: 'Places & people',
		slugs: ['education', 'real-estate', 'travel-hospitality', 'media-entertainment', 'government-public-sector', 'saas'],
	},
];

function itemsForSlugs(slugs: string[]) {
	return slugs
		.map(slug => industries.find(item => item.slug === slug))
		.filter(Boolean)
		.map(item => ({ title: item!.navTitle, path: item!.path, angle: item!.angle }));
}

export default function IndustriesIndexPage() {
	return (
		<CatalogIndexPage
			label="INDUSTRIES"
			title="Software built around how your industry works."
			description="Regulation, integrations and the day-to-day workflows of your sector shape the first version — not a generic template with a new logo."
			groups={groups.map(group => ({ label: group.label, items: itemsForSlugs(group.slugs) }))}
		/>
	);
}