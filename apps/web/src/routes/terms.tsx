import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/terms';
import { socialImage, studioContact, studioLegal } from '@/data/site';
import { termsSections } from '@/data/legal-copy';
import { seo } from '@/lib/seo';
import { PageIntro } from '@/components/page-intro';
import { LegalDocument } from '@/components/legal/legal-document';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ProposalFormLink } from '@/components/contact/proposal-form-link';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Terms and Conditions | Shipping Labs',
			description:
				'Terms for using shipping-labs.in and starting a project with Shipping Labs — agreements, ownership, payments and acceptable use.',
			image: socialImage,
		},
	);
}

export default function TermsPage() {
	return (
		<>
			<PageIntro
				label="TERMS"
				title="Terms and conditions."
				description="Rules for using this site and how commercial work is agreed in writing."
			/>
			<LegalDocument
				effectiveLabel={`LAST UPDATED · ${studioLegal.policyEffectiveDate.toUpperCase()}`}
				sections={termsSections}
				aside={
					<>
						<p className="micro-label">START A PROJECT</p>
						<strong>Every project starts with a clear agreement</strong>
						<p className="legal-aside-copy">
							Exploring an idea is free. Paid work starts after we agree what we will build, the
							timeline and the price.
						</p>
						<div className="legal-aside-actions">
							<ProposalFormLink className="button primary" showArrow={false} />
							<BookCallButton className="button secondary">
								Book a free call <ArrowUpRight size={18} />
							</BookCallButton>
						</div>
						<Link className="text-link legal-aside-link" to="/privacy">
							Privacy policy <ArrowUpRight size={16} />
						</Link>
						<p className="legal-aside-note">
							Contact:{' '}
							<a href={`mailto:${studioContact.email}`}>{studioContact.email}</a>
						</p>
					</>
				}
			/>
		</>
	);
}