import type { CatalogFaq } from '@/data/catalog';

export function FaqList({ items, title = 'Questions we hear often' }: { items: CatalogFaq[]; title?: string }) {
	return (
		<section className="section catalog-section">
			<div className="section-heading">
				<div>
					<p className="eyebrow">FAQ</p>
					<h2>{title}</h2>
				</div>
			</div>
			<div className="faq-list">
				{items.map(item => (
					<details key={item.q} className="faq-item">
						<summary>{item.q}</summary>
						<p>{item.a}</p>
					</details>
				))}
			</div>
		</section>
	);
}
