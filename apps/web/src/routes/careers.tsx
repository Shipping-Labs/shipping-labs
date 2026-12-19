import { Link } from 'react-router';
import { BookCallInlineLink } from '@/components/calendly/book-call-inline-link';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/careers';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { FaqList } from '@/components/catalog/faq-list';
import { ContactCallout } from '@/components/contact-callout';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Careers | Shipping Labs',
			description:
				'Join Shipping Labs to design and build production-ready web, mobile and AI products with a founder-led team. See open roles or introduce yourself.',
			image: socialImage,
		},
	);
}

const faqs = [
	{
		q: 'Are there open roles right now?',
		a: '[PLACEHOLDER: open roles on the Careers page]. If none are listed, send a speculative note anyway.',
	},
	{
		q: 'What experience fits well?',
		a: 'Startup or product experience, craft in design or engineering, and clear written communication.',
	},
	{
		q: 'Where should I apply?',
		a: 'Use the form below or write via /contact. Instagram @shipping.labs is also public.',
	},
];

export default function CareersPage() {
	return (
		<>
			<PageIntro
				label="CAREERS"
				title="Build with Shipping Labs."
				description="A small, senior studio looking for people who care about shipping real products."
			/>
			<section className="section content-section studio-grid">
				<div>
					<h2>How we work and what we look for.</h2>
					<p className="section-copy">
						Shipping Labs is a founder-led product engineering studio. The work is hands-on: scoping, design, engineering, tests and handover in repositories clients own.
					</p>
					<div className="simple-list">
						{[
							'Product-minded engineers who care about the details as much as delivery.',
							'Designers who can move from rough thinking to usable interfaces.',
							'People who communicate clearly and like working close to the problem.',
						].map(item => (
							<div key={item} className="belief-row">
								<span className="tiny-square" />
								<p>{item}</p>
							</div>
						))}
					</div>
					<aside className="stat-card" style={{ marginTop: 32 }}>
						<p className="micro-label">OPEN ROLES</p>
						<strong>[PLACEHOLDER: open roles on the Careers page]</strong>
						<p>If there are no listed openings right now, introduce yourself anyway with a short note and a portfolio or LinkedIn URL.</p>
					</aside>
				</div>
				<aside className="stat-card legal-card">
					<p className="micro-label">INTRODUCE YOURSELF</p>
					<strong>Name, email, role of interest, portfolio or LinkedIn, and a short note.</strong>
					<p>CV upload can follow by email once we reply. We do not invent headcount or openings.</p>
					<form className="careers-form" method="get" action="/contact">
						<label>
							Name
							<input name="name" required placeholder="Your name" />
						</label>
						<label>
							Email
							<input name="email" type="email" required placeholder="you@company.com" />
						</label>
						<label>
							Role of interest
							<input name="role" placeholder="General / Engineering / Design" />
						</label>
						<label>
							Portfolio or LinkedIn URL
							<input name="portfolio" placeholder="https://" />
						</label>
						<label>
							Short note
							<textarea name="message" rows={4} placeholder="What kind of product work you enjoy" />
						</label>
						<button className="button primary" type="submit">
							Continue to contact <ArrowUpRight size={18} />
						</button>
					</form>
					<p className="section-copy" style={{ marginTop: 18 }}>
						Or{' '}
						<BookCallInlineLink className="inline-link">book your slot</BookCallInlineLink>{' '}
						directly.
					</p>
				</aside>
			</section>
			<FaqList items={faqs} />
			<ContactCallout />
		</>
	);
}
