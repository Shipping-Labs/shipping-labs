import { Link } from 'react-router';
import type { Route } from './+types/contact';
import { seo } from '@/lib/seo';
import { socialImage, studioContact } from '@/data/site';
import { mailtoHref, telHref, whatsappUrl } from '@/lib/contact-links';
import { PageIntro } from '@/components/page-intro';
import { InquiryForm } from '@/components/contact/inquiry-form';
import { TrustBar } from '@/components/catalog/trust-bar';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Book a Consultation | Shipping Labs',
			description:
				'Tell Shipping Labs what you want to build, who it is for, and your planning band. We reply within one business day. A written estimate follows when the scope is clear.',
			image: socialImage,
		},
	);
}

export default function ContactPage() {
	return (
		<>
			<PageIntro
				label="CONTACT"
				title="Book a consultation."
				description="A few lines are enough. The next step is a conversation — not a checkout. The founder or studio lead reads every inquiry."
			/>
			<section className="section catalog-section">
				<div className="studio-grid">
					<div>
						<p className="eyebrow">WHAT HAPPENS NEXT</p>
						<h2>Reply, conversation, written estimate.</h2>
						<ul className="contact-next-list">
							<li>We reply within one business day.</li>
							<li>A consultation comes before a quote.</li>
							<li>A written estimate within 48 hours of enough detail.</li>
							<li>A written scope comes before any build.</li>
						</ul>
						<p className="section-copy">
							Email:{' '}
							<a href={mailtoHref({ email: studioContact.email })}>{studioContact.email}</a>. Phone:{' '}
							<a href={telHref(studioContact.phone)}>{studioContact.phoneDisplay}</a>. WhatsApp:{' '}
							<a href={whatsappUrl({ phone: studioContact.phone })} target="_blank" rel="noreferrer">
								{studioContact.phoneDisplay}
							</a>
							. Instagram:{' '}
							<a href="https://instagram.com/shipping.labs" target="_blank" rel="noreferrer">
								@shipping.labs
							</a>
							.
						</p>
						<p className="section-copy">
							Address: [PLACEHOLDER: public office address — proposed: Mira Bhayandar, Mumbai, India; confirm before publishing]
						</p>
						<Link className="text-link" to="/free-website-audit">
							Free website audit
						</Link>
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