import { Link } from 'react-router';
import type { Route } from './+types/sitemap';
import { indexes } from '@/data/catalog';
import { visibleServiceClusters } from '@/data/mega-menu';
import { seo } from '@/lib/seo';
import { showArchivedCatalogInUI } from '@/lib/archived-catalog';
import { showArchivedServiceClustersInUI } from '@/lib/archived-service-clusters';
import { socialImage } from '@/data/site';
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
	{ to: '/about', label: 'About' },
	{ to: '/services', label: 'Services' },
	{ to: '/how-it-works', label: 'How a project works' },
	{ to: '/pricing', label: 'Pricing' },
	{ to: '/contact', label: 'Contact' },
	{ to: '/careers', label: 'Careers' },
	{ to: '/faq', label: 'FAQ' },
	{ to: '/privacy', label: 'Privacy' },
	{ to: '/terms', label: 'Terms' },
	{ to: '/refund-policy', label: 'Refund policy' },
] as const;

function Group({ title, items }: { title: string; items: Array<{ to: string; label: string }> }) {
	return (
		<div className="index-group">
			<div className="section-heading">
				<div>
					<p className="eyebrow">{title.toUpperCase()}</p>
					<h2>{title}</h2>
				</div>
				<p>{items.length}</p>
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
				{(() => {
					const notes: string[] = [];
					if (!showArchivedServiceClustersInUI()) {
						notes.push(
							'Design & experience and digital growth service pages are hidden on the live site until we bring them back.',
						);
					}
					if (showArchived) {
						notes.push(
							'Archived catalog hubs (hire, solutions, calculators, and more) are listed only in staging builds.',
						);
					}
					return notes.length ? <p className="section-copy">{notes.join(' ')}</p> : null;
				})()}
			</section>
		</>
	);
}