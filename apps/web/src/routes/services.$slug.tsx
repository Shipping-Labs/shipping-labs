import { data } from 'react-router';
import type { Route } from './+types/services.$slug';
import { seo } from '@/lib/seo';
import { CATALOG_ORIGINAL_SOURCE, catalogDetailJsonLd, catalogDetailNoindex } from '@/lib/catalog-seo';
import { serviceBySlug, socialImageSafe } from '@/data/catalog-routes';
import { DetailView } from '@/components/catalog/detail-view';
import { AiDevelopmentExperience } from '@/components/catalog-experience/ai-development-page';
import { aiDevelopmentMeta } from '@/data/catalog/flagships/ai-development';

export function meta({ matches, location, loaderData: pageData }: Route.MetaArgs) {
	const page = pageData?.page;
	if (!page) return [{ title: 'Service | Shipping Labs' }];
	if (page.slug === 'ai-development') {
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
					faqs: m.faqs,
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

export function loader({ params }: Route.LoaderArgs) {
	const page = serviceBySlug[params.slug ?? ''];
	if (!page) throw data('Not Found', { status: 404 });
	return { page };
}

export default function ServiceDetailPage({ loaderData }: Route.ComponentProps) {
	const page = loaderData.page;
	if (page.slug === 'ai-development') {
		return <AiDevelopmentExperience />;
	}
	return <DetailView page={page} parent={{ label: 'Services', to: '/services' }} />;
}
