import {
	digitalTransformation,
	hire,
	indexes,
	industries,
	solutions,
	technologies,
} from '@/data/catalog';

export type MegaLink = { label: string; to: string };
export type MegaGroup = { label: string; links: MegaLink[]; hubTo?: string };
export type MegaAsideCard = {
	title: string;
	description: string;
	to: string;
	tone?: 'panel' | 'cta';
};

export type MegaMenu = {
	id: string;
	label: string;
	to: string;
	/** Each entry is one visual column; multiple groups stack inside a column. */
	columns: MegaGroup[][];
	aside?: MegaAsideCard[];
	viewAllHint?: string;
};

/** Top links per cluster in the nav — full lists stay on index/detail pages. */
export const NAV_LINK_LIMIT = 5;

function byPaths(paths: string[], items: Array<{ path: string; navTitle: string }>): MegaLink[] {
	const map = Object.fromEntries(items.map(item => [item.path, item.navTitle]));
	return paths.filter(path => map[path]).map(path => ({ to: path, label: map[path]! }));
}

function trimLinks(links: MegaLink[]): MegaLink[] {
	return links.slice(0, NAV_LINK_LIMIT);
}

function clusterGroup(cluster: (typeof indexes.serviceClusters)[number]): MegaGroup {
	return {
		label: cluster.label,
		hubTo: cluster.anchor,
		links: trimLinks(cluster.items.map(item => ({ label: item.title, to: item.path }))),
	};
}

const ENGAGEMENT_SLUGS = new Set([
	'dedicated-development-team',
	'it-staff-augmentation',
	'offshore-development-center',
	'it-outsourcing',
	'virtual-cto',
]);

const serviceClusters = indexes.serviceClusters.map(clusterGroup);

