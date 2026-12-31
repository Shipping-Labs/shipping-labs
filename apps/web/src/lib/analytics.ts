/**
 * Google Analytics 4 (gtag.js) with Consent Mode.
 *
 * - The measurement ID comes from the `GA_MEASUREMENT_ID` server env var (read in the root
 *   loader), so it can be set or changed on the host without a rebuild. No ID → nothing loads.
 * - Ads storage is always denied (the site runs no ads).
 * - Analytics storage is denied by default in the EEA, UK and Switzerland until the visitor
 *   accepts; elsewhere it is granted unless the visitor declines.
 * - Page views: GA4 Enhanced Measurement records SPA route changes from browser history,
 *   so no manual page_view calls are made (avoids double counting).
 */

declare global {
	interface Window {
		dataLayer?: unknown[];
		gtag?: (...args: unknown[]) => void;
	}
}

const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{4,20}$/;

/** Returns a valid GA4 measurement ID, or null when unset or malformed. */
export function normalizeMeasurementId(value: string | undefined | null): string | null {
	const id = value?.trim().toUpperCase();
	return id && MEASUREMENT_ID_PATTERN.test(id) ? id : null;
}

/** EEA (EU 27 + Iceland, Liechtenstein, Norway), United Kingdom and Switzerland. */
export const CONSENT_REQUIRED_REGIONS = [
	'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT',
	'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
	'IS', 'LI', 'NO', 'GB', 'CH',
] as const;

export const CONSENT_STORAGE_KEY = 'sl-analytics-consent';
export const OPEN_CONSENT_EVENT = 'sl:open-consent';

export type ConsentChoice = 'granted' | 'denied';

/**
 * Inline script for <head>: sets consent defaults before gtag.js loads, applies a stored
 * choice, and configures the property. Built from validated values only.
 */
export function gtagBootstrapScript(measurementId: string): string {
	const regions = JSON.stringify(CONSENT_REQUIRED_REGIONS);
	return [
		'window.dataLayer=window.dataLayer||[];',
		'function gtag(){dataLayer.push(arguments);}',
		'window.gtag=gtag;',
		"gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});",
		`gtag('consent','default',{analytics_storage:'denied',region:${regions},wait_for_update:500});`,
		`try{var c=localStorage.getItem('${CONSENT_STORAGE_KEY}');if(c==='granted'||c==='denied'){gtag('consent','update',{analytics_storage:c});}}catch(e){}`,
		"gtag('js',new Date());",
		`gtag('config','${measurementId}');`,
	].join('');
}

export function readConsent(): ConsentChoice | null {
	try {
		const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
		return value === 'granted' || value === 'denied' ? value : null;
	} catch {
		return null;
	}
}

export function saveConsent(choice: ConsentChoice) {
	try {
		window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
	} catch {
		// Storage blocked: the choice still applies for this page view.
	}
	window.gtag?.('consent', 'update', { analytics_storage: choice });
}

/** Re-open the consent banner (footer "Cookie settings"). */
export function openConsentSettings() {
	window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}

const CONSENT_TIME_ZONE_PREFIXES = ['Europe/', 'Atlantic/Reykjavik', 'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores'];

/** Browser-side guess: is this visitor likely in a region that needs a consent prompt? */
export function likelyNeedsConsentPrompt(): boolean {
	try {
		const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
		// Europe/Istanbul, Moscow, Kyiv etc. are outside the EEA/UK but asking there is harmless.
		return CONSENT_TIME_ZONE_PREFIXES.some(prefix => zone.startsWith(prefix));
	} catch {
		return false;
	}
}

/** Send a GA4 event. No-op when analytics is not loaded. */
export function trackEvent(name: string, params?: Record<string, string | number | boolean>) {
	window.gtag?.('event', name, params ?? {});
}
