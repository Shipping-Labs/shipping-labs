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
				'Shipping Labs services: AI automation and chatbots, web and mobile apps, custom software and MVPs, and legacy modernisation—built to launch and pay off.',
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
			description="Pick the lane closest to your problem—automate ops, ship a product, or modernise legacy software—then book a call or send a proposal."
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