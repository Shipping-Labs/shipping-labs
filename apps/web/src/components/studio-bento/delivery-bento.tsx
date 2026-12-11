import type { ReactNode } from 'react';
import type { StudioBentoItem } from '@/data/studio-bento';
import { DeliveryBentoScene, type BentoSceneVariant } from '@/components/studio-bento/delivery-bento-scenes';

export type DeliveryBentoProps = {
	items: StudioBentoItem[];
	sectionId?: string;
	titleId?: string;
	heading: ReactNode;
	lede?: string;
	trustLine?: string;
	shellClassName?: string;
	sceneVariant?: BentoSceneVariant;
};

export function DeliveryBento({
	items,
	sectionId = 'studio-bento',
	titleId = 'studio-bento-title',
	heading,
	lede,
	trustLine = 'Trusted by teams shipping AI in production—not slide-deck pilots.',
	shellClassName = '',
	sceneVariant = 'studio',
}: DeliveryBentoProps) {
	return (
		<section
			className={`cxp-delivery studio-bento-shell ${shellClassName}`.trim()}
			id={sectionId}
			aria-labelledby={titleId}
		>
			<div className="cxp-wrap cxp-delivery-inner">
				<header className="cxp-delivery-head">
					<div id={titleId}>{heading}</div>
					{lede ? <p className="cxp-delivery-lede cxp-lede cxp-lede--on-dark">{lede}</p> : null}
				</header>

				<div className="cxp-delivery-grid">
					{items.map(item => {
						const body = (
							<>
								<h3 className="cxp-delivery-title">{item.title}</h3>
								<p className="cxp-delivery-summary">{item.summary}</p>
								<span className="sr-only">{item.hoverSummary}</span>
							</>
						);

						const trust = item.wide ? (
							<div className="cxp-delivery-trust-block">
								<p className="cxp-delivery-trust">{trustLine}</p>
								<div className="cxp-delivery-logos" aria-hidden>
									<span>F</span>
									<span>H</span>
									<span>L</span>
									<span>O</span>
								</div>
							</div>
						) : null;

						const copy = (
							<div className="cxp-delivery-copy">
								<div className="cxp-delivery-copy-main">{body}</div>
								{trust}
							</div>
						);

						const art = (
							<div className="cxp-delivery-art">
								<DeliveryBentoScene id={item.id} variant={sceneVariant} />
							</div>
						);

						return (
							<article
								key={item.id}
								className={`cxp-delivery-card${item.wide ? ' cxp-delivery-card--wide' : ''}`}
								tabIndex={0}
							>
								{item.wide ? (
									<>
										{copy}
										{art}
									</>
								) : (
									<>
										{art}
										{copy}
									</>
								)}
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
}