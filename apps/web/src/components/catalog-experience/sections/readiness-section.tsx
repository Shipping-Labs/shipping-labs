import { ArrowUpRight } from 'lucide-react';
import { AskUsLink } from '@/components/calendly/ask-us-link';
import { BookCallButton } from '@/components/calendly/book-call-button';

export function ReadinessSection({ h2, body }: { h2: string; body: string }) {
	return (
		<section className="cxp-band-dark cxp-readiness-section" id="first-call">
			<div className="cxp-wrap cxp-readiness cxp-readiness--center">
				<h2 className="cxp-h2 cxp-readiness-title">{h2}</h2>
				<p className="cxp-readiness-body">{body}</p>
				<div className="button-row cxp-readiness-actions">
					<BookCallButton>
						Book a free call <ArrowUpRight size={18} />
					</BookCallButton>
					<AskUsLink>Ask us first</AskUsLink>
				</div>
			</div>
		</section>
	);
}