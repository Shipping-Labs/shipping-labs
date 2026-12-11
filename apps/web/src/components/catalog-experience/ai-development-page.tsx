import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { Breadcrumb } from '@/components/catalog/breadcrumb';
// import { HeroProductScene } from '@/components/catalog-experience/sections/hero-product-scene';
import { HeroFluidBackdrop } from '@/components/catalog-experience/sections/hero-fluid-backdrop';
import { ProblemMockup } from '@/components/catalog-experience/sections/problem-mockups';
import { JourneyStory } from '@/components/catalog-experience/sections/journey-story';
import { ReadinessSection } from '@/components/catalog-experience/sections/readiness-section';
import { WhereToNextSection } from '@/components/catalog-experience/sections/where-to-next-section';
import { aiReadinessCopy, aiWhereNext } from '@/data/catalog/flagships/ai-development';
import { useCatalogChrome } from '@/components/catalog-experience/use-catalog-chrome';
import {
	aiDevelopmentHero,
	AI_AUTOMATION_STUDIO_SLUG,
	aiDevelopmentMeta,
	aiFaqs,
	aiProblems,
	type ProblemId,
} from '@/data/catalog/flagships/ai-development';
import '@/components/catalog-experience/catalog-xp.css';

export function AiDevelopmentExperience() {
	useCatalogChrome(AI_AUTOMATION_STUDIO_SLUG);
	const [problem, setProblem] = useState<ProblemId>(aiProblems[0].id);
	const active = aiProblems.find(p => p.id === problem) ?? aiProblems[0];

	return (
		<div className="catalog-xp">
			<section className="cxp-hero cxp-hero--immersive cxp-band-dark cxp-band-full">
				<HeroFluidBackdrop />
				<div className="cxp-hero-copy">
					<Breadcrumb
						items={[
							{ label: 'Home', to: '/' },
							{ label: 'Services', to: '/services' },
							{ label: aiDevelopmentMeta.navTitle },
						]}
					/>
					<p className="eyebrow">
						<span className="status-dot" />
						{aiDevelopmentHero.eyebrow}
					</p>
					<h1>{aiDevelopmentHero.h1}</h1>
					<p className="cxp-lede cxp-lede--on-dark">{aiDevelopmentHero.lede}</p>
					<p className="cxp-sub cxp-sub--on-dark">{aiDevelopmentHero.sub}</p>
					<div className="button-row">
						<BookCallButton>
							Book a free call <ArrowUpRight size={18} />
						</BookCallButton>
						<a className="button secondary" href="#problems">
							See what we&apos;d build
						</a>
					</div>
				</div>
				{/* Hero right artifact — pipeline / product scene (disabled)
				<HeroProductScene />
				*/}
			</section>

			<section className="cxp-band-dark cxp-wrap" id="problems">
				<p className="eyebrow">WHAT&apos;S SLOWING YOUR TEAM DOWN?</p>
				<h2 className="cxp-h2">Tap a problem. See what we would build.</h2>
				<div className="cxp-problems">
					<div className="cxp-problems-list" role="tablist" aria-label="Business problems">
						{aiProblems.map(p => (
							<button
								key={p.id}
								type="button"
								role="tab"
								aria-selected={problem === p.id}
								className={problem === p.id ? 'on' : undefined}
								onClick={() => setProblem(p.id)}
							>
								<strong>{p.title}</strong>
								<span>{p.summary}</span>
							</button>
						))}
					</div>
					<div className="cxp-problems-divider" aria-hidden />
					<div className="cxp-problems-panel" role="tabpanel">
						<ProblemMockup key={active.id} id={active.id} summary={active.summary} />
					</div>
				</div>
			</section>

			<JourneyStory />

			<ReadinessSection h2={aiReadinessCopy.h2} body={aiReadinessCopy.body} />

			<section className="cxp-band-light cxp-band-full" data-cxp-light-band id="faq">
				<div className="cxp-wrap cxp-faq">
					<div className="cxp-faq-intro">
						<h2 className="cxp-h2 cxp-h2--dark">Questions we hear</h2>
						<p>
							Still stuck?{' '}
							<Link to="/contact" className="cxp-link-strong">
								Ask us directly
							</Link>{' '}
							— a real person replies.
						</p>
					</div>
					<div className="cxp-faq-list">
						{aiFaqs.map(item => (
							<details key={item.q} className="cxp-faq-item">
								<summary>
									<span className="cxp-faq-q">{item.q}</span>
									<span className="cxp-faq-toggle" aria-hidden="true" />
								</summary>
								<div className="cxp-faq-answer">
									<p>{item.a}</p>
								</div>
							</details>
						))}
					</div>
				</div>
			</section>

			<WhereToNextSection groups={aiWhereNext} />

			<section className="cxp-final-cta cxp-band-dark">
				<h2>Ready when your data is — honest when it isn&apos;t.</h2>
				<p>Tell us the outcome. We will scope the smallest step that proves it.</p>
				<Link className="button primary" to="/contact">
					Book a consultation <ArrowUpRight size={18} />
				</Link>
			</section>
		</div>
	);
}