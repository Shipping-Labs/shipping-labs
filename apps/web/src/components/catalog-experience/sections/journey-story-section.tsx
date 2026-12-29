import { useEffect, useRef, type ReactNode } from 'react';
import type { ServiceJourneyStep } from '@/data/catalog/flagships/service-experience-types';
import { CatalogDeliveryBento } from '@/components/catalog-experience/sections/delivery-bento';
import { JourneyThumb } from '@/components/catalog-experience/sections/journey-visual';
import type { StudioBentoItem } from '@/data/studio-bento';
import type { BentoSceneVariant } from '@/components/studio-bento/delivery-bento-scenes';

export function JourneyStorySection({
	eyebrow,
	h2,
	lede,
	steps,
	deliveryBento,
	bentoScene,
	art,
}: {
	eyebrow: string;
	h2: ReactNode;
	lede: string;
	steps: ServiceJourneyStep[];
	deliveryBento: StudioBentoItem[];
	bentoScene?: BentoSceneVariant;
	art?: (string | undefined)[];
}) {
	const rootRef = useRef<HTMLElement>(null);
	const lineFillRef = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		const root = rootRef.current;
		const fill = lineFillRef.current;
		if (!root || !fill) return;

		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const markAllIn = () => {
			root.querySelectorAll('.cxp-tl-item').forEach(el => el.classList.add('is-in'));
			fill.style.transform = 'scaleY(1)';
		};

		if (reduced) {
			markAllIn();
			return;
		}

		let revert: (() => void) | undefined;

		void (async () => {
			const gsap = (await import('gsap')).default;
			const { ScrollTrigger } = await import('gsap/ScrollTrigger');
			gsap.registerPlugin(ScrollTrigger);

			const ctx = gsap.context(() => {
				const list = root.querySelector('.cxp-tl-list');
				if (!list) return;

				gsap.fromTo(
					fill,
					{ scaleY: 0 },
					{
						scaleY: 1,
						ease: 'none',
						scrollTrigger: {
							trigger: list,
							start: 'top 72%',
							end: 'bottom 58%',
							scrub: 0.35,
						},
					},
				);

				root.querySelectorAll<HTMLElement>('.cxp-tl-item').forEach(node => {
					ScrollTrigger.create({
						trigger: node,
						start: 'center 70%',
						once: true,
						onEnter: () => node.classList.add('is-in'),
					});
				});
			}, root);

			revert = () => ctx.revert();
		})();

		return () => revert?.();
	}, []);

	return (
		<>
			<section className="cxp-band-dark cxp-journey" ref={rootRef} id="from-idea-to-live">
				<div className="cxp-wrap cxp-journey-inner">
					<header className="cxp-journey-head">
						<p className="eyebrow">{eyebrow}</p>
						<h2 className="cxp-h2">{h2}</h2>
						<p className="cxp-lede cxp-lede--on-dark cxp-journey-lede">{lede}</p>
					</header>

					<div className="cxp-tl">
						<div className="cxp-tl-track" aria-hidden>
							<span className="cxp-tl-line" />
							<span className="cxp-tl-fill" ref={lineFillRef} />
						</div>
						<ol className="cxp-tl-list">
							{steps.map((step, i) => {
								const side = i % 2 === 0 ? 'left' : 'right';
								return (
									<li
										key={step.title}
										className={`cxp-tl-item is-${side}`}
										style={{ transitionDelay: `${i * 40}ms` }}
									>
										<div className="cxp-tl-card">
											<div className="cxp-tl-thumb">
												<JourneyThumb
													index={i}
													variant="default"
													artSrc={art?.[i]}
													imgClassName="cxp-tl-thumb-img"
												/>
											</div>
											<div className="cxp-tl-copy">
												<p className="cxp-tl-kicker">Step {String(i + 1).padStart(2, '0')}</p>
												<h3>{step.title}</h3>
												<p className="cxp-tl-summary">{step.summary}</p>
											</div>
										</div>
										<div className="cxp-tl-node" aria-hidden>
											<span />
										</div>
									</li>
								);
							})}
						</ol>
					</div>
				</div>
			</section>

			<CatalogDeliveryBento items={deliveryBento} sceneVariant={bentoScene} />
		</>
	);
}