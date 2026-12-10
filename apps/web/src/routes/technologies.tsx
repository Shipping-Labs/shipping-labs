import type { Route } from './+types/technologies';
import { seo } from '@/lib/seo';
import { socialImageSafe, technologies } from '@/data/catalog-routes';
import { CatalogIndexPage } from '@/components/catalog/index-page';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Technologies | Shipping Labs',
			description:
				'Next.js, React, React Native, Node.js, Python, AWS and other stacks we use to design, build and run production web, mobile and AI products.',
			image: socialImageSafe,
		},
	);
}

const groups: Array<{ label: string; slugs: string[] }> = [
	{
		label: 'Frontend & web',
		slugs: [
			'frontend-development',
			'reactjs-development',
			'nextjs-development',
			'angular-development',
			'vuejs-development',
			'pwa-development',
			'wordpress-development',
		],
	},
	{
		label: 'Mobile',
		slugs: [
			'ios-app-development',
			'android-app-development',
			'react-native-app-development',
			'flutter-app-development',
			'cross-platform-app-development',
		],
	},
	{
		label: 'Backend & languages',
		slugs: [
			'nodejs-development',
			'python-development',
			'django-development',
			'java-development',
			'dot-net-development',
			'php-development',
			'laravel-development',
			'ruby-on-rails-development',
		],
	},
	{
		label: 'Cloud',
		slugs: ['aws-development', 'azure-development', 'google-cloud-development'],
	},
	{
		label: 'Commerce platforms',
		slugs: ['shopify-development', 'woocommerce-development', 'magento-development', 'odoo-development'],
	},
	{
		label: 'Other',
		slugs: ['mern-stack-development', 'mean-stack-development', 'ethereum-development', 'solana-development', 'hyperledger-development'],
	},
];

export default function TechnologiesIndexPage() {
	return (
		<CatalogIndexPage
			label="TECHNOLOGIES"
			title="The stacks we build with."
			description="We choose a stack on purpose — and we will say when not to use one. Every stack note includes an honest when-not-to."
			groups={groups.map(group => ({
				label: group.label,
				items: group.slugs
					.map(slug => technologies.find(item => item.slug === slug))
					.filter(Boolean)
					.map(item => ({ title: item!.navTitle, path: item!.path, angle: item!.angle })),
			}))}
		/>
	);
}