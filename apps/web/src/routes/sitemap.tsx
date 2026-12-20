import { Link } from 'react-router';
import type { Route } from './+types/sitemap';
import { indexes } from '@/data/catalog';
import { visibleServiceClusters } from '@/data/mega-menu';
import { seo } from '@/lib/seo';
import { showArchivedCatalogInUI } from '@/lib/archived-catalog';
import { socialImage, liveFooterCompanyLinks, liveFooterLegalLinks } from '@/data/site';
import { PageIntro } from '@/components/page-intro';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Sitemap | Shipping Labs',
			description: 'Public pages on shipping-labs.in — services, company, and policies.',
			image: socialImage,
		},
	);
}

const publicCore = [
	{ to: '/', label: 'Home' },
	{ to: '/services', label: 'Services' },
	...liveFooterCompanyLinks.map(link => ({ to: link.to, label: link.label })),
	...liveFooterLegalLinks.map(link => ({ to: link.to, label: link.label })),
] as const;

function Group({ title, items }: { title: string; items: Array<{ to: string; label: string }> }) {
	return (
		<div className="index-group">
			<div className="section-heading section-heading--stack">
				<div>
					<p className="eyebrow">{title.toUpperCase()}</p>
					<h2>{title}</h2>
				</div>
			</div>
			<div className="sitemap-columns">
				{items.map(item => (
					<Link key={item.to} to={item.to}>
						{item.label}
					</Link>
				))}
			</div>
		</div>
	);
}

export default function HumanSitemapPage() {
	const showArchived = showArchivedCatalogInUI();
	const serviceClusters = showArchived ? indexes.serviceClusters : visibleServiceClusters();

	return (
		<>
			<PageIntro
				label="SITEMAP"
				title="Sitemap."
				description="Pages we surface on the live site. The XML sitemap at /sitemap.xml is for search engines."
			/>
			<section className="section catalog-section">
				<Group title="Company" items={[...publicCore]} />
				{serviceClusters.map(cluster => (
					<Group
						key={cluster.label}
						title={`Services · ${cluster.label}`}
						items={cluster.items.map(item => ({ to: item.path, label: item.title }))}
					/>
				))}
				{showArchived ? (
					<p className="section-copy">
						Archived catalog hubs (hire, solutions, calculators, and more) are listed only in staging
						builds.
					</p>
				) : null}
			</section>
		</>
	);
}