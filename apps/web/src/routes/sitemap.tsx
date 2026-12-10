import { Link } from 'react-router';
import type { Route } from './+types/sitemap';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import {
	caseStudies,
	digitalTransformation,
	hire,
	indexes,
	industries,
	services,
	solutions,
	technologies,
} from '@/data/catalog';
import { PageIntro } from '@/components/page-intro';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Sitemap | Shipping Labs',
			description:
				'A complete list of Shipping Labs pages — services, industries, solutions, technologies, hire, work, pricing and company.',
			image: socialImage,
		},
	);
}

const core = [
	{ to: '/', label: 'Home' },
	{ to: '/about', label: 'About' },
	{ to: '/services', label: 'Services' },
	{ to: '/how-it-works', label: 'How a project works' },
	{ to: '/pricing', label: 'Pricing' },
	{ to: '/contact', label: 'Contact' },
	{ to: '/case-studies', label: 'Case studies' },
	{ to: '/careers', label: 'Careers' },
	{ to: '/faq', label: 'FAQ' },
	{ to: '/calculators', label: 'Calculators' },
	{ to: '/app-cost-calculator', label: 'App cost calculator' },
	{ to: '/free-website-audit', label: 'Free website audit' },
	{ to: '/industries', label: 'Industries' },
	{ to: '/solutions', label: 'Solutions' },
	{ to: '/hire-developers', label: 'Hire developers' },
	{ to: '/technologies', label: 'Technologies' },
	{ to: '/digital-transformation', label: 'Digital transformation' },
	{ to: '/privacy', label: 'Privacy' },
	{ to: '/terms', label: 'Terms' },
	{ to: '/refund-policy', label: 'Refund policy' },
];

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
	return (
		<>
			<PageIntro
				label="SITEMAP"
				title="Sitemap."
				description="A human-readable list of public pages. The XML sitemap at /sitemap.xml is for search engines."
			/>
			<section className="section catalog-section">
				<Group title="Company and tools" items={core} />
				{indexes.serviceClusters.map(cluster => (
					<Group
						key={cluster.label}
						title={`Services · ${cluster.label}`}
						items={cluster.items.map(item => ({ to: item.path, label: item.title }))}
					/>
				))}
				<Group
					title="Industries"
					items={industries.map(item => ({ to: item.path, label: item.navTitle }))}
				/>
				<Group
					title="Solutions"
					items={solutions.map(item => ({ to: item.path, label: item.navTitle }))}
				/>
				<Group
					title="Digital transformation"
					items={digitalTransformation.map(item => ({ to: item.path, label: item.navTitle }))}
				/>
				<Group title="Hire" items={hire.map(item => ({ to: item.path, label: item.navTitle }))} />
				<Group
					title="Technologies"
					items={technologies.map(item => ({ to: item.path, label: item.navTitle }))}
				/>
				<Group
					title="Case studies"
					items={caseStudies.map(item => ({ to: item.path, label: item.navTitle }))}
				/>
				{/* services count kept for sanity — unused var avoided */}
				<p className="section-copy">{services.length} service pages · no blog URLs.</p>
			</section>
		</>
	);
}
