import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/pricing';
import { seo } from '@/lib/seo';
import { faqSchema } from '@/lib/business-schema';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { PlanningBands } from '@/components/pricing/planning-bands';
import { EntryOffers } from '@/components/start/entry-offers';
import { FaqList } from '@/components/catalog/faq-list';
import { TrustBar } from '@/components/catalog/trust-bar';
import { ContactCallout } from '@/components/contact-callout';
import { currencyFromRequest } from '@/lib/visitor-currency';
import { useVisitorCurrency } from '@/hooks/use-visitor-currency';
import { showArchivedCatalogInUI } from '@/lib/archived-catalog';

export function loader({ request }: Route.LoaderArgs) {
	return { currency: currencyFromRequest(request) };
}

const drivers = [
	'Platforms (web, iOS, Android, cross-platform)',
	'Feature count and depth of design',
	'Integrations, compliance and AI usage cost',
	'Timeline and whether work is phased',
];

const models = [
	{
		title: 'Fixed-scope project',
		body: 'One clear price, a timeline and weekly demos. Best when you know what the first version must do.',
		to: '/how-it-works',
	},
	{
		title: 'Ongoing product team',
		body: 'A monthly engagement to keep shipping features after launch — rate shared after a short call.',
		to: '/contact',
	},
	{
		title: 'Time and materials',
		body: 'Pay for the time used, with a weekly summary of what shipped — best when requirements are still moving.',
		to: '/contact',
	},
	{
		title: 'Maintenance and support',
		body: 'A monthly plan for fixes, updates, monitoring and small improvements after launch.',
		to: '/contact',
	},
];

const faqs = [
	{
		q: 'Are these prices fixed?',
		a: 'The starter offers are fixed starting prices. The planning bands are ranges for bigger builds. Either way, you get one fixed price in writing before any work starts.',
	},
	{
		q: 'Do you work in phases?',
		a: 'Yes. Larger products are often built in phases, each with its own price, so you only commit to the next step.',
	},
	{
		q: 'Who owns the code?',
		a: 'You own the IP and repository for paid work, unless a contract says otherwise.',
	},
	{
		q: 'What currency do you quote in?',
		a: 'Visitors in India see ranges in INR; everyone else sees USD. Your proposal is quoted in your currency.',
	},
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Software Project Pricing & Planning Bands | Shipping Labs',
			description:
				'Price ranges for software products, AI automation, and web and mobile apps — from a focused first version to a phased platform. See what moves the price.',
			image: socialImage,
			jsonLd: faqSchema(faqs),
		},
	);
}

export default function PricingPage({ loaderData }: Route.ComponentProps) {
	const currency = useVisitorCurrency(loaderData?.currency);
	return (
		<>
			<PageIntro
				label="PRICING"
				title="Clear prices before any work starts."
				description="Fixed prices to start small, and honest ranges for bigger builds. Your exact price comes in a clear proposal after a free call."
			/>
			<EntryOffers
				currency={currency}
				compact
				eyebrow="MOST CLIENTS START HERE"
				title="Start with one workflow."
				lede="Fixed prices for a first step. Bigger builds follow the planning bands below."
				showMoreLink
			/>
			<PlanningBands currency={currency} />
			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">WHAT MOVES THE BAND</p>
						<h2>What moves a project between bands.</h2>
					</div>
				</div>
				<div className="simple-list">
					{drivers.map(item => (
						<div key={item} className="belief-row">
							<span className="tiny-square" />
							<p>{item}</p>
						</div>
					))}
				</div>
			</section>
			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">ENGAGEMENT MODELS</p>
						<h2>How you can work with us.</h2>
					</div>
				</div>
				<div className="related-grid">
					{models.map(model => (
						<Link key={model.title} className="related-card" to={model.to}>
							<span className="micro-label">MODEL</span>
							<strong>{model.title}</strong>
							<p>{model.body}</p>
						</Link>
					))}
				</div>
			</section>
			{showArchivedCatalogInUI() ? (
			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">CALCULATORS</p>
						<h2>Start with an indicative range.</h2>
					</div>
					<p>Ranges help you plan — your proposal is the real price.</p>
				</div>
				<div className="related-grid">
					{[
						{ to: '/app-cost-calculator', title: 'App cost calculator' },
						{ to: '/calculators/mvp-timeline-estimator', title: 'MVP timeline' },
						{ to: '/calculators/dev-team-cost-calculator', title: 'Dev team cost' },
						{ to: '/calculators/ai-roi-calculator', title: 'AI ROI' },
						{ to: '/calculators/cloud-cost-savings-calculator', title: 'Cloud savings' },
					].map(item => (
						<Link key={item.to} className="related-card" to={item.to}>
							<strong>{item.title}</strong>
							<span className="text-link">
								Open tool <ArrowUpRight size={16} />
							</span>
						</Link>
					))}
				</div>
			</section>
			) : null}
			<FaqList items={faqs} title="Pricing questions" />
			<section className="section catalog-section">
				<TrustBar />
			</section>
			<ContactCallout />
		</>
	);
}