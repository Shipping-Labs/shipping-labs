export type FaqAccordionItem = { q: string; a: string };

type Props = {
	items: FaqAccordionItem[];
	/** Dark matches site pages; light matches service FAQ bands. */
	tone?: 'dark' | 'light';
};

/** Shared accordion: question row + animated +/- toggle + answer. */
export function FaqAccordion({ items, tone = 'dark' }: Props) {
	const listClass = tone === 'light' ? 'faq-accordion faq-accordion--light' : 'faq-accordion';

	return (
		<div className={listClass}>
			{items.map(item => (
				<details key={item.q} className="faq-accordion-item">
					<summary>
						<span className="faq-accordion-q">{item.q}</span>
						<span className="faq-accordion-toggle" aria-hidden="true" />
					</summary>
					<div className="faq-accordion-answer">
						<p>{item.a}</p>
					</div>
				</details>
			))}
		</div>
	);
}