import { useEffect, useRef, useState } from 'react';
import { aiJourneySteps } from '@/data/catalog/flagships/ai-development';
import { JourneyVisual } from '@/components/catalog-experience/sections/journey-visual';

export function JourneyStory() {
	const rootRef = useRef<HTMLElement>(null);
	const pinRef = useRef<HTMLDivElement>(null);
	const [activeIndex, setActiveIndex] = useState(0);
	const [usePin, setUsePin] = useState(false);

	useEffect(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const mobile = window.matchMedia('(max-width: 900px)').matches;
		setUsePin(!reduced && !mobile);
	}, []);

	useEffect(() => {
		const root = rootRef.current;
		const pin = pinRef.current;
		if (!root || !pin || !usePin) return;

		let revert: (() => void) | undefined;

		void (async () => {
			const gsap = (await import('gsap')).default;
			const { ScrollTrigger } = await import('gsap/ScrollTrigger');
			gsap.registerPlugin(ScrollTrigger);

			const ctx = gsap.context(() => {
				const cards = gsap.utils.toArray<HTMLElement>('.cxp-journey-steps .cxp-journey-step');
				const count = cards.length;

				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: root,
						start: 'top 12%',
						end: () => `+=${count * 380}`,
						pin: pin,
						scrub: 0.55,
						anticipatePin: 1,
						onUpdate: self => {
							const idx = Math.min(count - 1, Math.floor(self.progress * count));
							setActiveIndex(idx);
							root.dataset.activeStep = String(idx);
						},
					},
				});

				cards.forEach((card, i) => {
					if (i === 0) {
						gsap.set(card, { opacity: 1 });
						return;
					}
					tl.fromTo(
						card,
						{ opacity: 0.45 },
						{ opacity: 1, duration: 0.35 },
						i * 0.2,
					).fromTo(
						cards[i - 1],
						{ opacity: 1 },
						{ opacity: 0.45, duration: 0.35 },
						i * 0.2,
					);
				});
			}, root);

			revert = () => ctx.revert();
		})();

		return () => revert?.();
	}, [usePin]);

	return (
		<section
			className="cxp-band-dark cxp-journey"
			ref={rootRef}
			id="from-idea-to-live"
			data-active-step={activeIndex}
			data-static-journey={usePin ? undefined : 'true'}
		>
			<div className="cxp-wrap cxp-journey-inner">
				<header className="cxp-journey-head">
					<p className="eyebrow">FROM IDEA TO LIVE</p>
					<h2 className="cxp-h2">What you receive at each step.</h2>
					<p className="cxp-lede cxp-lede--on-dark">
						One path from brief to live feature to ongoing review — scroll to walk through it on desktop.
					</p>
				</header>
				<div className="cxp-journey-pin" ref={pinRef}>
					<div className="cxp-journey-layout">
						<JourneyVisual activeIndex={activeIndex} />
						<div className="cxp-journey-steps">
							{aiJourneySteps.map((step, i) => (
								<article
									key={step.title}
									className={`cxp-journey-step${i === activeIndex ? ' is-active' : ''}`}
									data-step={i}
								>
									<span className="cxp-step-num">{String(i + 1).padStart(2, '0')}</span>
									<h3>{step.title}</h3>
									<p>{step.customerGets}</p>
								</article>
							))}
						</div>
					</div>
				</div>
				<div className="cxp-journey-mobile">
					{aiJourneySteps.map((step, i) => (
						<article key={step.title} className="cxp-journey-step cxp-journey-step--mobile is-active">
							<JourneyVisual activeIndex={i} />
							<span className="cxp-step-num">{String(i + 1).padStart(2, '0')}</span>
							<h3>{step.title}</h3>
							<p>{step.customerGets}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}