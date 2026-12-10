import { data } from 'react-router';
import type { Route } from './+types/technologies.$slug';
import { seo } from '@/lib/seo';
import { catalogDetailJsonLd, catalogDetailNoindex } from '@/lib/catalog-seo';
import { socialImageSafe, technologyBySlug } from '@/data/catalog-routes';
import { DetailView } from '@/components/catalog/detail-view';

export function meta({ matches, location, loaderData: pageData }: Route.MetaArgs) {
	const page = pageData?.page;
	if (!page) return [{ title: 'Technology | Shipping Labs' }];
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
	const page = technologyBySlug[params.slug ?? ''];
	if (!page) throw data('Not Found', { status: 404 });
	return { page };
}

export default function TechnologyDetailPage({ loaderData }: Route.ComponentProps) {
	return <DetailView page={loaderData.page} parent={{ label: 'Technologies', to: '/technologies' }} />;
}
