import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { Breadcrumb } from '@/components/catalog/breadcrumb';
import { HeroFluidBackdrop } from '@/components/catalog-experience/sections/hero-fluid-backdrop';
import { ChatbotProblemMockup } from '@/components/catalog-experience/sections/chatbot-problem-mockups';
import { GenericProblemPanel } from '@/components/catalog-experience/sections/generic-problem-panel';
import { MvpProblemMockup } from '@/components/catalog-experience/sections/mvp-problem-mockups';
import { CustomSoftwareProblemMockup } from '@/components/catalog-experience/sections/custom-software-problem-mockups';
import { JourneyStorySection } from '@/components/catalog-experience/sections/journey-story-section';
import { ReadinessSection } from '@/components/catalog-experience/sections/readiness-section';
import { useCatalogChrome } from '@/components/catalog-experience/use-catalog-chrome';
import type { ServiceExperienceConfig } from '@/data/catalog/flagships/service-experience-types';
import '@/components/catalog-experience/catalog-xp.css';
import { ServicePageFaqSection } from '@/components/faq/service-page-faq-section';

export function GenericServiceExperience({ config }: { config: ServiceExperienceConfig }) {
	useCatalogChrome(config.slug);
	const [problemId, setProblemId] = useState(config.problems[0]?.id ?? '');
	const active = config.problems.find(p => p.id === problemId) ?? config.problems[0];

	return (
		<div className="catalog-xp">
			<section className="cxp-hero cxp-hero--immersive cxp-band-dark cxp-band-full">
				<HeroFluidBackdrop />
				<div className="cxp-hero-copy">
					<Breadcrumb
						items={[
							{ label: 'Home', to: '/' },
							{ label: 'Services', to: '/services' },
							{ label: config.meta.navTitle },
						]}
					/>
					<p className="eyebrow">
						<span className="status-dot" />
						{config.hero.eyebrow}
					</p>
					<h1>{config.hero.h1}</h1>
					<p className="cxp-lede cxp-lede--on-dark">{config.hero.lede}</p>
					<p className="cxp-sub cxp-sub--on-dark">{config.hero.sub}</p>
					<div className="button-row">
						<BookCallButton>
							Book a free call <ArrowUpRight size={18} />
						</BookCallButton>
						<a className="button secondary" href="#problems">
							See what we&apos;d build
						</a>
					</div>
				</div>
			</section>

			<section className="cxp-band-dark cxp-wrap" id="problems">
				<p className="eyebrow">{config.problemsEyebrow}</p>
				<h2 className="cxp-h2">{config.problemsH2}</h2>
				<div className="cxp-problems">
					<div className="cxp-problems-list" role="tablist" aria-label="Business problems">
						{config.problems.map(p => (
							<button
								key={p.id}
								type="button"
								role="tab"
								aria-selected={problemId === p.id}
								className={problemId === p.id ? 'on' : undefined}
								onClick={() => setProblemId(p.id)}
							>
								<strong>{p.title}</strong>
								<span>{p.summary}</span>
							</button>
						))}
					</div>
					<div className="cxp-problems-divider" aria-hidden />
					<div className="cxp-problems-panel" role="tabpanel">
						{active ? (
							config.problemDemo === 'chatbot' ? (
								<ChatbotProblemMockup
									key={active.id}
									id={active.id}
									title={active.title}
									summary={active.summary}
								/>
							) : config.problemDemo === 'custom-software' ? (
								<CustomSoftwareProblemMockup
									key={active.id}
									id={active.id}
									title={active.title}
									summary={active.summary}
								/>
							) : config.problemDemo === 'mvp' ? (
								<MvpProblemMockup
									key={active.id}
									id={active.id}
									title={active.title}
									summary={active.summary}
								/>
							) : (
								<GenericProblemPanel
									key={active.id}
									title={active.title}
									summary={active.summary}
									detail={active.detail}
								/>
							)
						) : null}
					</div>
				</div>
			</section>

			<JourneyStorySection
				eyebrow={config.journey.eyebrow}
				h2={
					<>
						{config.journey.h2}{' '}
						<span className="cxp-h2-accent">end to end</span>.
					</>
				}
				lede={config.journey.lede}
				steps={config.journey.steps}
				deliveryBento={config.deliveryBento}
				bentoScene={config.bentoScene}
			/>

			<ReadinessSection h2={config.readiness.h2} body={config.readiness.body} />

			<ServicePageFaqSection items={config.faqs} />

			<section className="cxp-final-cta cxp-band-dark">
				<h2>{config.finalCta.h2}</h2>
				<p>{config.finalCta.p}</p>
				<BookCallButton className="button primary">
					Book a free call <ArrowUpRight size={18} />
				</BookCallButton>
			</section>
		</div>
	);
}