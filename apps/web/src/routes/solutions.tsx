import type { Route } from './+types/solutions';
import { seo } from '@/lib/seo';
import { solutions, socialImageSafe } from '@/data/catalog-routes';
import { CatalogIndexPage } from '@/components/catalog/index-page';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'App Development Solutions | Shipping Labs',
			description:
				'Customisable starting points for food delivery, marketplaces, telemedicine, eLearning, CRM, HRMS and more — your brand, your rules, your code.',
			image: socialImageSafe,
		},
	);
}

const groups: Array<{ label: string; slugs: string[] }> = [
	{
		label: 'On-demand & commerce',
		slugs: [
			'food-delivery-app',
			'grocery-delivery-app',
			'taxi-booking-app',
			'on-demand-services-app',
			'multi-vendor-marketplace',
			'hotel-booking-app',
			'restaurant-ordering-system',
		],
	},
	{
		label: 'Business platforms',
		slugs: [
			'telemedicine-app',
			'e-learning-app',
			'school-management-system',
			'fitness-app',
			'real-estate-app',
			'fleet-management-system',
			'hrms-software',
			'crm-software',
			'ai-voice-agent-solution',
			'whatsapp-automation-solution',
		],
	},
];

export default function SolutionsIndexPage() {
	return (
		<CatalogIndexPage
			label="SOLUTIONS"
			title="App solutions you can make your own."
			description="Starting platforms you can customise — not hosted products we run for you. Your brand, your rules, your repository."
			groups={groups.map(group => ({
				label: group.label,
				items: group.slugs
					.map(slug => solutions.find(item => item.slug === slug))
					.filter(Boolean)
					.map(item => ({ title: item!.navTitle, path: item!.path, angle: item!.angle })),
			}))}
		/>
	);
}