import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { Breadcrumb } from '@/components/catalog/breadcrumb';
import { DesignDeliverablesSection } from '@/components/catalog-experience/design/design-deliverables-section';
import { DesignHeroVisual } from '@/components/catalog-experience/design/design-hero-visual';
import { DesignOfferingsSection } from '@/components/catalog-experience/design/design-offerings-section';
import { DesignResearchSection } from '@/components/catalog-experience/design/design-research-section';
import { DesignStudioPanel } from '@/components/catalog-experience/design/design-studio-panel';
import { CatalogOutcomeCta } from '@/components/catalog-experience/sections/catalog-outcome-cta';
import { WebMobileStallsSection } from '@/components/catalog-experience/web-mobile/web-mobile-stalls-section';
import { getDesignPageData } from '@/data/catalog/flagships/design-flagship-data';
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
	const pageData = getDesignPageData(config.slug);

	const ctaBySlug: Record<string, string> = {
		'ui-ux-design': 'Scope your UI work',
		'product-design-prototyping': 'Plan your prototype',
		'customer-experience-design': 'Map your journey',
		'branding-logo-design': 'Start brand discovery',
	};
	const ctaLabel = ctaBySlug[config.slug] ?? 'Book a free call';

	return (
		<div className="catalog-xp catalog-xp--design">
			<section className="cxp-hero cxp-hero--immersive cxp-hero--design cxp-band-dark cxp-band-full">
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
							{ctaLabel} <ArrowUpRight size={18} />
						</BookCallButton>
						<a className="button secondary" href="#capabilities">
							See deliverables
						</a>
					</div>
				</div>
				{pageData ? (
					<div className="cxp-hero-design-visual">
						<DesignHeroVisual variant={pageData.heroVisual} />
					</div>
				) : null}
			</section>

			{pageData ? (
				<section className="cxp-band-dark cxp-band-full cxp-legacy-steps-band">
					<div className="cxp-wrap">
						<p className="eyebrow">HOW WE DELIVER</p>
						<ol className="cxp-legacy-hero-steps">
							{pageData.processSteps.map((s, i) => (
								<li key={s.index}>
									<span className="cxp-legacy-hero-steps-index">{s.index}</span>
									<span className="cxp-legacy-hero-steps-label">{s.label}</span>
									{i < pageData.processSteps.length - 1 ? (
										<span className="cxp-legacy-hero-steps-line" aria-hidden />
									) : null}
								</li>
							))}
						</ol>
					</div>
				</section>
			) : null}

			{pageData ? <DesignOfferingsSection slug={config.slug} data={pageData} /> : null}

			<DesignResearchSection
				slug={config.slug}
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

			<WebMobileStallsSection config={config} ctaLabel={ctaLabel} />

			{pageData ? (
				<CatalogOutcomeCta
					headline={pageData.outcome.headline}
					lede={pageData.outcome.lede}
					points={pageData.outcome.points}
					ctaLabel={ctaLabel}
				/>
			) : null}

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