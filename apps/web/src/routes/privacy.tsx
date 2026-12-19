import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/privacy';
import { socialImage, studioContact, studioLegal } from '@/data/site';
import { privacyPolicySections } from '@/data/legal-copy';
import { seo } from '@/lib/seo';
import { PageIntro } from '@/components/page-intro';
import { LegalDocument } from '@/components/legal/legal-document';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ProposalFormLink } from '@/components/contact/proposal-form-link';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Privacy Policy | Shipping Labs',
			description:
				'How Shipping Labs collects, uses and protects personal data from shipping-labs.in, contact forms and Calendly booking.',
			image: socialImage,
		},
	);
}

export default function PrivacyPage() {
	return (
		<>
			<PageIntro
				label="PRIVACY"
				title="Privacy policy."
				description="How we handle personal data when you use our site, book a call, or send an inquiry."
				showEdgeLabel={false}
			/>
			<LegalDocument
				effectiveLabel={`LAST UPDATED · ${studioLegal.policyEffectiveDate.toUpperCase()}`}
				sections={privacyPolicySections}
				aside={
					<>
						<p className="micro-label">QUESTIONS</p>
						<strong>Ask about a submission</strong>
						<p className="legal-aside-copy">
							Email{' '}
							<a href={`mailto:${studioContact.email}`}>{studioContact.email}</a> or use the
							contact page.
						</p>
						<div className="legal-aside-actions">
							<BookCallButton className="button primary">
								Book your slot <ArrowUpRight size={18} />
							</BookCallButton>
							<ProposalFormLink className="button secondary" showArrow={false} />
						</div>
						<Link className="text-link legal-aside-link" to="/terms">
							Read terms <ArrowUpRight size={16} />
						</Link>
					</>
				}
			/>
		</>
	);
}