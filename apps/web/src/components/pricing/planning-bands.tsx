import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { planningBands } from '@/data/catalog';

export function PlanningBands({ preview = false }: { preview?: boolean }) {
	if (preview) {
		return (
			<section className="section pricing-section">
				<span className="edge-label">03 / PROJECT PRICING</span>
				<div className="section-heading">
					<div>
						<p className="eyebrow">PRICING</p>
						<h2>
							Pricing depends
							<br />
							on the project.
						</h2>
					</div>
					<p>
						Scope, platforms, integrations and ongoing needs
						<br />
						all play a part in the cost.
					</p>
				</div>
				<div className="price-inquiry">
					<div>
						<span className="micro-label">PROJECT ESTIMATE</span>
						<h3>Discuss your requirements.</h3>
						<p>Share what you need and we can discuss an approach and estimate. Pricing details are available on request.</p>
					</div>
					<Link className="button secondary" to="/contact">
						Start a conversation <ArrowUpRight size={18} />
					</Link>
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
				These bands are planning aids, not fixed packages. A written scope replaces them.
			</p>
		</section>
	);
}