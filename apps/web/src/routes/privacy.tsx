import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/privacy';
import { socialImage, studioContact } from '@/data/site';
import { seo } from '@/lib/seo';
import { PageIntro } from '@/components/page-intro';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Privacy Policy | Shipping Labs',
			description:
				'How Shipping Labs collects, uses and protects personal data from the website, contact forms, calculators and hiring inquiries.',
			image: socialImage,
		},
	);
}

const sections = [
	{
		title: 'Who we are',
		body: `Shipping Labs is a software and product engineering studio. Legal entity: [PLACEHOLDER: legal entity name]. Address: [PLACEHOLDER: public office address — proposed: Mira Bhayandar, Mumbai, India; confirm before publishing]. Contact: ${studioContact.email}. Phone: ${studioContact.phoneDisplay}.`,
	},
	{
		title: 'What this policy covers',
		body: 'This policy covers personal data collected through shipping-labs.in — including contact forms, calculator inputs you choose to submit, careers inquiries and basic analytics.',
	},
	{
		title: 'Data we collect',
		body: 'Contact and careers forms may collect name, email, company or product name, budget band, message, portfolio URL and similar fields you submit. Calculators may collect the inputs you enter and an optional email if you request a copy of results. We may collect standard server and analytics data such as pages viewed and approximate location derived from IP.',
	},
	{
		title: 'Why we use it',
		body: 'We use this data to reply to inquiries, prepare written scopes and estimates, improve the site, and — where you ask — send calculator results. We do not sell personal data.',
	},
	{
		title: 'Cookies and analytics',
		body: 'We use modest analytics and any cookies required for the site to function. You can control cookies in your browser. A fuller cookie notice can be added when a consent tool is configured.',
	},
	{
		title: 'Processors and transfers',
		body: 'We may use processors for hosting, email and analytics. The studio is based in India and works with clients in the US, UK, EU and elsewhere, so data may be processed across those regions with appropriate safeguards.',
	},
	{
		title: 'Retention and security',
		body: 'We keep inquiry data only as long as needed for the conversation and ordinary business records, then delete or anonymise it. We apply practical security measures; no method is perfect.',
	},
	{
		title: 'Your rights',
		body: 'Depending on where you live, you may have rights under GDPR, India’s DPDP Act or similar laws — including access, correction and deletion. Contact us to exercise them. Children should not use the contact forms for personal services.',
	},
	{
		title: 'Changes',
		body: 'We may update this policy. The date of the latest meaningful change will be noted here when published.',
	},
];

export default function PrivacyPage() {
	return (
		<>
			<PageIntro
				label="PRIVACY"
				title="Privacy policy."
				description="How Shipping Labs collects, uses and protects personal data from the website, contact forms, calculators and hiring inquiries."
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
					<strong>Need more detail about a submission?</strong>
					<p>
						Use the contact page or email{' '}
						<a href={`mailto:${studioContact.email}`}>{studioContact.email}</a>.
					</p>
					<Link className="button secondary" to="/contact">
						Contact Shipping Labs <ArrowUpRight size={18} />
					</Link>
				</aside>
			</section>
		</>
	);
}
