import type { Route } from './+types/sitemap.xml';
import { ARCHIVED_SITEMAP_STATIC_PATHS, showArchivedCatalogInUI } from '@/lib/archived-catalog';
import { siteOrigin } from '@/lib/site-origin.server';
import { indexableCatalogDetailPaths } from '@/data/catalog';

type SitemapEntry = {
	path: string;
	lastmod?: string;
};

const STATIC_PATHS = [
	'/',
	'/about',
	'/services',
	'/how-it-works',
	'/pricing',
	'/start',
	'/products',
	'/products/chatkeep-extension',
	'/products/chatkeep-extension/privacy',
	'/products/lemon-squeezy-migration',
	'/contact',
	'/faq',
	'/privacy',
	'/terms',
	'/calculators',
	'/app-cost-calculator',
	'/calculators/mvp-timeline-estimator',
	'/calculators/ai-roi-calculator',
	'/calculators/cloud-cost-savings-calculator',
	'/calculators/dev-team-cost-calculator',
	'/free-website-audit',
	'/archive/v1',
	'/case-studies',
	'/industries',
	'/solutions',
	'/hire-developers',
	'/technologies',
	'/digital-transformation',
];

function escapeXml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

function toLoc(origin: string, path: string): string {
	return `${origin}${path.startsWith('/') ? path : `/${path}`}`;
}

function serializeSitemap(origin: string, entries: SitemapEntry[]): string {
	const urls = entries
		.map(entry => {
			const loc = escapeXml(toLoc(origin, entry.path));
			const lastmod = entry.lastmod ? `\n\t\t<lastmod>${escapeXml(entry.lastmod)}</lastmod>` : '';
			return `\t<url>\n\t\t<loc>${loc}</loc>${lastmod}\n\t</url>`;
		})
		.join('\n');

	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export async function loader({ request }: Route.LoaderArgs) {
	const origin = siteOrigin(request);
	const staticPaths = showArchivedCatalogInUI()
		? STATIC_PATHS
		: STATIC_PATHS.filter(path => !ARCHIVED_SITEMAP_STATIC_PATHS.has(path));
	const dynamic = indexableCatalogDetailPaths().filter(
		path => !staticPaths.includes(path) && path !== '/portfolio' && path !== '/privacy-policy' && path !== '/terms-and-conditions',
	);
	const unique = [...new Set([...staticPaths, ...dynamic])];
	// No per-page change dates are tracked: the deploy date is when any page last changed.
	const entries: SitemapEntry[] = unique.map(path => ({ path, lastmod: __SITE_BUILD_DATE__ }));

	return new Response(serializeSitemap(origin, entries), {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
