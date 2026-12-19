import { Link } from 'react-router';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/terms';
import { socialImage } from '@/data/site';
import { seo } from '@/lib/seo';
import { PageIntro } from '@/components/page-intro';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Terms and Conditions | Shipping Labs',
			description:
				'Terms for using shipping-labs.in and for starting a project with Shipping Labs, including scope, ownership and acceptable use.',
			image: socialImage,
		},
	);
}

const sections = [
	{
		title: 'Who we are',
		body: 'These terms cover use of shipping-labs.in and how project conversations start with Shipping Labs. Legal entity: [PLACEHOLDER: legal entity name].',
	},
	{
		title: 'Use of the website',
		body: 'Site content is general information about the studio and its services. Do not misuse the site, attempt unauthorised access, or scrape it in a way that harms availability.',
	},
	{
		title: 'Inquiries and estimates',
		body: 'Planning bands, calculators and written estimates are indicative until a signed agreement or statement of work says otherwise. An inquiry is not a contract.',
	},
	{
		title: 'How a project is contracted',
		body: 'Projects are agreed through a written scope or statement of work. Commercial details live in that agreement — not in these public terms.',
	},
	{
		title: 'Client responsibilities',
		body: 'You provide timely access, decisions and materials needed for the scoped work, and you confirm you have rights to content and data you supply.',
	},
	{
		title: 'Intellectual property',
		body: 'For paid work, you own the deliverables produced for you unless we agree otherwise in writing. Pre-existing tools and libraries keep their own licences.',
	},
	{
		title: 'Confidentiality',
		body: 'We treat your project information as confidential. An NDA is available on request before a detailed conversation.',
	},
	{
		title: 'Payment',
		body: 'Payment terms are set in the project agreement. These public terms do not invent late-fee percentages or fixed refund formulas.',
	},
	{
		title: 'Warranties and liability',
		body: 'The website is provided as-is. Project warranties and liability caps, if any, are stated in the signed agreement in plain language. Do not treat marketing pages as guarantees.',
	},
	{
		title: 'Acceptable use',
		body: 'You may not use our services for unlawful products, abuse of third-party systems, or work that knowingly violates privacy or security laws.',
	},
	{
		title: 'Governing law',
		body: '[PLACEHOLDER: governing law and jurisdiction — proposed: India].',
	},
	{
		title: 'Changes',
		body: 'We may update these terms. Continued use of the site after changes means you accept the updated terms for site use; project contracts remain governed by their own documents.',
	},
];

export default function TermsPage() {
	return (
		<>
			<PageIntro
				label="TERMS"
				title="Terms and conditions."
				description="Terms for using shipping-labs.in and for starting a project with Shipping Labs, including scope, ownership and acceptable use."
			/>
			<section className="section content-section legal-long">
				{sections.map(section => (
					<article key={section.title} className="legal-block">
						<h2>{section.title}</h2>
						<p>{section.body}</p>
					</article>
				))}
				<aside className="stat-card legal-card">
					<p className="micro-label">NEXT STEP</p>
					<strong>Project specifics are agreed in a written scope.</strong>
					<p>If you are exploring a project, start on the contact form.</p>
					<BookCallButton className="button secondary">
						Book your slot <ArrowUpRight size={18} />
					</BookCallButton>
				</aside>
			</section>
		</>
	);
}
