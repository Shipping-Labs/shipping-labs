import type { CatalogFaq } from '@/data/catalog';
import { FaqAccordion } from '@/components/faq/faq-accordion';

type Props = {
	items: CatalogFaq[];
	title?: string;
	/** Pass `light` when rendered inside a service page light band. */
	tone?: 'dark' | 'light';
};

export function FaqList({ items, title = 'Questions we hear often', tone = 'dark' }: Props) {
	return (
		<section className="section catalog-section">
			<div className="section-heading">
				<div>
					<p className="eyebrow">FAQ</p>
					<h2>{title}</h2>
				</div>
			</div>
			<FaqAccordion items={items} tone={tone} />
		</section>
	);
}