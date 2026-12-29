import { Link } from 'react-router';
import type { Route } from './+types/contact';
import { seo } from '@/lib/seo';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ProposalFormLink } from '@/components/contact/proposal-form-link';
import { SiteSocialLinks } from '@/components/site-social-links';
import { socialImage, studioContact } from '@/data/site';
import { mailtoHref, telHref } from '@/lib/contact-links';
import { PageIntro } from '@/components/page-intro';
import { InquiryForm } from '@/components/contact/inquiry-form';
import { TrustBar } from '@/components/catalog/trust-bar';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Book a Consultation | Shipping Labs',
			description:
				'Tell Shipping Labs what you want to build or automate. Free consultation, reply within one business day, and a clear proposal within 48 hours of the call.',
			image: socialImage,
		},
	);
}

export default function ContactPage() {
	return (
		<>
			<PageIntro
				label="CONTACT"
				title="Book a free consultation."
				description="A few lines are enough. The next step is a conversation — not a sales pitch. Our team reads every inquiry."
			/>
			<section className="section catalog-section">
				<div className="studio-grid">
					<div>
						<p className="eyebrow">WHAT HAPPENS NEXT</p>
						<h2>Reply, conversation, clear proposal.</h2>
						<div className="button-row contact-hero-ctas">
							<BookCallButton className="button primary" />
							<ProposalFormLink className="button secondary" showArrow={false} />
						</div>
						<ul className="contact-next-list">
							<li>Pick a time on Calendly for a live call.</li>
							<li>Or send the form below — we reply within one business day.</li>
							<li>A clear proposal with price and timeline within 48 hours of the call.</li>
							<li>No commitment until you are happy with the plan.</li>
						</ul>
						<p className="section-copy">
							Email:{' '}
							<a href={mailtoHref({ email: studioContact.email })}>{studioContact.email}</a>. Phone:{' '}
							<a href={telHref(studioContact.phone)}>{studioContact.phoneDisplay}</a>.{' '}
							<SiteSocialLinks variant="icons" />
						</p>
						<p className="section-copy">Address: {studioContact.addressDisplay}</p>
					</div>
					<div>
						<TrustBar />
					</div>
				</div>
			</section>
			<InquiryForm />
		</>
	);
}