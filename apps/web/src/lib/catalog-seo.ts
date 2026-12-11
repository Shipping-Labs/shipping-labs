import type { CatalogFaq, CatalogPage } from '@/data/catalog';
import { liveIndustryPaths, liveServicePaths } from '@/data/catalog';

export const CATALOG_IMPORT_SOURCE = 'nexzem-import';
export const CATALOG_ORIGINAL_SOURCE = 'shipping-labs-original';

export function isImportedCatalogContent(page: { contentSource?: string }): boolean {
	return page.contentSource === CATALOG_IMPORT_SOURCE;
}

export function catalogDetailNoindex(page: {
	contentSource?: string;
	kind?: string;
	path?: string;
}): boolean {
	if (page.kind === 'service' && page.path && !liveServicePaths().has(page.path)) return true;
	if (page.kind === 'industry' && page.path && !liveIndustryPaths().has(page.path)) return true;
	return isImportedCatalogContent(page);
}

export function catalogServiceJsonLd(page: CatalogPage) {
	if (catalogDetailNoindex(page)) return undefined;
	return {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: page.navTitle,
		description: page.metaDescription,
		provider: { '@type': 'Organization', name: 'Shipping Labs' },
	};
}

export function catalogFaqJsonLd(page: CatalogPage) {
	if (catalogDetailNoindex(page) || !page.faqs?.length) return undefined;
	const faqs: CatalogFaq[] = page.faqs;
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map(faq => ({
			'@type': 'Question',
			name: faq.q,
			acceptedAnswer: { '@type': 'Answer', text: faq.a },
		})),
	};
}

export function catalogDetailJsonLd(page: CatalogPage): object | object[] | undefined {
	const service = catalogServiceJsonLd(page);
	const faq = catalogFaqJsonLd(page);
	if (service && faq) return [service, faq];
	return service ?? faq;
}