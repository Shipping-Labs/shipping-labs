import { Link } from 'react-router';
import '@/components/catalog-experience/catalog-xp.css';
import {
	AlertTriangle,
	ArrowUpRight,
	Building2,
	Check,
	Cloud,
	Clock,
	Code2,
	Database,
	FileStack,
	GitBranch,
	Hammer,
	Layers,
	Package,
	Route,
	Shield,
	Users,
	Wrench,
	Zap,
} from 'lucide-react';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { Breadcrumb } from '@/components/catalog/breadcrumb';
import { HeroFluidBackdrop } from '@/components/catalog-experience/sections/hero-fluid-backdrop';
import { JourneyStorySection } from '@/components/catalog-experience/sections/journey-story-section';
import { WhereToNextSection } from '@/components/catalog-experience/sections/where-to-next-section';
import { useCatalogChrome } from '@/components/catalog-experience/use-catalog-chrome';
import {
	LEGACY_APPROACHES,
	LEGACY_CAPABILITIES,
	LEGACY_HANDOFF_PILLARS,
	LEGACY_HERO_STEPS,
	LEGACY_INDUSTRIES,
	LEGACY_OUTCOME_CTA_POINTS,
	LEGACY_WARNING_SIGNS,
	LEGACY_WHY_US,
} from '@/data/catalog/flagships/legacy-modernization-data';
import type { ServiceExperienceConfig } from '@/data/catalog/flagships/service-experience-types';

const SIGN_ICONS = [Wrench, Clock, Zap, Users, Layers, Database] as const;
const APPROACH_ICONS = [Cloud, Code2, Layers, Hammer, Package, GitBranch] as const;
const HANDOFF_ICONS = [FileStack, Database, Route, Check] as const;

