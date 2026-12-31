import { ArrowUpRight, Check } from 'lucide-react';
import { useSearchParams } from 'react-router';
import { useFormSubmission } from '@/hooks/use-form-submission';
import { trackEvent } from '@/lib/analytics';
import { pocketbaseClient } from '@/lib/pocketbase-client';
import { studioBooking, studioContact } from '@/data/site';
import { CONTACT_INQUIRY_FORM_ID } from '@/components/contact/inquiry-form-ids';
import { mailtoHref, telHref, whatsappUrl } from '@/lib/contact-links';

const buildTypes = [
	'Web app',
	'Mobile app',
	'Website',
	'AI feature or automation',
	'Marketplace or eCommerce',
	'SaaS platform',
	'Design only',
	'Growth / SEO / marketing',
	'Dedicated developer or team',
	'Not sure yet',
];

/** WebMCP declarative annotations: agents can fill the form; the visitor still presses send. */
const agentFormAttrs: Record<string, string> = {
	toolname: 'request_quote',
	tooldescription:
		'Send Shipping Labs a project inquiry to get a fixed quote. Needs the person\'s name, email, what they want built and a short message. The person reviews and presses send.',
};
const agentParam = (description: string): Record<string, string> => ({ toolparamdescription: description });

export function InquiryForm({ embedded = false }: { embedded?: boolean }) {
	const [searchParams] = useSearchParams();
	const intent = searchParams.get('intent');
	const presetMessage =
		searchParams.get('message') ??
		(intent === 'question' ? 'I have a question before booking a call:\n\n' : '');
	const presetBuild = searchParams.get('build_type') ?? '';
	const form = useFormSubmission({
		submit: (_values, formData) => {
			const record: Record<string, unknown> = {};
			for (const [key, value] of formData.entries()) {
				if (typeof value !== 'string') continue;
				if (key === 'nda_requested') {
					record.nda_requested = value === 'yes';
					continue;
				}
				if (value === '' && (key === 'company' || key === 'reply_preference')) continue;
				record[key] = value;
			}
			return pocketbaseClient
				.collection('inquiries')
				.create(record)
				.then(result => {
					trackEvent('generate_lead', { form: embedded ? 'home' : 'contact' });
					return result;
				});
		},
	});
	const fieldError = (name: string) =>
		form.fieldErrors[name] ? <span className="field-error">{form.fieldErrors[name]}</span> : null;

	const formColumn = (
			<div
				id={embedded ? undefined : CONTACT_INQUIRY_FORM_ID}
				className={embedded ? 'home-inquiry-form' : 'form-column'}
			>
				{form.isSuccess ? (
					<div className="success-message" role="status">
						<Check size={28} />
						<h2>Inquiry sent.</h2>
						<p>Thank you. We’ll review your message and reply within one business day.</p>
						<button className="text-link" type="button" onClick={form.reset}>
							Send another inquiry <ArrowUpRight size={16} />
						</button>
					</div>
				) : (
					<form onSubmit={form.onSubmit} {...agentFormAttrs}>
						<input {...form.honeypotProps} />
						<div className="form-grid">
							<label>
								Name
								<input
									name="name"
									{...agentParam('Full name of the person asking')}
									autoComplete="name"
									placeholder="Your name"
									maxLength={120}
									required
									aria-invalid={Boolean(form.fieldErrors.name)}
								/>
								{fieldError('name')}
							</label>
							<label>
								Email
								<input
									name="email"
									{...agentParam('Email address for the reply')}
									type="email"
									autoComplete="email"
									placeholder="you@company.com"
									maxLength={254}
									required
									aria-invalid={Boolean(form.fieldErrors.email)}
								/>
								{fieldError('email')}
							</label>
						</div>
						<label>
							Company or product name (optional)
							<input
								name="company"
								autoComplete="organization"
								placeholder="Company or product"
								maxLength={200}
								aria-invalid={Boolean(form.fieldErrors.company)}
							/>
							{fieldError('company')}
						</label>
						<label>
							What you want built
							<select
								name="build_type"
								{...agentParam('What they want built; one of the listed options')}
								defaultValue={presetBuild}
								required
								aria-invalid={Boolean(form.fieldErrors.build_type)}
							>
								<option value="" disabled>
									Select a type
								</option>
								{buildTypes.map(value => (
									<option key={value} value={value}>
										{value}
									</option>
								))}
							</select>
							{fieldError('build_type')}
						</label>
						<label>
							Short message
							<textarea
								name="message"
								{...agentParam('A few lines about the project, who it is for and what the first version should do')}
								rows={5}
								defaultValue={presetMessage}
								placeholder="A few lines about the product, who it is for, and what you want the first version to do."
								maxLength={4000}
								required
								aria-invalid={Boolean(form.fieldErrors.message)}
							/>
							{fieldError('message')}
						</label>
						<label>
							How should we reply? (optional)
							<select name="reply_preference" defaultValue="">
								<option value="">Either</option>
								<option value="Email">Email</option>
								<option value="WhatsApp">WhatsApp ({studioContact.phoneDisplay})</option>
							</select>
						</label>
						<label className="checkbox-label">
							<input name="nda_requested" type="checkbox" value="yes" />
							<span>I would like an NDA before we go into detail.</span>
						</label>
						<div className="form-submit">
							<button className="button primary" type="submit" disabled={form.isSubmitting}>
								{form.isSubmitting ? 'Sending…' : studioBooking.formSubmitLabel}
								<ArrowUpRight size={18} />
							</button>
						</div>
						{form.isError && (
							<p className="field-error" role="alert">
								{form.errorStatus === 429
									? 'Too many attempts. Please wait a few minutes and try again.'
									: 'Your inquiry could not be sent. Check the fields and your connection, then try again.'}
							</p>
						)}
					</form>
				)}
				{!embedded ? (
					<p className="contact-alternative">
						Prefer a direct line?{' '}
						<a href={telHref(studioContact.phone)}>{studioContact.phoneDisplay}</a>
						{' · '}
						<a href={mailtoHref({ email: studioContact.email })}>{studioContact.email}</a>
						{' · '}
						<a href={whatsappUrl({ phone: studioContact.phone })} target="_blank" rel="noreferrer">
							WhatsApp
						</a>
						{' · '}
						<a href="https://instagram.com/shipping.labs" target="_blank" rel="noreferrer">
							@shipping.labs
						</a>
					</p>
				) : null}
			</div>
	);

	if (embedded) return formColumn;

	return (
		<section className="contact-section">
			<div className="contact-aside">
				<span className="micro-label">START A CONVERSATION</span>
				<h2>
					Tell us what
					<br />
					you’re working on.
				</h2>
				<p>
					Share what you want to build or automate, and who it is for. Happy to sign an NDA first.
				</p>
				<div className="aside-note">
					<span className="tiny-square" />
					<p>We reply within one business day. A clear proposal with price and timeline follows within 48 hours of our call.</p>
				</div>
			</div>
			{formColumn}
		</section>
	);
}