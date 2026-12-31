import servicesJson from './services.json';
import { FLAGSHIP_EXTRA_SERVICES } from '@/data/catalog/flagship-extra-services';
import industriesJson from './industries.json';
import solutionsJson from './solutions.json';
import digitalTransformationJson from './digital-transformation.json';
import hireJson from './hire.json';
import technologiesJson from './technologies.json';
import caseStudiesJson from './case-studies.json';
import indexesJson from './indexes.json';
import { isArchivedCatalogPath, showArchivedCatalogInUI } from '@/lib/archived-catalog';
import { archivedServicePaths, showArchivedServiceClustersInUI } from '@/lib/archived-service-clusters';

export type CatalogFaq = { q: string; a: string };
export type CatalogBenefit = { title: string; body: string };
export type CatalogStep = { title: string; body: string };

export type CatalogContentSubsection = {
	heading: string;
	paragraphs: string[];
	items: string[];
};

export type CatalogContentSection = {
	id: string;
	heading: string;
	kind: string;
	paragraphs: string[];
	items: string[];
	subsections: CatalogContentSubsection[];
};

export type CatalogPage = {
	path: string;
	slug: string;
	kind: string;
	navTitle: string;
	h1: string;
	angle: string;
	cover?: string;
	coverItems?: string[];
	faqsTheme?: string;
	seoTitle: string;
	metaDescription: string;
	internalLinks?: string[];
	exampleBuilds?: string;
	definition?: string;
	benefits?: CatalogBenefit[];
	process?: CatalogStep[];
	useCases?: string[];
	deliverables?: string[];
	stack?: string[];
	faqs?: CatalogFaq[];
	cluster?: string;
	clusterAnchor?: string;
	overview?: string;
	contentSource?: string;
	/** When set, detail route uses a bespoke experience instead of DetailView. */
	experienceId?: string;
	contentSections?: CatalogContentSection[];
	extra?: Record<string, string>;
};

export type CaseStudy = {
	path: string;
	slug: string;
	kind: string;
	navTitle: string;
	h1: string;
	angle: string;
	seoTitle: string;
	metaDescription: string;
	summary: string;
	tech: string[];
	outcome: string;
	clientPlaceholder: string;
	internalLinks: string[];
	contentSource?: string;
};

const mergedServices = [...servicesJson, ...FLAGSHIP_EXTRA_SERVICES] as CatalogPage[];

export const services = mergedServices;
export const industries = industriesJson as CatalogPage[];
export const solutions = solutionsJson as CatalogPage[];
export const digitalTransformation = digitalTransformationJson as CatalogPage[];
export const hire = hireJson as CatalogPage[];
export const technologies = technologiesJson as CatalogPage[];
export const caseStudies = caseStudiesJson as CaseStudy[];
export type CatalogIndexGroup = {
	label: string;
	anchor: string;
	items: Array<{ title: string; path: string; angle: string }>;
};

export const indexes = indexesJson as {
	serviceClusters: CatalogIndexGroup[];
	industryClusters: CatalogIndexGroup[];
	counts: Record<string, number>;
};

export function liveServicePaths(): Set<string> {
	const paths = new Set(indexes.serviceClusters.flatMap(c => c.items.map(i => i.path)));
	if (!showArchivedServiceClustersInUI()) {
		for (const path of archivedServicePaths()) {
			paths.delete(path);
		}
	}
	return paths;
}

export function liveIndustryPaths(): Set<string> {
	return new Set(indexes.industryClusters.flatMap(c => c.items.map(i => i.path)));
}

function isLiveCatalogPage(page: CatalogPage): boolean {
	if (page.kind === 'service') return liveServicePaths().has(page.path);
	if (page.kind === 'industry') return liveIndustryPaths().has(page.path);
	return true;
}

const bySlug = <T extends { slug: string }>(items: T[]) =>
	Object.fromEntries(items.map(item => [item.slug, item])) as Record<string, T>;

export const serviceBySlug = bySlug(mergedServices);
export const industryBySlug = bySlug(industries);
export const solutionBySlug = bySlug(solutions);
export const digitalTransformationBySlug = bySlug(digitalTransformation);
export const hireBySlug = bySlug(hire);
export const technologyBySlug = bySlug(technologies);
export const caseStudyBySlug = bySlug(caseStudies);

/** Catalog detail paths safe for XML sitemap (live nav + original copy only). */
export function indexableCatalogDetailPaths(): string[] {
	const indexable = (pages: CatalogPage[]) =>
		pages
			.filter(p => p.contentSource !== 'nexzem-import' && isLiveCatalogPage(p))
			.map(p => p.path);
	const cases = caseStudies
		.filter(p => p.contentSource !== 'nexzem-import')
		.map(p => p.path);
	const paths = [
		...indexable(services),
		...indexable(industries),
		...indexable(solutions),
		...indexable(digitalTransformation),
		...indexable(hire),
		...indexable(technologies),
		...cases,
	];
	if (showArchivedCatalogInUI() && showArchivedServiceClustersInUI()) return paths;
	return paths.filter(path => {
		if (!showArchivedCatalogInUI() && isArchivedCatalogPath(path)) return false;
		if (!showArchivedServiceClustersInUI() && archivedServicePaths().has(path)) return false;
		return true;
	});
}

export function allCatalogPaths(): string[] {
	return [
		...services.map(p => p.path),
		...industries.map(p => p.path),
		...solutions.map(p => p.path),
		...digitalTransformation.map(p => p.path),
		...hire.map(p => p.path),
		...technologies.map(p => p.path),
		...caseStudies.map(p => p.path),
		'/industries',
		'/solutions',
		'/hire-developers',
		'/technologies',
		'/digital-transformation',
		'/case-studies',
		'/faq',
		'/privacy-policy',
		'/terms-and-conditions',
		'/sitemap',
		'/calculators',
		'/app-cost-calculator',
		'/calculators/mvp-timeline-estimator',
		'/calculators/ai-roi-calculator',
		'/calculators/cloud-cost-savings-calculator',
		'/calculators/dev-team-cost-calculator',
		'/free-website-audit',
		'/about',
		'/careers',
		'/portfolio',
		'/privacy',
		'/terms',
	];
}

export const trustPromises = [
	'Direct access to your project team',
	'Prototype in 1 week, MVP in 2–3',
	'Fits the tools you already use',
	'Support and growth after launch',
];

/**
 * Price ranges. Visitors in India see `inr`; everyone else sees `range` (USD).
 * Edit both columns together when prices change.
 */
export const planningBands = [
	{ range: '$2k–$6k', inr: '₹1.5L–₹5L', label: 'A focused first version: a chatbot with workflows, a website or a small internal tool' },
	{ range: '$8k–$20k', inr: '₹7L–₹17L', label: 'A broader product: a web app or MVP, or an app with its own backend' },
	{ range: '$30k–$50k', inr: '₹25L–₹40L', label: 'More than one surface: web, mobile and admin, or an ERP/CRM build' },
	{ range: '$50k+', inr: '₹40L+', label: 'A phased platform, priced one phase at a time' },
];