const allMegaMenus: MegaMenu[] = [
	{
		id: 'services',
		label: 'Services',
		to: '/services',
		viewAllHint: 'Full service catalog, grouped by discipline',
		columns: [
			[serviceClusters[0]!, serviceClusters[1]!],
			[serviceClusters[2]!, serviceClusters[3]!],
			[serviceClusters[4]!, serviceClusters[5]!],
			[
				serviceClusters[6]!,
				serviceClusters[7]!,
				serviceClusters[8]!,
				serviceClusters[9]!,
			],
		],
		aside: [
			{
				title: 'View all services',
				description: 'Every service page, grouped on one index.',
				to: '/services',
				tone: 'cta',
			},
		],
	},
	{
		id: 'industries',
		label: 'Industries',
		to: '/industries',
		viewAllHint: 'Sector pages with examples and internal links',
		columns: [
			[
				{
					label: 'Core industries',
					hubTo: '/industries',
					links: trimLinks(
						byPaths(
							[
								'/industries/healthcare',
								'/industries/fintech',
								'/industries/banking-financial-services',
								'/industries/insurance',
								'/industries/retail-ecommerce',
								'/industries/education',
								'/industries/logistics-supply-chain',
								'/industries/real-estate',
								'/industries/travel-hospitality',
								'/industries/restaurants-food',
								'/industries/manufacturing',
							],
							industries,
						),
					),
				},
			],
			[
				{
					label: 'Growth sectors',
					hubTo: '/industries',
					links: trimLinks(
						byPaths(
							[
								'/industries/automotive',
								'/industries/electric-vehicles',
								'/industries/media-entertainment',
								'/industries/energy-utilities',
								'/industries/agriculture',
								'/industries/fitness-wellness',
								'/industries/on-demand-services',
								'/industries/social-networking',
								'/industries/saas',
								'/industries/fmcg',
								'/industries/construction',
								'/industries/consumer-electronics',
								'/industries/government-public-sector',
								'/industries/telemedicine',
								'/industries/healthcare-software',
							],
							industries,
						),
					),
				},
			],
		],
		aside: [
			{
				title: 'View all industries',
				description: 'Every industry page on one index.',
				to: '/industries',
				tone: 'cta',
			},
		],
	},
	{
		id: 'technologies',
		label: 'Technologies',
		to: '/technologies',
		viewAllHint: 'Stacks, languages, and cloud partners',
		columns: [
			[
				{
					label: 'Mobile',
					hubTo: '/technologies',
					links: trimLinks(
						byPaths(
							[
								'/technologies/ios-app-development',
								'/technologies/android-app-development',
								'/technologies/react-native-app-development',
								'/technologies/flutter-app-development',
								'/technologies/pwa-development',
								'/technologies/cross-platform-app-development',
							],
							technologies,
						),
					),
				},
			],
			[
				{
					label: 'Frontend',
					hubTo: '/technologies',
					links: trimLinks(
						byPaths(
							[
								'/technologies/reactjs-development',
								'/technologies/angular-development',
								'/technologies/vuejs-development',
								'/technologies/nextjs-development',
								'/technologies/frontend-development',
							],
							technologies,
						),
					),
				},
			],
			[
				{
					label: 'Backend',
					hubTo: '/technologies',
					links: trimLinks(
						byPaths(
							[
								'/technologies/nodejs-development',
								'/technologies/python-development',
								'/technologies/django-development',
								'/technologies/php-development',
								'/technologies/laravel-development',
								'/technologies/dot-net-development',
								'/technologies/java-development',
								'/technologies/ruby-on-rails-development',
							],
							technologies,
						),
					),
				},
			],
			[
				{
					label: 'CMS & commerce',
					hubTo: '/technologies',
					links: trimLinks(
						byPaths(
							[
								'/technologies/wordpress-development',
								'/technologies/shopify-development',
								'/technologies/magento-development',
								'/technologies/woocommerce-development',
								'/technologies/odoo-development',
							],
							technologies,
						),
					),
				},
				{
					label: 'Cloud & distributed',
					hubTo: '/technologies',
					links: trimLinks(
						byPaths(
							[
								'/technologies/aws-development',
								'/technologies/azure-development',
								'/technologies/google-cloud-development',
								'/technologies/mern-stack-development',
								'/technologies/ethereum-development',
								'/technologies/solana-development',
							],
							technologies,
						),
					),
				},
			],
		],
		aside: [
			{
				title: 'View all technologies',
				description: 'Framework and platform pages in one place.',
				to: '/technologies',
				tone: 'cta',
			},
		],
	},
	{
		id: 'hire',
		label: 'Hire',
		to: '/hire-developers',
		viewAllHint: 'Engagement models and specialist roles',
		columns: [
			[
				{
					label: 'Engagement models',
					hubTo: '/hire-developers',
					links: trimLinks(
						hire
							.filter(item => ENGAGEMENT_SLUGS.has(item.slug))
							.map(item => ({ label: item.navTitle, to: item.path })),
					),
				},
			],
			[
				{
					label: 'Product & design',
					hubTo: '/hire-developers',
					links: trimLinks(
						byPaths(
							[
								'/hire-developers/hire-full-stack-developers',
								'/hire-developers/hire-reactjs-developers',
								'/hire-developers/hire-nextjs-developers',
								'/hire-developers/hire-ui-ux-designers',
								'/hire-developers/hire-mobile-app-developers',
							],
							hire,
						),
					),
				},
			],
			[
				{
					label: 'Engineering & cloud',
					hubTo: '/hire-developers',
					links: trimLinks(
						byPaths(
							[
								'/hire-developers/hire-nodejs-developers',
								'/hire-developers/hire-python-developers',
								'/hire-developers/hire-ai-developers',
								'/hire-developers/hire-devops-engineers',
								'/hire-developers/hire-qa-engineers',
							],
							hire,
						),
					),
				},
			],
		],
		aside: [
			{
				title: 'View all hire pages',
				description: 'Every role and engagement model.',
				to: '/hire-developers',
				tone: 'cta',
			},
		],
	},
	{
		id: 'products',
		label: 'Products',
		to: '/solutions',
		viewAllHint: 'Ready-made and vertical product starters',
		columns: [
			[
				{
					label: 'On-demand & mobility',
					hubTo: '/solutions',
					links: trimLinks(
						byPaths(
							[
								'/solutions/food-delivery-app',
								'/solutions/grocery-delivery-app',
								'/solutions/taxi-booking-app',
								'/solutions/on-demand-services-app',
								'/solutions/multi-vendor-marketplace',
							],
							solutions,
						),
					),
				},
			],
			[
				{
					label: 'Operations & platforms',
					hubTo: '/solutions',
					links: trimLinks(
						byPaths(
							[
								'/solutions/hotel-booking-app',
								'/solutions/restaurant-ordering-system',
								'/solutions/fleet-management-system',
								'/solutions/hrms-software',
								'/solutions/crm-software',
							],
							solutions,
						),
					),
				},
			],
			[
				{
					label: 'Vertical software',
					hubTo: '/solutions',
					links: trimLinks(
						byPaths(
							[
								'/solutions/telemedicine-app',
								'/solutions/e-learning-app',
								'/solutions/school-management-system',
								'/solutions/fitness-app',
								'/solutions/real-estate-app',
							],
							solutions,
						),
					),
				},
			],
		],
		aside: [
			{
				title: 'Digital transformation',
				description: `${digitalTransformation.length} industry modernisation guides — still on the v1 catalog.`,
				to: '/digital-transformation',
				tone: 'panel',
			},
			{
				title: 'View all products',
				description: 'Solution templates and packaged builds.',
				to: '/solutions',
				tone: 'cta',
			},
		],
	},
	{
		id: 'resources',
		label: 'Resources',
		to: '/faq',
		viewAllHint: 'Tools, policies, and archived IA',
		columns: [
			[
				{
					label: 'Tools',
					links: [
						{ label: 'Calculators', to: '/calculators' },
						{ label: 'App cost calculator', to: '/app-cost-calculator' },
						{ label: 'MVP timeline estimator', to: '/calculators/mvp-timeline-estimator' },
						{ label: 'Website audit', to: '/free-website-audit' },
					],
				},
			],
			[
				{
					label: 'Company',
					links: [
						{ label: 'How we work', to: '/how-it-works' },
						{ label: 'Pricing', to: '/pricing' },
						{ label: 'FAQ', to: '/faq' },
						{ label: 'Case studies', to: '/case-studies' },
						{ label: 'Sitemap', to: '/sitemap' },
					],
				},
			],
		],
		aside: [
			{
				title: 'Archive (v1 catalog)',
				description: 'Every prompt-era page — nothing deleted, for when you scale.',
				to: '/archive/v1',
				tone: 'panel',
			},
			{
				title: 'Full sitemap',
				description: 'HTML list of routes in this build.',
				to: '/sitemap',
				tone: 'cta',
			},
		],
	},
];