export function LegacyModernizationExperience({ config }: { config: ServiceExperienceConfig }) {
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
						<BookCallButton>Talk to a modernization expert</BookCallButton>
						<a className="button secondary" href="#capabilities">
							Explore capabilities <ArrowUpRight size={18} />
						</a>
					</div>
					<p className="cxp-legacy-hero-tag">
						Practical modernization · Thoughtful engineering · Smoother transition
					</p>
				</div>
			</section>

			<section className="cxp-band-dark cxp-band-full cxp-legacy-steps-band">
				<div className="cxp-wrap">
					<p className="eyebrow">STEP-BY-STEP PROCESS</p>
					<ol className="cxp-legacy-hero-steps">
						{LEGACY_HERO_STEPS.map((s, i) => (
							<li key={s.index}>
								<span className="cxp-legacy-hero-steps-index">{s.index}</span>
								<span className="cxp-legacy-hero-steps-label">{s.label}</span>
								{i < LEGACY_HERO_STEPS.length - 1 ? (
									<span className="cxp-legacy-hero-steps-line" aria-hidden />
								) : null}
							</li>
						))}
					</ol>
				</div>
			</section>

			<section className="cxp-band-light cxp-band-full" data-cxp-light-band>
				<div className="cxp-wrap cxp-legacy-prose">
					<h2 className="cxp-h2 cxp-h2--dark">Your software has served you well. Can it take you further?</h2>
					<p>
						Most legacy applications were not built poorly—they solved the problems of their time.
						As processes, integrations, and teams evolved, the same codebase kept carrying years of
						dependencies and business logic.
					</p>
					<p>
						Now a small change can take longer than expected. Maintenance may eat the roadmap. Knowledge
						may sit with one or two people. These are business constraints as much as technology
						issues—they affect how fast you can adapt and grow.
					</p>
					<p>
						We start by understanding the system, what must change, and a realistic path to modern
						technology. <strong>Modernization is not about replacing everything—it is about the right
						improvements, in the right order.</strong>
					</p>
				</div>
			</section>

			<section className="cxp-band-dark cxp-wrap" id="signs">
				<p className="eyebrow">WARNING SIGNS</p>
				<h2 className="cxp-h2">Is your existing software becoming difficult to work with?</h2>
				<ul className="cxp-legacy-signs-grid">
					{LEGACY_WARNING_SIGNS.map((item, i) => {
						const Icon = SIGN_ICONS[i] ?? AlertTriangle;
						return (
							<li key={item.title} className="cxp-legacy-signs-cell">
								<div className="cxp-legacy-signs-title">
									<Icon size={20} strokeWidth={1.5} aria-hidden />
									<h3>{item.title}</h3>
								</div>
								<p>{item.body}</p>
							</li>
						);
					})}
				</ul>
			</section>

			<section className="cxp-band-dark cxp-wrap" id="capabilities">
				<p className="eyebrow">CAPABILITIES</p>
				<h2 className="cxp-h2">Modernize the technology. Preserve what makes your business work.</h2>
				<ul className="cxp-legacy-cap-grid">
					{LEGACY_CAPABILITIES.map(item => (
						<li key={item.index}>
							<span className="cxp-legacy-cap-index">{item.index}</span>
							<div>
								<h3>{item.title}</h3>
								<p>{item.body}</p>
							</div>
						</li>
					))}
				</ul>
			</section>

			<section className="cxp-chatbot-benefits-band cxp-band-full">
				<div className="cxp-wrap">
					<p className="eyebrow cxp-chatbot-benefits-eyebrow">APPROACHES</p>
					<h2 className="cxp-h2 cxp-chatbot-benefits-title">
						There isn&apos;t just one way to <span className="cxp-h2-accent">modernize</span>
					</h2>
					<div className="cxp-chatbot-benefits-grid cxp-legacy-approaches-grid">
						{LEGACY_APPROACHES.map((a, i) => {
							const Icon = APPROACH_ICONS[i] ?? Cloud;
							return (
								<article key={a.title} className="cxp-chatbot-benefit-card">
									<Icon size={28} strokeWidth={1.5} aria-hidden />
									<h3>{a.title}</h3>
									<p>{a.body}</p>
								</article>
							);
						})}
					</div>
					<p className="cxp-legacy-approaches-note">
						Strategy follows business value, technical feasibility, and long-term ownership—not age
						alone.
					</p>
				</div>
			</section>

			<JourneyStorySection
				eyebrow={config.journey.eyebrow}
				h2={
					<>
						{config.journey.h2}{' '}
						<span className="cxp-h2-accent">with clear deliverables</span>.
					</>
				}
				lede={config.journey.lede}
				steps={config.journey.steps}
				deliveryBento={config.deliveryBento}
			/>

			<section className="cxp-legacy-outcome-cta cxp-band-full" aria-labelledby="legacy-outcome-heading">
				<div className="cxp-wrap cxp-legacy-outcome-cta-inner">
					<div className="cxp-legacy-outcome-cta-copy">
						<p className="eyebrow">OUTCOMES</p>
						<h2 className="cxp-h2" id="legacy-outcome-heading">
							A stronger foundation for the next stage of your business
						</h2>
						<p className="cxp-legacy-outcome-cta-lede">
							Modernization should show up in how fast you can change—not just in a newer codebase.
						</p>
					</div>
					<div className="cxp-legacy-outcome-cta-action">
						<ul className="cxp-legacy-outcome-cta-points">
							{LEGACY_OUTCOME_CTA_POINTS.map(point => (
								<li key={point}>
									<Check size={18} strokeWidth={2} aria-hidden />
									<span>{point}</span>
								</li>
							))}
						</ul>
						<BookCallButton className="button primary cxp-legacy-outcome-cta-btn">
							Talk to a modernization expert
						</BookCallButton>
					</div>
				</div>
			</section>

			<section className="cxp-band-dark cxp-wrap">
				<p className="eyebrow">WHY SHIPPING LABS</p>
				<h2 className="cxp-h2">Modernization is a business decision</h2>
				<ul className="cxp-legacy-why">
					{LEGACY_WHY_US.map(item => (
						<li key={item.title}>
							<Shield size={18} strokeWidth={1.5} aria-hidden />
							<div>
								<strong>{item.title}</strong>
								<p>{item.body}</p>
							</div>
						</li>
					))}
				</ul>
			</section>

			<section className="cxp-band-dark cxp-wrap">
				<p className="eyebrow">INDUSTRIES</p>
				<h2 className="cxp-h2">Where we modernize</h2>
				<ul className="cxp-legacy-industries">
					{LEGACY_INDUSTRIES.map(ind => (
						<li key={ind.title}>
							<Building2 size={18} strokeWidth={1.5} aria-hidden />
							<div>
								<strong>{ind.title}</strong>
								<p>{ind.body}</p>
							</div>
						</li>
					))}
				</ul>
			</section>

			<section
				className="cxp-band-light cxp-band-full cxp-legacy-handoff"
				data-cxp-light-band
				aria-labelledby="legacy-handoff-heading"
			>
				<div className="cxp-wrap cxp-legacy-handoff-inner">
					<div className="cxp-legacy-handoff-copy">
						<p className="eyebrow cxp-eyebrow--dark">HANDOVER</p>
						<h2 className="cxp-h2 cxp-h2--dark" id="legacy-handoff-heading">
							From the system you run today to one your team can carry forward
						</h2>
						<p className="cxp-legacy-handoff-lede">
							We work with whatever stack, database, and deployment model you have now—and land on
							technology chosen for maintainability, security, and how your team actually works. No
							vendor bingo; no rewrite theatre.
						</p>
						<ul className="cxp-legacy-handoff-pillars">
							{LEGACY_HANDOFF_PILLARS.map((item, i) => {
								const Icon = HANDOFF_ICONS[i] ?? FileStack;
								return (
									<li key={item.title}>
										<span className="cxp-legacy-handoff-icon" aria-hidden>
											<Icon size={18} strokeWidth={1.5} />
										</span>
										<div>
											<strong>{item.title}</strong>
											<p>{item.body}</p>
										</div>
									</li>
								);
							})}
						</ul>
					</div>
					<div className="cxp-legacy-handoff-visual" aria-hidden>
						<div className="cxp-legacy-handoff-node cxp-legacy-handoff-node--from">
							<span className="cxp-legacy-handoff-node-label">What runs in production</span>
							<span className="cxp-legacy-handoff-node-sub">Your workflows, data, integrations</span>
						</div>
						<div className="cxp-legacy-handoff-connector">
							<span className="cxp-legacy-handoff-connector-pulse" />
							<span className="cxp-legacy-handoff-connector-tag">Assess · Build · Validate</span>
						</div>
						<div className="cxp-legacy-handoff-node cxp-legacy-handoff-node--to">
							<span className="cxp-legacy-handoff-node-label">What you operate next</span>
							<span className="cxp-legacy-handoff-node-sub">Documented, testable, yours to extend</span>
						</div>
					</div>
				</div>
			</section>

			<section className="cxp-band-light cxp-band-full" data-cxp-light-band id="faq">
				<div className="cxp-wrap cxp-faq">
					<div className="cxp-faq-intro">
						<h2 className="cxp-h2 cxp-h2--dark">Legacy modernization FAQ</h2>
						<p>
							Still relying on software from another era?{' '}
							<Link to="/contact" className="cxp-link-strong">
								Schedule a consultation
							</Link>{' '}
							—we can discuss NDA and confidentiality before you share materials.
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
				<h2>Still relying on software built for another era?</h2>
				<p>
					You do not need to commit to a full rewrite to start. Tell us what breaks, what you are
					afraid to touch, and we will outline a realistic next step.
				</p>
				<Link className="button primary" to="/contact">
					Schedule a free consultation <ArrowUpRight size={18} />
				</Link>
			</section>
		</div>
	);
}