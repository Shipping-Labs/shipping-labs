import { Link } from 'react-router';
import type { Route } from './+types/app-cost-calculator';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { AppCostCalculator } from '@/components/calculators/app-cost-calculator';
import { FaqList } from '@/components/catalog/faq-list';
import { ContactCallout } from '@/components/contact-callout';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'App Cost Calculator | Shipping Labs',
			description:
				'Estimate your web or mobile app cost in USD planning bands. See what drives the price, then book a consultation for a written scope.',
			image: socialImage,
		},
	);
}

const faqs = [
	{
		q: 'Is this a quote?',
		a: 'No. It maps your answers to a USD planning band. A written scope is the real estimate.',
	},
	{
		q: 'What is not included?',
		a: 'App store fees, third-party APIs, media spend, ongoing cloud and model usage, and work outside the first-release scope.',
	},
	{
		q: 'How is AI cost per request handled?',
		a: 'Build cost and running cost are separate. Model usage should be estimated before production traffic.',
	},
	{
		q: 'How accurate is it?',
		a: 'Accurate enough to start a conversation. Detail, integrations and compliance move the band.',
	},
];

export default function AppCostCalculatorPage() {
	return (
		<>
			<PageIntro
				label="APP COST"
				title="How much will this product cost?"
				description="A one-minute set of choices that maps to a USD planning band and the main cost drivers."
			/>
			<section className="section catalog-section">
				<AppCostCalculator />
				<p className="section-copy" style={{ marginTop: 24 }}>
					Also see{' '}
					<Link className="inline-link" to="/pricing">
						pricing
					</Link>
					, the{' '}
					<Link className="inline-link" to="/calculators/mvp-timeline-estimator">
						MVP timeline estimator
					</Link>{' '}
					and{' '}
					<Link className="inline-link" to="/services/mvp-development">
						MVP development
					</Link>
					.
				</p>
			</section>
			<FaqList items={faqs} />
			<ContactCallout />
		</>
	);
}
