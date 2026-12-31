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
import { aiReadinessCopy } from '@/data/catalog/flagships/ai-development';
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
import { ServicePageFaqSection } from '@/components/faq/service-page-faq-section';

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

			<ServicePageFaqSection items={aiFaqs} />

			<section className="cxp-final-cta cxp-band-dark">
				<h2>Pick one workflow. We will show you what it saves.</h2>
				<p>Tell us the job that eats your team&apos;s week. We will map the fastest way to automate it.</p>
				<BookCallButton className="button primary">
					Book a free call <ArrowUpRight size={18} />
				</BookCallButton>
			</section>
		</div>
	);
}