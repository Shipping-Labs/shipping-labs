import { Link } from 'react-router';
import type { Route } from './+types/archive.v1';
import { PageIntro } from '@/components/page-intro';
import {
	caseStudies,
	digitalTransformation,
	hire,
	industries,
	services,
	solutions,
	technologies,
} from '@/data/catalog';
import { archivedCatalogHubs, archivedMegaMenus, megaMenuGroups } from '@/data/mega-menu';

export function meta(_args: Route.MetaArgs) {
	return [
		{ title: 'Archive — menus & pages | Shipping Labs' },
		{
			name: 'description',
			content:
				'Hire, solutions, tools and other Shipping Labs pages kept online but out of the main menu. Services, industries and technologies stay in the header.',
		},
		{ name: 'robots', content: 'noindex, follow' },
	];
}

function pathsOf(items: Array<{ path: string }>) {
	return items.map(item => item.path);
}

export default function ArchiveV1() {
	const liveSections = [
		{ title: 'Services (live nav)', paths: pathsOf(services), hub: '/services' },
		{ title: 'Industries (live nav)', paths: pathsOf(industries), hub: '/industries' },
		{ title: 'Technologies (live nav)', paths: pathsOf(technologies), hub: '/technologies' },
	];

	const archivedSections = [
		{ title: 'Hire developers', paths: pathsOf(hire), hub: '/hire-developers' },
		{ title: 'Solutions', paths: pathsOf(solutions), hub: '/solutions' },
		{ title: 'Digital transformation', paths: pathsOf(digitalTransformation), hub: '/digital-transformation' },
		{ title: 'Case studies', paths: pathsOf(caseStudies), hub: '/case-studies' },
	];

	return (
		<>
			<PageIntro
				label="Archive"
				title="Menus and pages outside the header"
				description="The site menu is Services, Industries, and Technologies (plus Pricing). Everything below is still published at the same URLs — open it here when you scale or relaunch sections."
			/>

			<section className="section catalog-section">
				<div className="index-group">
					<span className="micro-label">LIVE IN HEADER</span>
					<div className="cluster-jump">
						<Link to="/services">Services</Link>
						<Link to="/industries">Industries</Link>
						<Link to="/technologies">Technologies</Link>
						<Link to="/pricing">Pricing</Link>
					</div>
				</div>

				<div className="index-group">
					<span className="micro-label">ARCHIVED MENU HUBS</span>
					<div className="related-grid">
						{archivedCatalogHubs.map(hub => (
							<Link key={hub.to} className="related-card" to={hub.to}>
								<span className="micro-label">HUB</span>
								<strong>{hub.label}</strong>
								<p>{hub.note}</p>
							</Link>
						))}
					</div>
				</div>

				{archivedMegaMenus.map(menu => (
					<div key={menu.id} className="index-group">
						<span className="micro-label">{`ARCHIVED NAV — ${menu.label.toUpperCase()}`}</span>
						<p className="intro-description" style={{ marginBottom: 16 }}>
							<Link to={menu.to}>Open {menu.label.toLowerCase()} index</Link>
						</p>
						<div className="sitemap-columns">
							{megaMenuGroups(menu).flatMap(group =>
								group.links.map(link => (
									<Link key={link.to} to={link.to}>
										{link.label}
									</Link>
								)),
							)}
						</div>
					</div>
				))}

				{liveSections.map(section => (
					<div key={section.title} className="index-group">
						<span className="micro-label">{section.title.toUpperCase()}</span>
						<p className="pricing-note">
							<Link to={section.hub}>Index</Link> · {section.paths.length} pages (also in header mega-menu)
						</p>
					</div>
				))}

				{archivedSections.map(section => (
					<div key={section.title} className="index-group">
						<span className="micro-label">{section.title.toUpperCase()}</span>
						<p className="pricing-note">
							<Link to={section.hub}>Index</Link>
						</p>
						<div className="sitemap-columns">
							{[...new Set(section.paths)].sort().map(path => (
								<Link key={path} to={path}>
									{path}
								</Link>
							))}
						</div>
					</div>
				))}

				<div className="index-group">
					<span className="micro-label">SITE PAGES</span>
					<div className="sitemap-columns">
						{[
							'/about',
							'/contact',
							'/faq',
							'/how-it-works',
							'/calculators',
							'/app-cost-calculator',
							'/free-website-audit',
							'/careers',
							'/portfolio',
							'/sitemap',
						].map(path => (
							<Link key={path} to={path}>
								{path}
							</Link>
						))}
					</div>
				</div>
			</section>
		</>
	);
}