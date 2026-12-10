import type { Route } from './+types/hire-developers';
import { seo } from '@/lib/seo';
import { hire, socialImageSafe } from '@/data/catalog-routes';
import { CatalogIndexPage } from '@/components/catalog/index-page';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Hire Dedicated Developers | Shipping Labs',
			description:
				'Hire Shipping Labs designers and engineers — a single specialist or a small dedicated pod — with clear communication, your repository, and a written way of working.',
			image: socialImageSafe,
		},
	);
}

const ENGAGEMENT_SLUGS = new Set([
	'dedicated-development-team',
	'it-staff-augmentation',
	'offshore-development-center',
	'it-outsourcing',
	'virtual-cto',
]);

function isEngagement(slug: string) {
	return ENGAGEMENT_SLUGS.has(slug);
}

export default function HireIndexPage() {
	const engagement = hire.filter(item => isEngagement(item.slug));
	const roles = hire.filter(item => !engagement.includes(item));

	return (
		<CatalogIndexPage
			label="HIRE"
			title="Hire developers who start from a written brief."
			description="A single specialist or a small dedicated pod — in your tools, in your repository, with a written way of working. Rates stay as placeholders until confirmed."
			groups={[
				...(engagement.length
					? [
							{
								label: 'Engagement models',
								items: engagement.map(item => ({
									title: item.navTitle,
									path: item.path,
									angle: item.angle,
								})),
							},
						]
					: []),
				{
					label: engagement.length ? 'Roles' : 'Hire options',
					items: (engagement.length ? roles : hire).map(item => ({
						title: item.navTitle,
						path: item.path,
						angle: item.angle,
					})),
				},
			]}
		/>
	);
}
