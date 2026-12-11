export function DesignDeliverablesSection({
	eyebrow,
	h2,
	items,
}: {
	eyebrow: string;
	h2: string;
	items: Array<{ title: string; detail: string }>;
}) {
	return (
		<section className="cxp-band-dark cxp-band-full cxp-design-deliverables-wrap">
			<div className="cxp-wrap">
				<p className="eyebrow">{eyebrow}</p>
				<h2 className="cxp-h2">{h2}</h2>
				<ul className="cxp-design-deliverables">
					{items.map(item => (
						<li key={item.title}>
							<strong>{item.title}</strong>
							<p>{item.detail}</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}