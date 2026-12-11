import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { Breadcrumb } from '@/components/catalog/breadcrumb';
import { ChatbotBenefitsBand } from '@/components/catalog-experience/chatbot/chatbot-benefits-band';
import { ChatbotOfferingsSection } from '@/components/catalog-experience/chatbot/chatbot-offerings-section';
import { ChatbotTypesGrid } from '@/components/catalog-experience/chatbot/chatbot-types-grid';
import { HeroFluidBackdrop } from '@/components/catalog-experience/sections/hero-fluid-backdrop';
import { JourneyStorySection } from '@/components/catalog-experience/sections/journey-story-section';
import { ReadinessSection } from '@/components/catalog-experience/sections/readiness-section';
import { WhereToNextSection } from '@/components/catalog-experience/sections/where-to-next-section';
import { useCatalogChrome } from '@/components/catalog-experience/use-catalog-chrome';
import type { ServiceExperienceConfig } from '@/data/catalog/flagships/service-experience-types';
import '@/components/catalog-experience/catalog-xp.css';

export function ChatbotServiceExperience({ config }: { config: ServiceExperienceConfig }) {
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
					<p className="cxp-sub cxp-sub--on-dark">{config.hero.sub}</p>
					<div className="button-row">
						<BookCallButton>
							Book a free call <ArrowUpRight size={18} />
						</BookCallButton>
						<a className="button secondary" href="#problems">
							See our services
						</a>
					</div>
				</div>
			</section>

			<ChatbotOfferingsSection />
			<ChatbotBenefitsBand />
			<ChatbotTypesGrid />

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