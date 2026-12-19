import { motion, useReducedMotion } from 'framer-motion';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ProposalFormLink } from '@/components/contact/proposal-form-link';
import { HOME_INQUIRY_FORM_ID } from '@/components/contact/inquiry-form-ids';
import { SiteSocialLinks } from '@/components/site-social-links';
import { InquiryForm } from '@/components/contact/inquiry-form';
import { homeContactLede } from '@/data/home-landing';
import { studioBooking, studioContact } from '@/data/site';
import { mailtoHref, telHref } from '@/lib/contact-links';
import { HOME_CONTACT_SECTION_ID } from '@/components/home/home-contact-link';

const EASE = [0.22, 1, 0.36, 1] as const;

export function HomeContactSection() {
	const reduceMotion = useReducedMotion();

	return (
		<section id={HOME_CONTACT_SECTION_ID} className="section home-contact-band">
			<div className="home-contact-ambient" aria-hidden>
				<span className="home-contact-orb home-contact-orb--indigo" />
				<span className="home-contact-orb home-contact-orb--cyan" />
				<span className="home-contact-grid" />
			</div>

			<div className="home-contact-layout">
				<motion.div
					className="home-contact-intro"
					initial={reduceMotion ? false : { opacity: 0, y: 22 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, margin: '-8%' }}
					transition={{ duration: 0.7, ease: EASE }}
				>
					<p className="eyebrow">START A CONVERSATION</p>
					<h2>
						Tell us what
						<br />
						you&apos;re building.
					</h2>
					<p className="home-contact-lede">{homeContactLede}</p>
					<div className="button-row home-contact-ctas">
						<BookCallButton className="button primary">
							{studioBooking.bookCtaLabel}
						</BookCallButton>
						<ProposalFormLink showArrow={false} />
					</div>
					<ul className="home-contact-meta">
						<li>
							<span className="micro-label">EMAIL</span>
							<a href={mailtoHref({ email: studioContact.email })}>{studioContact.email}</a>
						</li>
						<li>
							<span className="micro-label">PHONE</span>
							<a href={telHref(studioContact.phone)}>{studioContact.phoneDisplay}</a>
						</li>
						<li>
							<span className="micro-label">STUDIO</span>
							<span>{studioContact.addressDisplay}</span>
						</li>
						<li className="home-contact-social">
							<span className="micro-label">CONNECT</span>
							<SiteSocialLinks variant="icons" />
						</li>
					</ul>
				</motion.div>

				<motion.div
					id={HOME_INQUIRY_FORM_ID}
					className="home-contact-form-wrap home-inquiry-form-anchor"
					initial={reduceMotion ? false : { opacity: 0, y: 26, scale: 0.985 }}
					whileInView={{ opacity: 1, y: 0, scale: 1 }}
					viewport={{ once: true, margin: '-6%' }}
					transition={{ duration: 0.75, ease: EASE, delay: 0.06 }}
				>
					<div className="home-inquiry-form-shell">
						<InquiryForm embedded />
					</div>
				</motion.div>
			</div>
		</section>
	);
}