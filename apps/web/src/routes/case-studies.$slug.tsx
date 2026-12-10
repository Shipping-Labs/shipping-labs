import { Link, data } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/case-studies.$slug';
import { seo } from '@/lib/seo';
import { catalogDetailNoindex } from '@/lib/catalog-seo';
import { caseStudyBySlug, socialImageSafe } from '@/data/catalog-routes';
import { Breadcrumb } from '@/components/catalog/breadcrumb';
import { RelatedLinks } from '@/components/catalog/related-links';
import { TrustBar } from '@/components/catalog/trust-bar';
import { ContactCallout } from '@/components/contact-callout';

export function meta({ matches, location, loaderData: pageData }: Route.MetaArgs) {
	const study = pageData?.study;
	if (!study) return [{ title: 'Case study | Shipping Labs' }];
	return seo(
		{ matches, location },
		{
			title: study.seoTitle,
			description: study.metaDescription,
			image: socialImageSafe,
			noindex: catalogDetailNoindex(study),
		},
	);
}

export function loader({ params }: Route.LoaderArgs) {
	const study = caseStudyBySlug[params.slug ?? ''];
	if (!study) throw data('Not Found', { status: 404 });
	return { study };
}

export default function CaseStudyDetailPage({ loaderData }: Route.ComponentProps) {
	const { study } = loaderData;
	return (
		<>
			<section className="page-intro catalog-intro">
				<span className="edge-label">SHIPPING LABS / CASE STUDIES</span>
				<Breadcrumb
					items={[
						{ label: 'Home', to: '/' },
						{ label: 'Case studies', to: '/case-studies' },
						{ label: study.navTitle },
					]}
				/>
				<p className="eyebrow">
					<span className="status-dot" />
					CASE STUDY
				</p>
				<h1>{study.h1}</h1>
				<p className="intro-description">{study.angle}</p>
				<div className="button-row">
					<Link className="button primary" to="/contact">
						Book a consultation <ArrowUpRight size={18} />
					</Link>
					<Link className="button secondary" to="/case-studies">
						All case studies
					</Link>
				</div>
			</section>

			<section className="section catalog-section">
				<div className="studio-grid">
					<div>
						<p className="eyebrow">THE WORK</p>
						<h2>What we built.</h2>
						<p className="section-copy">{study.summary}</p>
						<p className="section-copy">{study.outcome}</p>
						<p className="section-copy">{study.clientPlaceholder}</p>
					</div>
					<aside className="stat-card legal-card">
						<p className="micro-label">STACK</p>
						<div className="tag-list stack-tags">
							{study.tech.map(tag => (
								<span key={tag}>{tag.toUpperCase()}</span>
							))}
						</div>
					</aside>
				</div>
				<TrustBar />
			</section>

			<RelatedLinks
				links={study.internalLinks.map(href => ({
					to: href,
					label: href.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') ?? href,
				}))}
			/>
			<ContactCallout />
		</>
	);
}
