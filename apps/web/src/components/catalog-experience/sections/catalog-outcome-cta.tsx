import { Check } from 'lucide-react';
import { BookCallButton } from '@/components/calendly/book-call-button';

type Props = {
	eyebrow?: string;
	headline: string;
	lede: string;
	points: readonly string[];
	ctaLabel: string;
	headingId?: string;
};

export function CatalogOutcomeCta({
	eyebrow = 'OUTCOMES',
	headline,
	lede,
	points,
	ctaLabel,
	headingId = 'catalog-outcome-heading',
}: Props) {
	return (
		<section className="cxp-legacy-outcome-cta cxp-band-full" aria-labelledby={headingId}>
			<div className="cxp-wrap cxp-legacy-outcome-cta-inner">
				<div className="cxp-legacy-outcome-cta-copy">
					<p className="eyebrow">{eyebrow}</p>
					<h2 className="cxp-h2" id={headingId}>
						{headline}
					</h2>
					<p className="cxp-legacy-outcome-cta-lede">{lede}</p>
				</div>
				<div className="cxp-legacy-outcome-cta-action">
					<ul className="cxp-legacy-outcome-cta-points">
						{points.map(point => (
							<li key={point}>
								<Check size={18} strokeWidth={2} aria-hidden />
								<span>{point}</span>
							</li>
						))}
					</ul>
					<BookCallButton className="button primary cxp-legacy-outcome-cta-btn">{ctaLabel}</BookCallButton>
				</div>
			</div>
		</section>
	);
}