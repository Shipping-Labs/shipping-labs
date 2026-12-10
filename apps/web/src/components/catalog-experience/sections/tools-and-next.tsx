import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { aiToolGroups, aiWhereNext } from '@/data/catalog/flagships/ai-development';

export function ToolsByBenefit() {
	return (
		<section className="cxp-band-dark cxp-wrap" id="tools">
			<p className="eyebrow">TOOLS</p>
			<h2 className="cxp-h2">Grouped by what you need — not alphabet soup.</h2>
			<div className="cxp-tool-groups">
				{aiToolGroups.map(group => (
					<article key={group.benefit}>
						<h3>{group.benefit}</h3>
						<p className="cxp-tool-names">{group.tools.join(' · ')}</p>
					</article>
				))}
			</div>
		</section>
	);
}

export function WhereToNext() {
	return (
		<section className="cxp-band-dark cxp-wrap" id="where-next">
			<p className="eyebrow">WHERE TO NEXT</p>
			<h2 className="cxp-h2">Pick a goal — not a sitemap.</h2>
			<div className="cxp-goals">
				{aiWhereNext.map(group => (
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