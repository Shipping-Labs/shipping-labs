import { useState } from 'react';
import type { WebMobilePageData } from '@/data/catalog/flagships/web-mobile-flagship-data';
import { WebMobileOfferingStage } from '@/components/catalog-experience/web-mobile/web-mobile-offering-stage';

export function WebMobileOfferingsSection({
	slug,
	data,
}: {
	slug: string;
	data: WebMobilePageData;
}) {
	const [activeId, setActiveId] = useState(data.offerings[0]?.id ?? '');
	const active = data.offerings.find(o => o.id === activeId) ?? data.offerings[0];

	return (
		<section className="cxp-band-dark cxp-wrap" id="capabilities">
			<p className="eyebrow">{data.offeringsEyebrow}</p>
			<h2 className="cxp-h2">{data.offeringsH2}</h2>
			<p className="cxp-lede cxp-lede--on-dark cxp-design-lede">{data.offeringsLede}</p>
			<div className="cxp-problems cxp-problems--numbered">
				<div className="cxp-offerings-list" role="tablist" aria-label="Service offerings">
					{data.offerings.map(o => {
						const on = activeId === o.id;
						return (
							<button
								key={o.id}
								type="button"
								role="tab"
								aria-selected={on}
								className={on ? 'cxp-offering-item on' : 'cxp-offering-item'}
								onClick={() => setActiveId(o.id)}
							>
								<span className="cxp-offering-index">{o.index}</span>
								<span className="cxp-offering-copy">
									<strong>{o.title}</strong>
									{on ? <span className="cxp-offering-detail">{o.detail}</span> : null}
								</span>
							</button>
						);
					})}
				</div>
				<div className="cxp-problems-divider" aria-hidden />
				<div className="cxp-problems-panel" role="tabpanel" key={active.id}>
					<div className="cxp-offering-panel">
						<WebMobileOfferingStage slug={slug} offeringId={active.id} />
					</div>
				</div>
			</div>
		</section>
	);
}