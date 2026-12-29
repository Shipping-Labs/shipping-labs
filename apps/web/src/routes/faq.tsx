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
				q: 'What do you build?',
				a: 'Software products and MVPs, AI automations and chatbots, web and mobile apps, and upgrades of old (legacy) software. If it saves your team time or helps you sell more, we can probably build it.',
			},
			{
				q: 'Who do you work with?',
				a: 'Founders, startups and growing businesses — in India and worldwide, including the US, UK and EU. Most clients come to us with one clear problem: launch something new, automate manual work, or replace software that slows them down.',
			},
			{
				q: 'How do time zones work?',
				a: 'The studio is based in Mumbai, India. We agree overlap hours with US, UK and EU teams at the start, and you get updates and demos on a fixed weekly rhythm.',
			},
			{
				q: 'How do we start?',
				a: 'Book a free call or send a few lines through the contact form. We reply within one business day, and after the call you get a clear proposal with price and timeline.',
			},
			{
				q: 'Can you work alongside an in-house team?',
				a: 'Yes. We often build next to an internal product or engineering team — taking on a feature, an AI workflow, or a whole new product while your team keeps the lights on.',
			},
			{
				q: 'Do you take over existing software?',
				a: 'Yes. We review what you have, tell you honestly what is worth keeping, and improve or rebuild it in stages so the business keeps running.',
			},
		],
	},
	{
		title: 'Pricing and timelines',
		items: [
			{
				q: 'How much does a project cost?',
				a: 'It depends on what the first version needs to do and how many systems it connects to. After a free call you get a clear price — fixed for well-defined work, or phased when there is more to discover.',
			},
			{
				q: 'Are the ranges on the pricing page a quote?',
				a: 'No. They help you see roughly where a project lands. Your proposal is the real price.',
			},
			{
				q: 'What currency do you use?',
				a: 'Visitors in India see prices in INR; everyone else sees USD. Your proposal is quoted in your currency.',
			},
			{
				q: 'How long does a first version take?',
				a: 'Fast. A clickable prototype in about 1 week, a website in about 1 week, and a focused MVP in 2–3 weeks. Bigger products ship in phases. Your proposal has the exact dates.',
			},
		],
	},
	{
		title: 'Trust and security',
		items: [
			{
				q: 'Who owns what you build?',
				a: 'You do. For paid work, the code and IP are yours unless your contract says otherwise.',
			},
			{
				q: 'Can we sign an NDA first?',
				a: 'Yes. Tick the NDA box on the contact form and we will send one before you share details.',
			},
			{
				q: 'How do you handle AI running costs?',
				a: 'We estimate model and hosting costs up front and design for a sensible cost per request, so there are no surprises once real traffic arrives.',
			},
			{
				q: 'Is the software tested?',
				a: 'Yes. Every production release is tested on the paths your customers and team rely on most, and you click through a staging version before anything goes live.',
			},
		],
	},
	{
		title: 'After launch',
		items: [
			{
				q: 'What happens after launch?',
				a: 'We help your team get comfortable with the new software, fix anything that comes up, and plan the next improvements from real usage.',
			},
			{
				q: 'Do you offer ongoing support?',
				a: 'Yes — monthly support plans for fixes, updates, monitoring and new features. Many clients keep building with us as their business grows.',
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
				'Answers about what Shipping Labs builds, pricing, timelines, AI work, support after launch and how to start. We reply within one business day.',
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
				description="What we build, pricing, timelines, security and working together — with links into deeper pages when you want more detail."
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
