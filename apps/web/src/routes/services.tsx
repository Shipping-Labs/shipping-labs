import type { Route } from './+types/services';
import { seo } from '@/lib/seo';
import { socialImageSafe } from '@/data/catalog-routes';
import { visibleServiceClusters } from '@/data/mega-menu';
import { CatalogIndexPage } from '@/components/catalog/index-page';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Software & Product Development Services | Shipping Labs',
			description:
				'Explore Shipping Labs services: MVP, web and mobile apps, AI, cloud, QA, design and growth. A written scope before we build, and code in your repository.',
			image: socialImageSafe,
			jsonLd: {
				'@context': 'https://schema.org',
				'@type': 'Service',
				name: 'Software and product development',
				provider: { '@type': 'Organization', name: 'Shipping Labs' },
				serviceType: 'Software design and development',
			},
		},
	);
}

export default function ServicesPage() {
	return (
		<CatalogIndexPage
			label="SERVICES"
			title="Software, AI and product development — from first version to launch."
			description="The product you need, defined in writing before development. Browse our service clusters, then book a consultation for a written scope."
			groups={visibleServiceClusters().map(cluster => ({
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