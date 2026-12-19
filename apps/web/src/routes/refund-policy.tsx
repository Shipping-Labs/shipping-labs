import { Link } from 'react-router';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/refund-policy';
import { socialImage, studioContact } from '@/data/site';
import { seo } from '@/lib/seo';
import { PageIntro } from '@/components/page-intro';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Refund and Cancellation Policy | Shipping Labs',
			description:
				'How Shipping Labs handles cancellations, unused milestones and refunds on scoped software projects and retainers.',
			image: socialImage,
		},
	);
}

const sections = [
	{
		title: 'Before a paid agreement',
		body: 'You can withdraw an inquiry at no cost before a paid agreement or statement of work is in place.',
	},
	{
		title: 'Milestone and retainer billing',
		body: 'Scoped projects are typically billed by milestone or phase. Retainers cover an agreed period of capacity. Details live in the written agreement.',
	},
	{
		title: 'What is refundable',
		body: 'Fees for work already delivered, time already used, or third-party costs already incurred are not refundable. Unused future milestones may be cancellable as described in the agreement. We do not invent a fixed refund percentage or a cooling-off period here.',
	},
	{
		title: 'Change of scope',
		body: 'If scope changes, we update the written plan and commercial terms before continuing. Expanding scope is not a reason to refund completed work.',
	},
	{
		title: 'How to request cancellation',
		body: `Write to ${studioContact.email} or use /contact with your project reference. We will confirm what has been delivered and what remains.`,
	},
];

export default function RefundPolicyPage() {
	return (
		<>
			<PageIntro
				label="REFUNDS"
				title="Refund and cancellation policy."
				description="How Shipping Labs handles cancellations, unused milestones and refunds on scoped software projects and retainers."
			/>
			<section className="section content-section legal-long">
				{sections.map(section => (
					<article key={section.title} className="legal-block">
						<h2>{section.title}</h2>
						<p>{section.body}</p>
					</article>
				))}
				<aside className="stat-card legal-card">
					<p className="micro-label">QUESTIONS</p>
					<strong>Need to discuss a cancellation?</strong>
					<p>
						Contact email: <a href={`mailto:${studioContact.email}`}>{studioContact.email}</a>.
					</p>
					<BookCallButton className="button secondary">
						Book your slot <ArrowUpRight size={18} />
					</BookCallButton>
				</aside>
			</section>
		</>
	);
}
