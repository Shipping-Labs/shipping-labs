import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { Database, FileStack, Route, Check } from 'lucide-react';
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
import { WebMobileOfferingsSection } from '@/components/catalog-experience/web-mobile/web-mobile-offerings-section';
import { WebMobileStallsSection } from '@/components/catalog-experience/web-mobile/web-mobile-stalls-section';
import { WebMobileTypesGrid } from '@/components/catalog-experience/web-mobile/web-mobile-types-grid';
import { getWebMobilePageData } from '@/data/catalog/flagships/web-mobile-flagship-data';
import type { ServiceExperienceConfig } from '@/data/catalog/flagships/service-experience-types';

const HANDOFF_ICONS = [FileStack, Database, Route, Check] as const;

export function WebMobileServiceExperience({ config }: { config: ServiceExperienceConfig }) {
	useCatalogChrome(config.slug);
	const pageData = getWebMobilePageData(config.slug);
	if (!pageData) {
		return null;
	}

	const ctaLabel =
		config.slug === 'landing-pages'
			? 'Plan your next campaign page'
			: config.slug === 'mobile-app-development'
				? 'Scope your mobile release'
				: 'Book a free call';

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
							{ctaLabel} <ArrowUpRight size={18} />
						</BookCallButton>
						<a className="button secondary" href="#capabilities">
							Explore what we build <ArrowUpRight size={18} />
						</a>
					</div>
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

			<WebMobileOfferingsSection slug={config.slug} data={pageData} />
			<WebMobileTypesGrid slug={config.slug} data={pageData} />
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
				visualFromLabel="What you have today"
				visualFromSub="Stack, workflows, and data as they run now"
				visualToLabel="What you ship next"
				visualToSub="Owned, documented, ready for your team"
				connectorTag="Discover · Build · Launch"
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