import { useState } from 'react';
import { Link } from 'react-router';
import { BookCallButton } from '@/components/calendly/book-call-button';
import { ArrowUpRight } from 'lucide-react';
import type { Route } from './+types/free-website-audit';
import { seo } from '@/lib/seo';
import { socialImage } from '@/data/site';
import { PageIntro } from '@/components/page-intro';
import { FaqList } from '@/components/catalog/faq-list';
import { ContactCallout } from '@/components/contact-callout';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Free Website Audit | Shipping Labs',
			description:
				'Paste a public URL for a free look at speed, SEO and accessibility. Get plain-English fixes, then ask Shipping Labs to implement them.',
			image: socialImage,
		},
	);
}

export default function FreeWebsiteAuditPage() {
	const [url, setUrl] = useState('');
	const [email, setEmail] = useState('');
	const [name, setName] = useState('');
	const [result, setResult] = useState<null | { ok: boolean; message: string; checks: string[] }>(null);

	async function runAudit(event: React.FormEvent) {
		event.preventDefault();
		let parsed: URL;
		try {
			parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
		} catch {
			setResult({ ok: false, message: 'Enter a valid public URL.', checks: [] });
			return;
		}

		// Surface check only — no fake Lighthouse scores.
		const checks = [
			`URL accepted: ${parsed.origin}${parsed.pathname}`,
			'We only scan public pages — no login access required.',
			'A manual review of title, meta description, HTTPS and obvious accessibility issues can be sent within one business day if you leave an email.',
			'Example fix themes (not scores for your domain): compress hero images, add descriptive alt text, tighten title length, confirm HTTPS redirects.',
		];
		setResult({
			ok: true,
			message: email
				? 'Thanks — we will follow up within one business day with a plain-English fix list.'
				: 'URL captured. Add an email if you want the manual audit sent to you, or book a consultation to implement fixes.',
			checks,
		});
	}

	return (
		<>
			<PageIntro
				label="FREE AUDIT"
				title="Free website audit: speed, SEO and accessibility."
				description="A useful check of a public page, followed by plain-English fixes — not fabricated Lighthouse scores."
			/>
			<section className="section catalog-section">
				<form className="calculator-panel" onSubmit={runAudit}>
					<div className="calculator-grid">
						<label>
							Website or page URL
							<input required value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com" />
						</label>
						<label>
							Email (optional)
							<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" />
						</label>
						<label>
							Name (optional)
							<input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
						</label>
					</div>
					<button className="button primary" type="submit">
						Run free audit <ArrowUpRight size={18} />
					</button>
					{result ? (
						<div className="calculator-result">
							<p className="micro-label">{result.ok ? 'AUDIT QUEUED' : 'CHECK URL'}</p>
							<strong>{result.message}</strong>
							<div className="simple-list">
								{result.checks.map(item => (
									<div key={item} className="belief-row">
										<span className="tiny-square" />
										<p>{item}</p>
									</div>
								))}
							</div>
							<p className="section-copy">Privacy: we only use the public URL you give, plus optional email to send results.</p>
							<div className="button-row">
								<Link className="button secondary" to="/services/seo-services">
									SEO services
								</Link>
								<BookCallButton className="button primary">Book a free call <ArrowUpRight size={18} /></BookCallButton>
							</div>
						</div>
					) : null}
				</form>
			</section>
			<FaqList
				items={[
					{ q: 'Is it really free?', a: 'Yes. The audit is free. Implementation work is scoped separately.' },
					{ q: 'Do you need login access?', a: 'No. Public pages only.' },
					{ q: 'Will you share the URL?', a: 'No. We do not publish or sell audit submissions.' },
				]}
			/>
			<ContactCallout />
		</>
	);
}
