import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';

export function WhereToNextSection({
	groups,
}: {
	groups: Array<{ goal: string; links: Array<{ to: string; label: string }> }>;
}) {
	return (
		<section className="cxp-band-dark cxp-wrap" id="where-next">
			<p className="eyebrow">WHERE TO NEXT</p>
			<h2 className="cxp-h2">Pick a goal — not a sitemap.</h2>
			<div className="cxp-goals">
				{groups.map(group => (
					<article key={group.goal}>
						<h3>{group.goal}</h3>
						<ul>
							{group.links.map(link => (
								<li key={link.to}>
									<Link to={link.to}>
										{link.label} <ArrowUpRight size={16} />
									</Link>
								</li>
							))}
						</ul>
					</article>
				))}
			</div>
		</section>
	);
}