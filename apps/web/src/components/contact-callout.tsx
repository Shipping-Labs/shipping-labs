import { ArrowUpRight } from 'lucide-react';
import { BookCallButton } from '@/components/calendly/book-call-button';

export function ContactCallout() {
	return (
		<section className="contact-callout">
			<div>
				<p className="eyebrow">TALK TO US FIRST</p>
				<h2>
					What do you want
					<br />
					to build next?
				</h2>
				<p>A short note about your idea is enough. We’ll reply with clear next steps.</p>
			</div>
			<BookCallButton className="button primary">
				Book a free call <ArrowUpRight size={18} />
			</BookCallButton>
		</section>
	);
}