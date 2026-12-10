import { useEffect, useRef } from 'react';
import { aiJourneySteps } from '@/data/catalog/flagships/ai-development';
import { JourneyVisual } from '@/components/catalog-experience/sections/journey-visual';

export function JourneyStory() {
	const rootRef = useRef<HTMLElement>(null);
	const pinRef = useRef<HTMLDivElement>(null);
	const stepsRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const root = rootRef.current;
		const pin = pinRef.current;
		const steps = stepsRef.current;
		if (!root || !pin || !steps) return;

		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const mobile = window.matchMedia('(max-width: 900px)').matches;
		if (reduced || mobile) return;

		let revert: (() => void) | undefined;

		void (async () => {
			const gsap = (await import('gsap')).default;
			const { ScrollTrigger } = await import('gsap/ScrollTrigger');
			gsap.registerPlugin(ScrollTrigger);

			const ctx = gsap.context(() => {
				const cards = gsap.utils.toArray<HTMLElement>('.cxp-journey-card');
				gsap.set(cards, { opacity: 0.35, scale: 0.98 });
				gsap.set(cards[0], { opacity: 1, scale: 1 });

				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: root,
						start: 'top top',
						end: () => `+=${cards.length * 520}`,
						pin: pin,
						scrub: 0.6,
						anticipatePin: 1,
					},
				});

				cards.forEach((card, i) => {
					if (i === 0) return;
					tl.to(
						cards[i - 1],
						{ opacity: 0.35, scale: 0.98, duration: 0.4 },
						i * 0.25,
					).to(card, { opacity: 1, scale: 1, duration: 0.4 }, i * 0.25);
				});

				ScrollTrigger.create({
					trigger: root,
					start: 'top top',
					end: () => `+=${cards.length * 520}`,
					onUpdate: self => {
						const idx = Math.min(cards.length - 1, Math.floor(self.progress * cards.length));
						root.dataset.activeStep = String(idx);
					},
				});
			}, root);

			revert = () => ctx.revert();
		})();

		return () => {
			revert?.();
		};
	}, []);

	return (
		<section className="cxp-band-dark cxp-journey" ref={rootRef} id="from-idea-to-live" data-active-step="0">
			<div className="cxp-wrap cxp-journey-inner">
				<header className="cxp-journey-head">
					<p className="eyebrow">FROM IDEA TO LIVE</p>
					<h2>What you receive at each step.</h2>
					<p className="cxp-lede cxp-lede--on-dark">
						One story from brief to live feature to ongoing review — no duplicate process slides.
					</p>
				</header>
				<div className="cxp-journey-layout" ref={pinRef}>
					<div className="cxp-journey-visual">
						<JourneyVisual />
					</div>
					<div className="cxp-journey-steps" ref={stepsRef}>
						{aiJourneySteps.map((step, i) => (
							<article key={step.title} className="cxp-journey-card" data-step={i}>
								<span className="cxp-step-num">{String(i + 1).padStart(2, '0')}</span>
								<h3>{step.title}</h3>
								<p>{step.customerGets}</p>
							</article>
						))}
					</div>
				</div>
				<div className="cxp-journey-mobile">
					{aiJourneySteps.map((step, i) => (
						<article key={step.title} className="cxp-journey-card cxp-journey-card--mobile">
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