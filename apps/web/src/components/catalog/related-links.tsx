import { Link } from 'react-router';

export function RelatedLinks({
	links,
	title = 'Related pages',
}: {
	links: Array<{ label: string; to: string }>;
	title?: string;
}) {
	if (!links.length) return null;
	return (
		<section className="section catalog-section">
			<div className="section-heading">
				<div>
					<p className="eyebrow">NEXT</p>
					<h2>{title}</h2>
				</div>
			</div>
			<div className="related-grid">
				{links.map(link => (
					<Link key={link.to} className="related-card" to={link.to}>
						<span className="micro-label">OPEN</span>
						<strong>{link.label}</strong>
					</Link>
				))}
			</div>
		</section>
	);
}
