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
import { useCatalogChrome } from '@/components/catalog-experience/use-catalog-chrome';
import type { ServiceExperienceConfig } from '@/data/catalog/flagships/service-experience-types';
import '@/components/catalog-experience/catalog-xp.css';
import { ServicePageFaqSection } from '@/components/faq/service-page-faq-section';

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