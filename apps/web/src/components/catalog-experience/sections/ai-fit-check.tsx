import { ArrowUpRight } from 'lucide-react';
import { aiReadinessCopy } from '@/data/catalog/flagships/ai-development';
import { AskUsLink } from '@/components/calendly/ask-us-link';
import { BookCallButton } from '@/components/calendly/book-call-button';

/** Straight guidance before contact — not a scored quiz. */
export function AiFitCheck() {
	return (
		<section className="cxp-band-dark cxp-readiness-section" id="first-call">
			<div className="cxp-wrap cxp-readiness cxp-readiness--center">
				<h2 className="cxp-h2 cxp-readiness-title">{aiReadinessCopy.h2}</h2>
				<p className="cxp-readiness-body">{aiReadinessCopy.body}</p>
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