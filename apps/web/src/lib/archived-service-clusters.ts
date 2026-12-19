import { data } from 'react-router';
import { DESIGN_SERVICE_SLUGS } from '@/data/catalog/flagships/design-experience-data';
import { DIGITAL_GROWTH_FLAGSHIP_SLUGS } from '@/data/catalog/flagships/digital-growth-flagship-data';

/**
 * Design & experience and digital growth clusters stay in the repo; nav and routes stay
 * off unless VITE_SHOW_ARCHIVED_SERVICE_CLUSTERS=true (local or production build).
 */
export function showArchivedServiceClustersInUI(): boolean {
	return import.meta.env.VITE_SHOW_ARCHIVED_SERVICE_CLUSTERS === 'true';
}

export const ARCHIVED_SERVICE_CLUSTER_ANCHORS = new Set<string>([
	'/services#design-and-experience',
	'/services#digital-growth',
]);

export function archivedServicePaths(): Set<string> {
	const paths = new Set<string>();
	for (const slug of DESIGN_SERVICE_SLUGS) {
		paths.add(`/services/${slug}`);
	}
	for (const slug of DIGITAL_GROWTH_FLAGSHIP_SLUGS) {
		paths.add(`/services/${slug}`);
	}
	return paths;
}

export function isArchivedServicePath(pathname: string): boolean {
	const path = (pathname.split('?')[0] ?? pathname).replace(/\/$/, '') || '/';
	return archivedServicePaths().has(path);
}

export function guardArchivedServiceRoute(request: Request): void {
	if (!showArchivedServiceClustersInUI() && isArchivedServicePath(new URL(request.url).pathname)) {
		throw data(null, { status: 404, statusText: 'Not Found' });
	}
}