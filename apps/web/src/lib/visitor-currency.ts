export type VisitorCurrency = 'USD' | 'INR';

/** Country headers set by common CDNs / hosts (Cloudflare, Vercel, CloudFront, generic proxies). */
const COUNTRY_HEADERS = [
	'cf-ipcountry',
	'x-vercel-ip-country',
	'cloudfront-viewer-country',
	'x-country-code',
	'x-geo-country',
] as const;

/** ISO country code from a geo header, or `null` when the host sends none. */
export function countryFromRequest(request: Request): string | null {
	for (const name of COUNTRY_HEADERS) {
		const value = request.headers.get(name)?.trim().toUpperCase();
		if (value && value !== 'XX') return value;
	}
	return null;
}

/** Server-side guess from a geo header. `null` when the host sends no country header. */
export function currencyFromRequest(request: Request): VisitorCurrency | null {
	const country = countryFromRequest(request);
	return country ? (country === 'IN' ? 'INR' : 'USD') : null;
}

const INDIA_TIME_ZONES = new Set(['Asia/Kolkata', 'Asia/Calcutta']);

/** Browser-side guess from the visitor's time zone. */
export function currencyFromBrowser(): VisitorCurrency {
	try {
		const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
		return INDIA_TIME_ZONES.has(zone) ? 'INR' : 'USD';
	} catch {
		return 'USD';
	}
}
