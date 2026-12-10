import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/pricing';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { PlanningBands } from '@/components/pricing/planning-bands';
import { FaqList } from '@/components/catalog/faq-list';
import { TrustBar } from '@/components/catalog/trust-bar';
import { ContactCallout } from '@/components/contact-callout';

const drivers = [
	'Platforms (web, iOS, Android, cross-platform)',
	'Feature count and depth of design',
	'Integrations, compliance and AI usage cost',
	'Timeline and whether work is phased',
];

const models = [
	{
		title: 'Fixed-scope project',
		body: 'A written scope, milestones and a delivery plan. Best when the first version is defined.',
		to: '/how-it-works',
	},
	{
		title: 'Dedicated developers or a small pod',
		body: '[PLACEHOLDER: dedicated developer monthly rate card] — capacity confirmed per engagement.',
		to: '/hire-developers',
	},
	{
		title: 'Time and materials',
		body: '[PLACEHOLDER: time-and-materials hourly rates by seniority] — weekly visibility into work.',
		to: '/contact',
	},
	{
		title: 'Maintenance and support',
		body: '[PLACEHOLDER: maintenance retainer, typical annual range] for patches, small changes and monitoring.',
		to: '/contact',
	},
];

const faqs = [
	{
		q: 'Is this a quote?',
		a: 'No. Planning bands are ranges for an early conversation. A written scope is the real estimate.',
	},
	{
		q: 'Do you work in phases?',
		a: 'Yes. Larger products are often phased platform work. Each phase has its own written scope.',
	},
	{
		q: 'Who owns the code?',
		a: 'You own the IP and repository for paid work, unless a contract says otherwise.',
	},
	{
		q: 'What currency do you quote in?',
		a: 'USD planning bands unless we agree otherwise in writing.',
	},
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Software Project Pricing & Planning Bands | Shipping Labs',
			description:
				'USD planning bands from $10k–$25k to $100k+ for web, mobile and AI products. See what moves the price. A written scope replaces these bands.',
			image: socialImage,
		},
	);
}

export default function PricingPage() {
	return (
		<>
			<PageIntro
				label="PRICING"
				title="Planning bands, not a quote."
				description="Honest starting ranges in USD; the real price is the written scope after we understand what the first version must do."
			/>
			<PlanningBands />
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
			<section className="section catalog-section">
				<div className="section-heading">
					<div>
						<p className="eyebrow">CALCULATORS</p>
						<h2>Start with an indicative range.</h2>
					</div>
					<p>Tools map to planning bands — not quotes.</p>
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
			<FaqList items={faqs} title="Pricing questions" />
			<section className="section catalog-section">
				<TrustBar />
			</section>
			<ContactCallout />
		</>
	);
}