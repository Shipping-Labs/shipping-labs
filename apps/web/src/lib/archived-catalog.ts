import { data } from 'react-router';

/**
 * Archived IA (hire, solutions, calculators, archive index, etc.) stays in the repo
 * for staging/dev. Production hides links and returns 404 unless
 * VITE_SHOW_ARCHIVED_CATALOG=true is set at build time.
 */
export function showArchivedCatalogInUI(): boolean {
	const flag = import.meta.env.VITE_SHOW_ARCHIVED_CATALOG;
	if (flag === 'true') return true;
	if (flag === 'false') return false;
	return import.meta.env.DEV;
}

const ARCHIVED_PREFIXES = [
	'/hire-developers',
	'/solutions',
	'/digital-transformation',
	'/technologies',
	'/case-studies',
	'/calculators',
	'/app-cost-calculator',
	'/free-website-audit',
	'/archive/v1',
	'/careers',
	'/sitemap',
] as const;

export function isArchivedCatalogPath(pathname: string): boolean {
	const path = (pathname.split('?')[0] ?? pathname).replace(/\/$/, '') || '/';
	if (path === '/archive/v1') return true;
	return ARCHIVED_PREFIXES.some(prefix => path === prefix || path.startsWith(`${prefix}/`));
}

export function guardArchivedCatalogRoute(request: Request): void {
	if (!showArchivedCatalogInUI() && isArchivedCatalogPath(new URL(request.url).pathname)) {
		throw data(null, { status: 404, statusText: 'Not Found' });
	}
}

/** Static sitemap entries that belong to the archived catalog only. */
export const ARCHIVED_SITEMAP_STATIC_PATHS = new Set<string>([
	'/archive/v1',
	'/case-studies',
	'/solutions',
	'/hire-developers',
	'/technologies',
	'/digital-transformation',
	'/calculators',
	'/app-cost-calculator',
	'/calculators/mvp-timeline-estimator',
	'/calculators/ai-roi-calculator',
	'/calculators/cloud-cost-savings-calculator',
	'/calculators/dev-team-cost-calculator',
	'/free-website-audit',
	'/careers',
	'/sitemap',
]);