import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
	likelyNeedsConsentPrompt,
	OPEN_CONSENT_EVENT,
	readConsent,
	saveConsent,
	type ConsentChoice,
} from '@/lib/analytics';

/**
 * Analytics consent prompt for EEA/UK/Swiss visitors (server geo header when the host sends
 * one, otherwise the browser time zone). Anyone can reopen it from the footer.
 */
export function ConsentBanner({
	enabled,
	consentRegion,
}: {
	enabled: boolean;
	/** true/false from the server geo header; null when the host sends no country. */
	consentRegion: boolean | null;
}) {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (!enabled) return;
		const needsPrompt = consentRegion ?? likelyNeedsConsentPrompt();
		if (needsPrompt && !readConsent()) setOpen(true);
		const reopen = () => setOpen(true);
		window.addEventListener(OPEN_CONSENT_EVENT, reopen);
		return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
	}, [enabled, consentRegion]);

	if (!enabled || !open) return null;

	const choose = (choice: ConsentChoice) => {
		saveConsent(choice);
		setOpen(false);
	};

	return (
		<div className="consent-banner" role="dialog" aria-live="polite" aria-label="Analytics cookies">
			<p>
				We use Google Analytics cookies to understand which pages help visitors—only if you allow it. No
				advertising cookies. <Link to="/privacy">Privacy policy</Link>
			</p>
			<div className="consent-banner-actions">
				<button type="button" className="button secondary" onClick={() => choose('denied')}>
					Decline
				</button>
				<button type="button" className="button primary" onClick={() => choose('granted')}>
					Allow analytics
				</button>
			</div>
		</div>
	);
}
