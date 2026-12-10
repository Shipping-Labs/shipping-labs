import { Link } from 'react-router';
import type { Route } from './+types/faq';
import { seo } from '@/lib/seo';
import { socialImageSafe } from '@/data/catalog-routes';
import { PageIntro } from '@/components/page-intro';
import { FaqList } from '@/components/catalog/faq-list';
import { ContactCallout } from '@/components/contact-callout';

const groups = [
	{
		title: 'Working together',
		items: [
			{
				q: 'Who do you work with?',
				a: 'Founders and product teams at startups and growing businesses worldwide — especially US, UK and EU — as well as teams in India and other markets.',
			},
			{
				q: 'How do time zones work?',
				a: 'The studio is based in India. We agree overlap windows with US, UK and EU teams in the written way of working.',
			},
			{
				q: 'How do we start?',
				a: 'Book a consultation on /contact. If there is a fit, we reply within one business day and move toward a written scope.',
			},
			{
				q: 'Can you work alongside an in-house team?',
				a: 'Yes. Many engagements sit beside an internal product or engineering team. Ownership of the repository stays with you.',
			},
			{
				q: 'Do you take over existing codebases?',
				a: 'Yes, when a written scope defines what we will change, what we will leave alone, and how handover works.',
			},
		],
	},
	{
		title: 'Scope and pricing',
		items: [
			{
				q: 'What is in a written scope?',
				a: 'What the first version includes, what it leaves out, constraints, stack choices, and a planning band that becomes a written estimate once there is enough detail.',
			},
			{
				q: 'Are planning bands a quote?',
				a: 'No. The four USD bands on /pricing help frame size. A written scope is the real estimate.',
			},
			{
				q: 'What currency do you use?',
				a: 'Planning bands on the site are in USD.',
			},
			{
				q: 'How long does a first version take?',
				a: 'Timelines are ranges, not promises. A focused first version is often weeks to a few months; broader products take longer. The written scope sets the calendar.',
			},
		],
	},
	{
		title: 'Ownership and security',
		items: [
			{
				q: 'Who owns the code and IP?',
				a: 'For paid work, you own the code and IP unless a contract says otherwise. Delivery lands in a repository you control.',
			},
			{
				q: 'Can we sign an NDA first?',
				a: 'Yes. Ask on the consultation form.',
			},
			{
				q: 'How do you handle AI running costs?',
				a: 'Model and infrastructure usage is scoped separately from build cost. We plan for quality and cost per request before production traffic.',
			},
			{
				q: 'Do you include tests and CI/CD?',
				a: 'Yes for production work. Critical paths get tests; CI is part of a sensible handover.',
			},
		],
	},
	{
		title: 'After launch',
		items: [
			{
				q: 'What happens at handover?',
				a: 'You can run the product without us — environments, docs and access are part of done.',
			},
			{
				q: 'Do you offer maintenance?',
				a: 'Yes as a separate retainer. Typical annual range: [PLACEHOLDER: maintenance retainer, typical annual range].',
			},
		],
	},
];

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'FAQ | Shipping Labs',
			description:
				'Answers about Shipping Labs’ process, planning bands, code ownership, timelines, AI work and how to start. Reply within one business day.',
			image: socialImageSafe,
			jsonLd: {
				'@context': 'https://schema.org',
				'@type': 'FAQPage',
				mainEntity: groups.flatMap(group =>
					group.items.map(item => ({
						'@type': 'Question',
						name: item.q,
						acceptedAnswer: { '@type': 'Answer', text: item.a },
					})),
				),
			},
		},
	);
}

export default function FaqPage() {
	return (
		<>
			<PageIntro
				label="FAQ"
				title="Questions founders usually ask."
				description="Process, pricing, ownership, security and working together — with links into deeper pages when you want more detail."
			/>
			{groups.map(group => (
				<FaqList key={group.title} title={group.title} items={group.items} />
			))}
			<section className="section catalog-section">
				<p className="section-copy">
					Also see{' '}
					<Link className="inline-link" to="/how-it-works">
						how a project works
					</Link>
					,{' '}
					<Link className="inline-link" to="/pricing">
						pricing
					</Link>
					,{' '}
					<Link className="inline-link" to="/about">
						about
					</Link>{' '}
					and{' '}
					<Link className="inline-link" to="/services">
						services
					</Link>
					.
				</p>
			</section>
			<ContactCallout />
		</>
	);
}
