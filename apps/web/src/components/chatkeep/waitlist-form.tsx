import { ArrowUpRight, Check } from 'lucide-react';
import { useSearchParams } from 'react-router';
import { useFormSubmission } from '@/hooks/use-form-submission';
import { pocketbaseClient } from '@/lib/pocketbase-client';

const USES = [
	{ value: 'chatgpt', label: 'ChatGPT' },
	{ value: 'claude', label: 'Claude' },
	{ value: 'gemini', label: 'Gemini' },
	{ value: 'obsidian', label: 'Obsidian' },
];

/** Waitlist sign-up for ChatKeep. Writes to the `product_waitlist` collection. */
export function ChatkeepWaitlistForm({ id }: { id?: string }) {
	const [searchParams] = useSearchParams();
	const source = (searchParams.get('ref') || searchParams.get('utm_source') || 'site').slice(0, 60);
	const form = useFormSubmission({
		submit: (_values, formData) =>
			pocketbaseClient.collection('product_waitlist').create({
				product: 'chatkeep',
				email: String(formData.get('email') || '').trim(),
				uses: formData.getAll('uses').map(String).join(','),
				would_pay: formData.get('would_pay') === 'yes',
				source,
			}),
	});

	if (form.isSuccess) {
		return (
			<div className="ck-form ck-form--done" role="status" id={id}>
				<Check size={22} />
				<div>
					<strong>You’re on the list.</strong>
					<p>We’ll email you once when ChatKeep is ready to install.</p>
				</div>
			</div>
		);
	}

	return (
		<form className="ck-form" onSubmit={form.onSubmit} id={id}>
			<input {...form.honeypotProps} />
			<label className="ck-label" htmlFor={`${id ?? 'ck'}-email`}>
				Get one email when it’s ready to install
			</label>
			<div className="ck-field-row">
				<input
					id={`${id ?? 'ck'}-email`}
					name="email"
					type="email"
					required
					autoComplete="email"
					placeholder="you@example.com"
					className="ck-input"
				/>
				<button className="button primary" type="submit" disabled={form.isSubmitting}>
					{form.isSubmitting ? 'Joining…' : 'Join the waitlist'} <ArrowUpRight size={16} />
				</button>
			</div>
			{form.fieldErrors.email ? <span className="field-error">{form.fieldErrors.email}</span> : null}
			<fieldset className="ck-checks">
				<legend>Which do you use? Tap all that apply.</legend>
				<div className="ck-chips">
					{USES.map(use => (
						<label key={use.value} className="ck-chip">
							<input type="checkbox" name="uses" value={use.value} />
							<span>
								<i className="ck-chip-tick" aria-hidden="true">
									<Check size={12} strokeWidth={3} />
								</i>
								{use.label}
							</span>
						</label>
					))}
				</div>
			</fieldset>
			<label className="ck-pay">
				<input type="checkbox" name="would_pay" value="yes" />
				<span className="ck-switch" aria-hidden="true" />
				<span className="ck-pay-text">
					<strong>I’d pay $35 once</strong>
					<small>For all three assistants, with every past chat saved too.</small>
				</span>
			</label>
			{form.isError ? (
				<p className="field-error" role="alert">
					That didn’t go through. Check your connection and try again.
				</p>
			) : null}
			<p className="ck-fine">One email at launch. No newsletter. Unsubscribe any time.</p>
		</form>
	);
}
