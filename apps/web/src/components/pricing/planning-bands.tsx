import { Link } from 'react-router';
import { BookCallInlineLink } from '@/components/calendly/book-call-inline-link';
import { planningBands } from '@/data/catalog';
import type { VisitorCurrency } from '@/lib/visitor-currency';

export function PlanningBands({
	preview = false,
	currency = 'USD',
}: {
	preview?: boolean;
	currency?: VisitorCurrency;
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
			<div className="section-heading">
				<div>
					<p className="eyebrow">{currency} PRICE RANGES · BIGGER BUILDS</p>
					<h2>
						Planning bands,
						<br />
						not a quote.
					</h2>
				</div>
				<p>
					Honest starting ranges. Your real price comes in a clear proposal after a free call.
				</p>
			</div>
			<div className="bands-grid">
				{planningBands.map((band, index) => (
					<article key={band.range} className="stat-card band-card">
						<span className="micro-label">BAND 0{index + 1}</span>
						<strong>{currency === 'INR' ? band.inr : band.range}</strong>
						<p>{band.label}</p>
					</article>
				))}
			</div>
			<p className="section-copy band-note">
				These ranges are planning aids, not fixed packages.{' '}
				<BookCallInlineLink>Book a free call</BookCallInlineLink>.
			</p>
		</section>
	);
}