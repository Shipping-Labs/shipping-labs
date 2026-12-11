import type { Route } from './+types/industries';
import { seo } from '@/lib/seo';
import { indexes, socialImageSafe } from '@/data/catalog-routes';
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

export default function IndustriesIndexPage() {
	return (
		<CatalogIndexPage
			label="INDUSTRIES"
			title="Software built around how your industry works."
			description="Regulation, integrations and the day-to-day workflows of your sector shape the first version — not a generic template with a new logo."
			groups={indexes.industryClusters.map(cluster => ({
				label: cluster.label,
				anchor: cluster.anchor,
				items: cluster.items.map(item => ({
					title: item.title,
					path: item.path,
					angle: item.angle,
				})),
			}))}
		/>
	);
}