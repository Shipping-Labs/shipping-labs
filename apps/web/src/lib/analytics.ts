/**
 * Google Tag Manager and/or Google Analytics 4 (gtag.js) with Consent Mode.
 *
 * - GTM container: `GTM_CONTAINER_ID` env var, else `studioAnalytics.gtmContainerId` in data/site.ts.
 *   Configure GA4 (and any other tags) inside GTM. Set the env var to `off` to disable.
 * - Direct GA4 (optional, only if not configured in GTM): `GA_MEASUREMENT_ID` env var.
 *   Using both for the same GA4 property double-counts.
 * - IDs are read at runtime in the root loader, so they change on the host without a rebuild.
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
		/** Set by the bootstrap script: where trackEvent sends events. */
		__slAnalytics?: { gtm: boolean; ga: boolean };
	}
}

const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{4,20}$/;
const CONTAINER_ID_PATTERN = /^GTM-[A-Z0-9]{4,12}$/;

/** Returns a valid GTM container ID, or null when unset, `off`, or malformed. */
export function normalizeContainerId(value: string | undefined | null): string | null {
	const id = value?.trim().toUpperCase();
	return id && CONTAINER_ID_PATTERN.test(id) ? id : null;
}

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
 * Inline script for <head>, before any Google tag: creates the data layer, sets consent
 * defaults, applies a stored choice, and (for direct GA4) configures the property.
 * Built from validated IDs only.
 */
export function analyticsBootstrapScript({
	measurementId,
	containerId,
}: {
	measurementId: string | null;
	containerId: string | null;
}): string {
	const regions = JSON.stringify(CONSENT_REQUIRED_REGIONS);
	return [
		'window.dataLayer=window.dataLayer||[];',
		'function gtag(){dataLayer.push(arguments);}',
		'window.gtag=gtag;',
		`window.__slAnalytics={gtm:${containerId ? 'true' : 'false'},ga:${measurementId ? 'true' : 'false'}};`,
		"gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});",
		`gtag('consent','default',{analytics_storage:'denied',region:${regions},wait_for_update:500});`,
		`try{var c=localStorage.getItem('${CONSENT_STORAGE_KEY}');if(c==='granted'||c==='denied'){gtag('consent','update',{analytics_storage:c});}}catch(e){}`,
		measurementId ? `gtag('js',new Date());gtag('config','${measurementId}');` : '',
	].join('');
}

/** Official GTM web container snippet (after the bootstrap script). */
export function gtmContainerScript(containerId: string): string {
	return `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${containerId}');`;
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

/**
 * Send an event. With GTM, pushes `{ event: name, ...params }` for Custom Event triggers;
 * with direct GA4 only, sends a gtag event. No-op when nothing is loaded.
 */
export function trackEvent(name: string, params?: Record<string, string | number | boolean>) {
	const mode = window.__slAnalytics;
	if (!mode) return;
	if (mode.gtm) {
		window.dataLayer?.push({ event: name, ...params });
	} else if (mode.ga) {
		window.gtag?.('event', name, params ?? {});
	}
}
