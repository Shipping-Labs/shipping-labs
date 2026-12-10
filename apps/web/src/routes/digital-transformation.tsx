import type { Route } from './+types/digital-transformation';
import { seo } from '@/lib/seo';
import { digitalTransformation, socialImageSafe } from '@/data/catalog-routes';
import { CatalogIndexPage } from '@/components/catalog/index-page';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Digital Transformation | Shipping Labs',
			description:
				'Move off paper, spreadsheets and disconnected tools in stages — with a written scope, software that fits your industry, and a team that stays through launch.',
			image: socialImageSafe,
		},
	);
}

export default function DigitalTransformationIndexPage() {
	return (
		<CatalogIndexPage
			label="DIGITAL TRANSFORMATION"
			title="Digital transformation, shaped for your industry."
			description="Start with one usable slice — not a multi-year programme sold as a slogan — then plan the next system with a written scope."
			groups={[
				{
					label: 'Industry-shaped programmes',
					items: digitalTransformation.map(item => ({
						title: item.navTitle,
						path: item.path,
						angle: item.angle,
					})),
				},
			]}
		/>
	);
}
