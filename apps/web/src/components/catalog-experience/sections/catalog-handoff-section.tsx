import type { LucideIcon } from 'lucide-react';
import { FileStack } from 'lucide-react';

export type HandoffPillar = { title: string; body: string };

type Props = {
	eyebrow?: string;
	headline: string;
	lede: string;
	pillars: readonly HandoffPillar[];
	icons?: readonly LucideIcon[];
	headingId?: string;
	visualFromLabel?: string;
	visualFromSub?: string;
	visualToLabel?: string;
	visualToSub?: string;
	connectorTag?: string;
};

export function CatalogHandoffSection({
	eyebrow = 'HANDOVER',
	headline,
	lede,
	pillars,
	icons = [],
	headingId = 'catalog-handoff-heading',
	visualFromLabel = 'What runs in production',
	visualFromSub = 'Your workflows, data, integrations',
	visualToLabel = 'What you operate next',
	visualToSub = 'Documented, testable, yours to extend',
	connectorTag = 'Assess · Build · Validate',
}: Props) {
	return (
		<section
			className="cxp-band-light cxp-band-full cxp-legacy-handoff"
			data-cxp-light-band
			aria-labelledby={headingId}
		>
			<div className="cxp-wrap cxp-legacy-handoff-inner">
				<div className="cxp-legacy-handoff-copy">
					<p className="eyebrow cxp-eyebrow--dark">{eyebrow}</p>
					<h2 className="cxp-h2 cxp-h2--dark" id={headingId}>
						{headline}
					</h2>
					<p className="cxp-legacy-handoff-lede">{lede}</p>
					<ul className="cxp-legacy-handoff-pillars">
						{pillars.map((item, i) => {
							const Icon = icons[i] ?? FileStack;
							return (
								<li key={item.title}>
									<span className="cxp-legacy-handoff-icon" aria-hidden>
										<Icon size={18} strokeWidth={1.5} />
									</span>
									<div>
										<strong>{item.title}</strong>
										<p>{item.body}</p>
									</div>
								</li>
							);
						})}
					</ul>
				</div>
				<div className="cxp-legacy-handoff-visual" aria-hidden>
					<div className="cxp-legacy-handoff-node cxp-legacy-handoff-node--from">
						<span className="cxp-legacy-handoff-node-label">{visualFromLabel}</span>
						<span className="cxp-legacy-handoff-node-sub">{visualFromSub}</span>
					</div>
					<div className="cxp-legacy-handoff-connector">
						<span className="cxp-legacy-handoff-connector-pulse" />
						<span className="cxp-legacy-handoff-connector-tag">{connectorTag}</span>
					</div>
					<div className="cxp-legacy-handoff-node cxp-legacy-handoff-node--to">
						<span className="cxp-legacy-handoff-node-label">{visualToLabel}</span>
						<span className="cxp-legacy-handoff-node-sub">{visualToSub}</span>
					</div>
				</div>
			</div>
		</section>
	);
}