import { useState } from 'react';
import type { DesignResearchTab } from '@/data/catalog/flagships/design-experience-data';
import { DesignResearchViz } from '@/components/catalog-experience/design/design-research-viz';

export function DesignResearchSection({
	slug,
	eyebrow,
	h2,
	lede,
	tabs,
}: {
	slug: string;
	eyebrow: string;
	h2: string;
	lede: string;
	tabs: DesignResearchTab[];
}) {
	const [activeId, setActiveId] = useState(tabs[0]?.id ?? '');
	const active = tabs.find(t => t.id === activeId) ?? tabs[0];

	return (
		<section className="cxp-band-dark cxp-wrap" id="research">
			<p className="eyebrow">{eyebrow}</p>
			<h2 className="cxp-h2">{h2}</h2>
			<p className="cxp-lede cxp-lede--on-dark cxp-design-lede">{lede}</p>
			<div className="cxp-design-research">
				<div className="cxp-design-research-nav" role="tablist" aria-label="Research phases">
					{tabs.map(tab => (
						<button
							key={tab.id}
							type="button"
							role="tab"
							aria-selected={activeId === tab.id}
							className={activeId === tab.id ? 'on' : undefined}
							onClick={() => setActiveId(tab.id)}
						>
							{tab.title}
						</button>
					))}
				</div>
				{active ? (
					<div className="cxp-design-research-body" role="tabpanel">
						<div className="cxp-design-research-panel">
							<h3>{active.title}</h3>
							<p className="cxp-design-research-lede">{active.lede}</p>
							<ul className="cxp-design-research-activities">
								{active.activities.map(item => (
									<li key={item}>{item}</li>
								))}
							</ul>
							<p className="cxp-design-research-out">
								<span>Deliverable</span>
								{active.deliverable}
							</p>
						</div>
						<DesignResearchViz key={`${slug}-${active.id}`} slug={slug} tabId={active.id} />
					</div>
				) : null}
			</div>
		</section>
	);
}