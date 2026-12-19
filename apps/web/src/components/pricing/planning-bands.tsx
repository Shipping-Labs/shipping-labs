import { Link } from 'react-router';
import { BookCallInlineLink } from '@/components/calendly/book-call-inline-link';
import { planningBands } from '@/data/catalog';

export function PlanningBands({
	preview = false,
}: {
	preview?: boolean;
}) {
	if (preview) {
		return (
			<section className="section pricing-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">PRICING</p>
						<h2>
							Pricing depends
							<br />
							on the project.
						</h2>
					</div>
				</div>
			</section>
		);
	}

	return (
		<section className="section pricing-section">
			<span className="edge-label">PLANNING BANDS</span>
			<div className="section-heading">
				<div>
					<p className="eyebrow">USD PLANNING BANDS</p>
					<h2>
						Planning bands,
						<br />
						not a quote.
					</h2>
				</div>
				<p>
					Honest starting ranges in USD. The real price is the written scope after we understand the first version.
				</p>
			</div>
			<div className="bands-grid">
				{planningBands.map((band, index) => (
					<article key={band.range} className="stat-card band-card">
						<span className="micro-label">BAND 0{index + 1}</span>
						<strong>{band.range}</strong>
						<p>{band.label}</p>
					</article>
				))}
			</div>
			<p className="section-copy band-note">
				These bands are planning aids, not fixed packages. A written scope replaces them.{' '}
				<BookCallInlineLink>Book your slot</BookCallInlineLink>.
			</p>
		</section>
	);
}