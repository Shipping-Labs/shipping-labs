import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { Breadcrumb } from '@/components/catalog/breadcrumb';
import { DesignDeliverablesSection } from '@/components/catalog-experience/design/design-deliverables-section';
import { DesignResearchSection } from '@/components/catalog-experience/design/design-research-section';
import { DesignStudioPanel } from '@/components/catalog-experience/design/design-studio-panel';
import { HeroFluidBackdrop } from '@/components/catalog-experience/sections/hero-fluid-backdrop';
import { JourneyStorySection } from '@/components/catalog-experience/sections/journey-story-section';
import { ReadinessSection } from '@/components/catalog-experience/sections/readiness-section';
import { WhereToNextSection } from '@/components/catalog-experience/sections/where-to-next-section';
import { useCatalogChrome } from '@/components/catalog-experience/use-catalog-chrome';
import type { DesignExperienceData } from '@/data/catalog/flagships/design-experience-data';
import type { ServiceExperienceConfig } from '@/data/catalog/flagships/service-experience-types';
import '@/components/catalog-experience/catalog-xp.css';

export function DesignServiceExperience({
	config,
	design,
}: {
	config: ServiceExperienceConfig;
	design: DesignExperienceData;
}) {
	useCatalogChrome(config.slug);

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
					<p className="cxp-sub cxp-sub--on-dark">{design.heroSub}</p>
					<div className="button-row">
						<BookCallButton>
							Book a free call <ArrowUpRight size={18} />
						</BookCallButton>
						<a className="button secondary" href="#research">
							See how we work
						</a>
					</div>
				</div>
			</section>

			<DesignResearchSection
				eyebrow={design.researchEyebrow}
				h2={design.researchH2}
				lede={design.researchLede}
				tabs={design.researchTabs}
			/>

			<DesignDeliverablesSection
				eyebrow={design.deliverablesEyebrow}
				h2={design.deliverablesH2}
				items={design.deliverables}
			/>

			<section className="cxp-band-dark cxp-wrap" id="studio">
				<p className="eyebrow">{design.studioEyebrow}</p>
				<h2 className="cxp-h2">{design.studioH2}</h2>
				<DesignStudioPanel slug={config.slug} lede={design.studioLede} />
			</section>

			<JourneyStorySection
				eyebrow="FROM BRIEF TO HANDOFF"
				h2={
					<>
						How we deliver <span className="cxp-h2-accent">design work</span>
					</>
				}
				lede="Research, decisions, artifacts, and build support—each step ends in something your team can use."
				steps={design.journeySteps}
				deliveryBento={design.deliveryBento}
			/>

			<ReadinessSection h2={config.readiness.h2} body={config.readiness.body} />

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
						{config.faqs.map(item => (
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

			<WhereToNextSection groups={config.whereNext} />

			<section className="cxp-final-cta cxp-band-dark">
				<h2>{config.finalCta.h2}</h2>
				<p>{config.finalCta.p}</p>
				<Link className="button primary" to="/contact">
					Book a consultation <ArrowUpRight size={18} />
				</Link>
			</section>
		</div>
	);
}