import type { ReactNode } from 'react';
import { Link } from 'react-router';
import type { CatalogFaq } from '@/data/catalog';
import { FaqAccordion } from '@/components/faq/faq-accordion';

type Props = {
	items: CatalogFaq[];
	title?: string;
	intro?: ReactNode;
};

const defaultIntro = (
	<p>
		Still stuck?{' '}
		<Link to="/contact" className="cxp-link-strong">
			Ask us directly
		</Link>{' '}
		— a real person replies.
	</p>
);

/** FAQ band on service catalog experiences (light background). */
export function ServicePageFaqSection({
	items,
	title = 'Questions we hear',
	intro = defaultIntro,
}: Props) {
	return (
		<section className="cxp-band-light cxp-band-full" data-cxp-light-band id="faq">
			<div className="cxp-wrap cxp-faq">
				<div className="cxp-faq-intro">
					<h2 className="cxp-h2 cxp-h2--dark">{title}</h2>
					{intro}
				</div>
				<FaqAccordion items={items} tone="light" />
			</div>
		</section>
	);
}