import {
	digitalTransformation,
	hire,
	indexes,
	industries,
	solutions,
	technologies,
} from '@/data/catalog';
import { showArchivedServiceClustersInUI } from '@/lib/archived-service-clusters';

export type MegaLink = { label: string; to: string; hint?: string };

/** One short line for mega-menu hover — not full catalog angles. */
export function shortMegaHint(text: string, maxLen = 86): string {
	const trimmed = text.replace(/\s+/g, ' ').trim();
	if (!trimmed) return '';
	const firstSentence = trimmed.split(/(?<=[.!?])\s+/)[0] ?? trimmed;
	const candidate = firstSentence.length <= maxLen ? firstSentence : trimmed;
	if (candidate.length <= maxLen) return candidate;
	return `${candidate.slice(0, maxLen - 1).trimEnd()}…`;
}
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
		links: trimLinks(
			cluster.items.map(item => ({
				label: item.title,
				to: item.path,
			})),
		),
	};
}

const ENGAGEMENT_SLUGS = new Set([
	'dedicated-development-team',
	'it-staff-augmentation',
	'offshore-development-center',
	'it-outsourcing',
	'virtual-cto',
]);

const LIVE_SERVICE_CLUSTER_ANCHORS = [
	'/services#ai-and-data',
	'/services#software-engineering',
	'/services#erp-and-crm',
	'/services#modernization',
	'/services#mobile-and-web',
] as const;

const ARCHIVED_SERVICE_CLUSTER_ANCHOR_LIST = [
	'/services#design-and-experience',
	'/services#digital-growth',
] as const;

/** Live flagship clusters in nav; archived clusters return when VITE_SHOW_ARCHIVED_SERVICE_CLUSTERS is set. */
export function navVisibleServiceClusterAnchors(): Set<string> {
	const anchors = new Set<string>(LIVE_SERVICE_CLUSTER_ANCHORS);
	if (showArchivedServiceClustersInUI()) {
		for (const anchor of ARCHIVED_SERVICE_CLUSTER_ANCHOR_LIST) {
			anchors.add(anchor);
		}
	}
	return anchors;
}

/** Service pages kept out of nav, footer and the services hub (not part of the live offer). */
const NAV_HIDDEN_SERVICE_PATHS = new Set<string>([
	'/services/software-product-engineering',
	'/services/poc-development',
	'/services/product-discovery',
]);

export function visibleServiceClusters() {
	return indexes.serviceClusters
		.filter(cluster => navVisibleServiceClusterAnchors().has(cluster.anchor))
		.map(cluster => ({
			...cluster,
			items: cluster.items.filter(item => !NAV_HIDDEN_SERVICE_PATHS.has(item.path)),
		}));
}

function chunkServiceMegaColumns(groups: MegaGroup[]): MegaGroup[][] {
	if (groups.length === 5) {
		return [
			[groups[0]!, groups[1]!],
			[groups[2]!, groups[3]!],
			[groups[4]!],
		];
	}
	const columns: MegaGroup[][] = [];
	for (let i = 0; i < groups.length; i += 2) {
		columns.push(groups.slice(i, i + 2));
	}
	return columns.length ? columns : [[]];
}

const serviceClusters = visibleServiceClusters().map(clusterGroup);

function indexClusterGroup(cluster: (typeof indexes.industryClusters)[number]): MegaGroup {
	return {
		label: cluster.label,
		hubTo: '/industries',
		links: cluster.items.map(item => ({
			label: item.title,
			to: item.path,
			hint: shortMegaHint(item.angle),
		})),
	};
}

const industryClusters = indexes.industryClusters.map(indexClusterGroup);

const allMegaMenus: MegaMenu[] = [
	{
		id: 'services',
		label: 'Services',
		to: '/services',
		viewAllHint: 'Full service catalog, grouped by discipline',
		columns: chunkServiceMegaColumns(serviceClusters),
		aside: [
			{
				title: 'View all services',
				description: 'Full catalog—AI, web, mobile, and modernization.',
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
		columns: [[industryClusters[0]!], [industryClusters[1]!]],
		aside: [
			{
				title: 'View all industries',
				description: 'Take a look at all our industries.',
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

/** Hidden from header until flagship pages are ready — restore in filter below. */
export const NAV_HIDDEN_MEGA_MENU_IDS = new Set<string>(['industries', 'technologies']);

/** Main header: Services (+ Industries, Technologies when not hidden). */
export const coreMegaMenus = allMegaMenus.filter(
	menu =>
		(['services', 'industries', 'technologies'] as string[]).includes(menu.id) &&
		!NAV_HIDDEN_MEGA_MENU_IDS.has(menu.id),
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

/** Restore pricing in nav when the page is launch-ready. */
export const NAV_SHOW_PRICING = true;

export type PrimaryNavItem =
	| { label: string; to: string; mega: string }
	| { label: string; to: string; dropdown: { label: string; to: string }[] }
	| { label: string; to: string };

export const primaryNav: PrimaryNavItem[] = [
	...coreMegaMenus.map(menu => ({ label: menu.label, to: menu.to, mega: menu.id })),
	{ label: 'How we work', to: '/how-it-works' },
	{ label: 'Products', to: '/products' },
	...(NAV_SHOW_PRICING ? [{ label: 'Pricing', to: '/pricing' }] : []),
	{ label: 'About', to: '/about' },
];

/** Mobile menu mirrors the desktop header (archived pages stay URL-only). */
export const mobileNavLinks = [
	{ label: 'How we work', to: '/how-it-works' },
	{ label: 'Products', to: '/products' },
	...(NAV_SHOW_PRICING ? [{ label: 'Pricing', to: '/pricing' as const }] : []),
	{ label: 'About', to: '/about' },
	{ label: 'Contact', to: '/contact' },
];