/** Main header: Services, Industries, Technologies only. */
export const coreMegaMenus = allMegaMenus.filter(menu =>
	(['services', 'industries', 'technologies'] as string[]).includes(menu.id),
);

/** Former nav hubs — pages stay live; listed on /archive/v1. */
export const archivedMegaMenus = allMegaMenus.filter(menu =>
	(['hire', 'products', 'resources'] as string[]).includes(menu.id),
);

/** @deprecated Use coreMegaMenus in the header. */
export const megaMenus = coreMegaMenus;

export const archivedCatalogHubs = [
	{ label: 'Hire developers', to: '/hire-developers', note: 'Roles and engagement models' },
	{ label: 'Solutions', to: '/solutions', note: 'Product templates and vertical starters' },
	{ label: 'Digital transformation', to: '/digital-transformation', note: 'Industry modernisation guides' },
	{ label: 'Case studies', to: '/case-studies', note: 'Client work samples' },
	{ label: 'Calculators & tools', to: '/calculators', note: 'Estimators and audit' },
] as const;

/** Flat groups (mobile nav). */
export function megaMenuGroups(menu: MegaMenu): MegaGroup[] {
	return menu.columns.flat();
}

export const primaryNav = [
	...coreMegaMenus.map(menu => ({ label: menu.label, to: menu.to, mega: menu.id })),
	{
		label: 'Pricing',
		to: '/pricing',
		dropdown: [
			{ label: 'Planning bands', to: '/pricing' },
			{ label: 'How a project works', to: '/how-it-works' },
			{ label: 'Contact', to: '/contact' },
		],
	},
] as const;

export const mobileNavLinks = [
	{ label: 'Pricing', to: '/pricing' },
	{ label: 'How we work', to: '/how-it-works' },
	{ label: 'About', to: '/about' },
	{ label: 'Contact', to: '/contact' },
	{ label: 'Archived menus & pages', to: '/archive/v1' },
];