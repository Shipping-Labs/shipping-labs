import { Link } from 'react-router';
import { planningBands } from '@/data/catalog';
import { InquiryForm } from '@/components/contact/inquiry-form';
import { HOME_CONTACT_SECTION_ID } from '@/components/home/home-contact-link';

export function PlanningBands({
	preview = false,
	landing = false,
}: {
	preview?: boolean;
	landing?: boolean;
}) {
	if (preview && landing) {
		return (
			<section id={HOME_CONTACT_SECTION_ID} className="section pricing-section home-contact-band">
				<div className="section-heading section-heading--stack">
					<div>
						<p className="eyebrow">PLANNING & CONTACT</p>
						<h2>
							Share your project—
							<br />
							we’ll reply with next steps.
						</h2>
						<p className="home-contact-lede">
							USD planning bands below are orientation only. Pick one in the form if you have a sense of scale; a
							written scope replaces the band after we understand v1.
						</p>
					</div>
				</div>
				<ul className="home-band-chips" aria-label="Planning bands">
					{planningBands.map((band, index) => (
						<li key={band.range}>
							<span className="home-band-chips-index">0{index + 1}</span>
							<strong>{band.range}</strong>
							<span>{band.label}</span>
						</li>
					))}
				</ul>
				<InquiryForm embedded />
			</section>
		);
	}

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
				<Link to="/contact">Start an inquiry</Link>.
			</p>
		</section>
	);
}