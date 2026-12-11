import { Link } from 'react-router';
import { ArrowUpRight, BarChart3, FileStack, Route, Check } from 'lucide-react';
import '@/components/catalog-experience/catalog-xp.css';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { Breadcrumb } from '@/components/catalog/breadcrumb';
import { CatalogHandoffSection } from '@/components/catalog-experience/sections/catalog-handoff-section';
import { CatalogOutcomeCta } from '@/components/catalog-experience/sections/catalog-outcome-cta';
import { HeroFluidBackdrop } from '@/components/catalog-experience/sections/hero-fluid-backdrop';
import { JourneyStorySection } from '@/components/catalog-experience/sections/journey-story-section';
import { ReadinessSection } from '@/components/catalog-experience/sections/readiness-section';
import { WhereToNextSection } from '@/components/catalog-experience/sections/where-to-next-section';
import { useCatalogChrome } from '@/components/catalog-experience/use-catalog-chrome';
import { GrowthHeroOrbit } from '@/components/catalog-experience/digital-growth/growth-ui-primitives';
import { GrowthMetricsPulse } from '@/components/catalog-experience/digital-growth/growth-metrics-pulse';
import { GrowthOfferingsSection } from '@/components/catalog-experience/digital-growth/growth-offerings-section';
import { GrowthTypesGrid } from '@/components/catalog-experience/digital-growth/growth-types-grid';
import { WebMobileStallsSection } from '@/components/catalog-experience/web-mobile/web-mobile-stalls-section';
import { getDigitalGrowthPageData } from '@/data/catalog/flagships/digital-growth-flagship-data';
import type { ServiceExperienceConfig } from '@/data/catalog/flagships/service-experience-types';

const HANDOFF_ICONS = [FileStack, BarChart3, Route, Check] as const;

const CTA_BY_SLUG: Record<string, string> = {
	'digital-marketing': 'Audit your growth stack',
	'seo-services': 'Start with an SEO crawl',
	'social-media-marketing': 'Plan your social rhythm',
	'content-marketing': 'Map your content gaps',
};

export function DigitalGrowthServiceExperience({ config }: { config: ServiceExperienceConfig }) {
	useCatalogChrome(config.slug);
	const pageData = getDigitalGrowthPageData(config.slug);
	if (!pageData) return null;

	const ctaLabel = CTA_BY_SLUG[config.slug] ?? 'Book a free call';

	return (
		<div className="catalog-xp catalog-xp--growth">
			<section className="cxp-hero cxp-hero--immersive cxp-hero--growth cxp-band-dark cxp-band-full">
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
							{ctaLabel} <ArrowUpRight size={18} />
						</BookCallButton>
						<a className="button secondary" href="#capabilities">
							See how we run it <ArrowUpRight size={18} />
						</a>
					</div>
				</div>
				<div className="cxp-hero-growth-visual">
					<GrowthHeroOrbit variant={pageData.heroVisual} />
				</div>
			</section>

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

			<GrowthOfferingsSection slug={config.slug} data={pageData} />
			<GrowthMetricsPulse metrics={pageData.pulseMetrics} />
			<GrowthTypesGrid slug={config.slug} data={pageData} />
			<WebMobileStallsSection config={config} ctaLabel={ctaLabel} />

			<JourneyStorySection
				eyebrow={config.journey.eyebrow}
				h2={
					<>
						{config.journey.h2} <span className="cxp-h2-accent">end to end</span>.
					</>
				}
				lede={config.journey.lede}
				steps={config.journey.steps}
				deliveryBento={config.deliveryBento}
			/>

			<CatalogOutcomeCta
				headline={pageData.outcomeHeadline}
				lede={pageData.outcomeLede}
				points={pageData.outcomePoints}
				ctaLabel={ctaLabel}
				headingId={`${config.slug}-outcome`}
			/>

			<CatalogHandoffSection
				headline={pageData.handoffHeadline}
				lede={pageData.handoffLede}
				pillars={pageData.handoffPillars}
				icons={HANDOFF_ICONS}
				headingId={`${config.slug}-handoff`}
				visualFromLabel="Today"
				visualFromSub="Channels, tags, and content as they run now"
				visualToLabel="After engagement"
				visualToSub="Tracked, documented, owned by your team"
				connectorTag="Audit · Ship · Measure"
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