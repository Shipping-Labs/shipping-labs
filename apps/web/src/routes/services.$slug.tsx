import type { CatalogPage } from '@/data/catalog';
import { data, redirect } from 'react-router';
import type { Route } from './+types/services.$slug';
import { seo } from '@/lib/seo';
import { CATALOG_ORIGINAL_SOURCE, catalogDetailJsonLd, catalogDetailNoindex } from '@/lib/catalog-seo';
import { serviceBySlug, socialImageSafe } from '@/data/catalog-routes';
import { DetailView } from '@/components/catalog/detail-view';
import { AiDevelopmentExperience } from '@/components/catalog-experience/ai-development-page';
import { DesignServiceExperience } from '@/components/catalog-experience/design-service-experience';
import { ChatbotServiceExperience } from '@/components/catalog-experience/chatbot-service-experience';
import { LegacyModernizationExperience } from '@/components/catalog-experience/legacy/legacy-modernization-experience';
import { GenericServiceExperience } from '@/components/catalog-experience/generic-service-experience';
import { DigitalGrowthServiceExperience } from '@/components/catalog-experience/digital-growth/digital-growth-service-experience';
import { WebMobileServiceExperience } from '@/components/catalog-experience/web-mobile/web-mobile-service-experience';
import { DIGITAL_GROWTH_FLAGSHIP_SLUGS } from '@/data/catalog/flagships/digital-growth-flagship-data';
import { WEB_MOBILE_FLAGSHIP_SLUGS } from '@/data/catalog/flagships/web-mobile-flagship-data';
import {
	AI_AUTOMATION_STUDIO_SLUG,
	aiDevelopmentMeta,
	aiFaqs,
} from '@/data/catalog/flagships/ai-development';
import {
	getDesignExperienceData,
	getServiceExperience,
	hasCatalogServiceExperience,
} from '@/data/catalog/flagships/get-service-experience';
import { guardArchivedServiceRoute } from '@/lib/archived-service-clusters';

const LEGACY_AI_DEVELOPMENT_SLUG = 'ai-development';
const LEGACY_SOFTWARE_MODERNIZATION_SLUG = 'legacy-software-modernization';
const LEGACY_MODERNIZATION_SLUG = 'legacy-modernization';
const ARCHIVED_CUSTOM_WEB_SLUG = 'custom-web-development';

function isAiAutomationStudio(slug: string) {
	return slug === AI_AUTOMATION_STUDIO_SLUG;
}

export function meta({ matches, location, loaderData: pageData }: Route.MetaArgs) {
	const page = pageData?.page;
	const experience = pageData?.experience;
	if (!page) return [{ title: 'Service | Shipping Labs' }];
	if (isAiAutomationStudio(page.slug)) {
		const m = aiDevelopmentMeta;
		return seo(
			{ matches, location },
			{
				title: m.seoTitle,
				description: m.metaDescription,
				image: socialImageSafe,
				noindex: false,
				jsonLd: catalogDetailJsonLd({
					...page,
					navTitle: m.navTitle,
					seoTitle: m.seoTitle,
					metaDescription: m.metaDescription,
					faqs: aiFaqs,
					contentSource: CATALOG_ORIGINAL_SOURCE,
				}),
			},
		);
	}
	if (experience) {
		return seo(
			{ matches, location },
			{
				title: experience.meta.seoTitle,
				description: experience.meta.metaDescription,
				image: socialImageSafe,
				noindex: catalogDetailNoindex(page),
				jsonLd: catalogDetailJsonLd({
					...page,
					navTitle: experience.meta.navTitle,
					seoTitle: experience.meta.seoTitle,
					metaDescription: experience.meta.metaDescription,
					faqs: experience.faqs,
					contentSource: CATALOG_ORIGINAL_SOURCE,
				}),
			},
		);
	}
	return seo(
		{ matches, location },
		{
			title: page.seoTitle,
			description: page.metaDescription,
			image: socialImageSafe,
			noindex: catalogDetailNoindex(page),
			jsonLd: catalogDetailJsonLd(page),
		},
	);
}

export function loader({ params, request }: Route.LoaderArgs) {
	guardArchivedServiceRoute(request);
	const slug = params.slug ?? '';
	if (slug === LEGACY_AI_DEVELOPMENT_SLUG) {
		throw redirect(`/services/${AI_AUTOMATION_STUDIO_SLUG}`, 301);
	}
	if (slug === LEGACY_SOFTWARE_MODERNIZATION_SLUG) {
		throw redirect(`/services/${LEGACY_MODERNIZATION_SLUG}`, 301);
	}
	if (slug === ARCHIVED_CUSTOM_WEB_SLUG) {
		throw redirect('/services/web-application-development', 301);
	}
	const page = serviceBySlug[slug];
	if (!page) throw data('Not Found', { status: 404 });
	const experience =
		!isAiAutomationStudio(slug) && hasCatalogServiceExperience(slug)
			? getServiceExperience(page)
			: null;
	const designExperience =
		experience?.variant === 'design' ? getDesignExperienceData(slug) : null;
	// Bespoke experiences render their own copy: send only identity fields, so the
	// old imported catalog text is not shipped in the page data that search engines read.
	const usesExperience = Boolean(experience) || isAiAutomationStudio(slug);
	return { page: usesExperience ? slimCatalogPage(page) : page, experience, designExperience };
}

function slimCatalogPage(page: CatalogPage): CatalogPage {
	return {
		path: page.path,
		slug: page.slug,
		kind: page.kind,
		navTitle: page.navTitle,
		h1: '',
		angle: '',
		seoTitle: '',
		metaDescription: '',
		cluster: page.cluster,
		clusterAnchor: page.clusterAnchor,
		contentSource: page.contentSource,
	};
}

export default function ServiceDetailPage({ loaderData }: Route.ComponentProps) {
	const { page, experience, designExperience } = loaderData;
	if (isAiAutomationStudio(page.slug)) {
		return <AiDevelopmentExperience />;
	}
	if (experience?.variant === 'design' && designExperience) {
		return <DesignServiceExperience config={experience} design={designExperience} />;
	}
	if (experience?.slug === 'ai-chatbot-development') {
		return <ChatbotServiceExperience config={experience} />;
	}
	if (experience?.slug === 'legacy-modernization') {
		return <LegacyModernizationExperience config={experience} />;
	}
	if (experience && WEB_MOBILE_FLAGSHIP_SLUGS.has(experience.slug)) {
		return <WebMobileServiceExperience config={experience} />;
	}
	if (experience && DIGITAL_GROWTH_FLAGSHIP_SLUGS.has(experience.slug)) {
		return <DigitalGrowthServiceExperience config={experience} />;
	}
	if (experience) {
		return <GenericServiceExperience config={experience} />;
	}
	return <DetailView page={page} parent={{ label: 'Services', to: '/services' }} />;
}