import { Link } from 'react-router';
import { BookCallInlineLink } from '@/components/calendly/book-call-inline-link';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/calculators';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { ContactCallout } from '@/components/contact-callout';

const calculators = [
	{
		to: '/app-cost-calculator',
		title: 'App cost calculator',
		body: 'Map a product idea to a USD planning band and the main cost drivers.',
	},
	{
		to: '/calculators/mvp-timeline-estimator',
		title: 'MVP timeline estimator',
		body: 'A week-by-week view of discovery, design, build, QA and launch.',
	},
	{
		to: '/calculators/ai-roi-calculator',
		title: 'AI ROI calculator',
		body: 'Hours saved, build and run cost, and a cautious payback range.',
	},
	{
		to: '/calculators/cloud-cost-savings-calculator',
		title: 'Cloud cost savings',
		body: 'Sketch possible savings from rightsizing and environment hygiene.',
	},
	{
		to: '/calculators/dev-team-cost-calculator',
		title: 'Dev team cost',
		body: 'Compare in-house hiring categories with a Shipping Labs engagement.',
	},
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Project Calculators | Shipping Labs',
			description:
				'Estimate app cost, MVP timeline, team cost, AI payback and cloud savings. Results are planning bands, not quotes. A written scope comes next.',
			image: socialImage,
		},
	);
}

export default function CalculatorsIndexPage() {
	return (
		<>
			<PageIntro
				label="CALCULATORS"
				title="Calculators for scope, time and cost."
				description="Indicative tools so a founder can start with a range, then get a written estimate. Results are planning aids — not quotes."
			/>
			<section className="section catalog-section">
				<div className="related-grid">
					{calculators.map(item => (
						<Link key={item.to} className="related-card" to={item.to}>
							<span className="micro-label">TOOL</span>
							<strong>{item.title}</strong>
							<p>{item.body}</p>
						</Link>
					))}
					<Link className="related-card" to="/free-website-audit">
						<span className="micro-label">AUDIT</span>
						<strong>Free website audit</strong>
						<p>Paste a public URL for a surface check and plain-English next steps.</p>
					</Link>
				</div>
				<p className="section-copy" style={{ marginTop: 28 }}>
					Use the results to prepare a consultation. Third-party fees (hosting, stores, model APIs) are extra.
				</p>
				<BookCallInlineLink className="text-link">
					Book a free call <ArrowUpRight size={18} />
				</BookCallInlineLink>
			</section>
			<ContactCallout />
		</>
	);
}
