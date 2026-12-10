import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/case-studies';
import { seo } from '@/lib/seo';
import { caseStudies, socialImageSafe } from '@/data/catalog-routes';
import { PageIntro } from '@/components/page-intro';
import { ContactCallout } from '@/components/contact-callout';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Case Studies | Shipping Labs',
			description:
				'See how Shipping Labs has built fintech, health and AI products — scoped first, shipped into a repository the client owns.',
			image: socialImageSafe,
		},
	);
}

export default function CaseStudiesIndexPage() {
	return (
		<>
			<PageIntro
				label="CASE STUDIES"
				title="Work we can talk about."
				description="Representative engagements. Client names, logos and quotes stay as placeholders until permission is confirmed. Outcomes listed here are only the ones already approved in our brief."
			/>
			<section className="section content-section">
				<div className="portfolio-list">
					{caseStudies.map((study, index) => (
						<article key={study.slug} className={`portfolio-item${index === 0 ? ' portfolio-item-featured' : ''}`}>
							<p className="micro-label">{study.navTitle.toUpperCase()}</p>
							<h2>{study.h1}</h2>
							<p>{study.summary}</p>
							<div className="tag-list">
								{study.tech.map(tag => (
									<span key={tag}>{tag.toUpperCase()}</span>
								))}
							</div>
							<p className="section-copy">{study.clientPlaceholder}</p>
							<Link className="text-link" to={study.path}>
								Read the case study <ArrowUpRight size={18} />
							</Link>
						</article>
					))}
				</div>
			</section>
			<ContactCallout />
		</>
	);
}
